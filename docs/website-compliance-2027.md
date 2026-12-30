# Website compliance 2027 – staged candidate

Preview only on branch `feature/website-compliance-2027`: public data fixture, no real orders, no Supabase/Resend/SmartBill/GA requests, no indexing. Production remains unchanged until verified release.

## Changes
- Consumer withdrawal and legal warranty copy, DEEE one-for-one disclosure, available payment methods, legal company capital based on registered company documents, privacy/cookie information and revocable analytics choice.
- Preserve the existing official SAL pictogram (homepage); make it accessible in the footer. No obsolete EU SOL.
- Suppress unverifiable review scores and unverified previous prices rather than inventing price history.
- Midea AG16Black-12NXD6-I/O exact EPREL 1470008 label/RO fiche and manufacturer specification incl R32 0.62 kg; Yamato YW12T3B official Avanti product brochure 2025 and manual (6.10, 4.00, 0.49 kg). Product-specific actual package label and economic operator still require verification. No generic energy label substitutes.
- Guest cart remains; server validates product identity, quantity, active/availability and current price, not client price. Receipt only until express acceptance; card stays disabled. Installation preference and DEEE collection request included with order. Admin verifies documentation and durable acceptance; certificate evidence/private audit stored in RLS-enabled service-role-only table. Migration tested in DEV with synthetic data rolled back.
- Canonical redirect for duplicate 9–12k montaj listing, matching 750 RON; no DB inventory or price changes. Avoid unsupported certification/authorization claims in public copy until proof.
- Preview synthetic data excludes live inventory and secrets.

## Release prerequisites
1. Confirm current company capital and exact certifications/brand claims; reconcile physical model/lot/labels. Catalogue needs model-by-model producer/EU responsible operator safety data, true energy labels and fiche where applicable, gas mass/GWP/CO2e; the two pilot product pages do not establish completeness for all active equipment. Do not treat website as legally validated until this has been completed.
2. Legal review of updated consumer terms (incl bulky returns and service before withdrawal expires), verified practical shipping/DEEE process, policy processor/retention details, privacy and accessibility checks. Verify actual order receipt/acceptance in isolated test.
3. Apply and verify **both** additive order-compliance migrations to production only after release decision, before deploying API using private table. Verify privileges, no anon/authenticated read/execute, signed approval workflow. Preserve prior functioning release and all orders.
4. Integration with service endpoint only after actual ProVentaris contract validated; Vaillant after supplier rights and 2027 terms. No DNS or campaign activation here.
5. NETOPIA v2: separate dedicated sandbox with hosted payment page, POS Signature and sandbox API key as server-side environment secrets, not repository. Server-signed/reverified notification, authoritative amount/currency/order id and idempotent IPN processing, failed/cancelled/duplicate/3DS test scenarios; no collection before acceptance, no real payment or live credentials in preview. Visitor checkout supported; do not send provider validation request until functional sandbox and appropriate restricted tester access. See https://doc.netopia-payments.com/ and official API v2 support guide.
