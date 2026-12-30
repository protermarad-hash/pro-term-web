-- Internal evidence only. No customer-facing order item metadata or document storage.
create table if not exists public.order_compliance_reviews (
  order_id uuid primary key references public.orders(id) on delete restrict,
  verified_at timestamptz not null default now(),
  verified_by uuid not null,
  installation_review jsonb,
  acceptance_reviewed boolean not null check (acceptance_reviewed)
);
alter table public.order_compliance_reviews enable row level security;
revoke all on public.order_compliance_reviews from public, anon, authenticated;
grant select, insert on public.order_compliance_reviews to service_role;

-- Atomic state transition and evidence persistence, invoked only by authenticated
-- server-side admin route. Expected updated_at prevents stale overwrite.
create or replace function public.review_and_update_order(
  p_id uuid, p_expected_updated_at timestamptz, p_status text,
  p_verified_by uuid, p_acceptance_reviewed boolean, p_installation_review jsonb
) returns jsonb
language plpgsql security invoker set search_path = public, pg_temp
as $$
declare
  current_order public.orders%rowtype;
  result_order public.orders%rowtype;
begin
  if p_status not in ('nou','confirmat','in-livrare','livrat','anulat') then raise exception 'invalid status'; end if;
  select * into current_order from public.orders where id=p_id for update;
  if not found or current_order.updated_at is distinct from p_expected_updated_at then raise exception 'stale order'; end if;
  if p_status in ('confirmat','in-livrare','livrat') and not exists(select 1 from public.order_compliance_reviews where order_id=p_id) then
    if not coalesce(p_acceptance_reviewed,false) then raise exception 'review required'; end if;
    if exists (
      select 1 from jsonb_array_elements(current_order.items) i
      where coalesce(i->>'category','') = ''
         or i->>'category' in ('aer-conditionat','pompe-caldura','multisplit','multisplit-pachet','comercial-caseta','comercial-duct','comercial-podea')
         or i->>'installation_review_required' = 'true'
    ) and p_installation_review is null then raise exception 'installation evidence required'; end if;
    insert into public.order_compliance_reviews(order_id,verified_by,installation_review,acceptance_reviewed)
      values(p_id,p_verified_by,p_installation_review,true);
  end if;
  update public.orders set status=p_status,updated_at=now() where id=p_id returning * into result_order;
  return jsonb_build_object('id',result_order.id,'status',result_order.status,'reviewed',exists(select 1 from public.order_compliance_reviews where order_id=p_id));
end;
$$;
revoke all on function public.review_and_update_order(uuid,timestamptz,text,uuid,boolean,jsonb) from public, anon, authenticated;
grant execute on function public.review_and_update_order(uuid,timestamptz,text,uuid,boolean,jsonb) to service_role;
