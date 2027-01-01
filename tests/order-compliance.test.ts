import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateOrderItems, validateInstallationReview, orderNeedsInstallationReview } from '@/lib/order-compliance';

const rows = [{id:'test',slug:'test',name:'AC',brand:'Fixture',category:'aer-conditionat',price:2499,active:true,stock_status:'low_stock'}];
test('server uses actual catalog prices and flags installation review', () => {
  const validated = validateOrderItems([{id:'test',quantity:1,price:2499}],rows);
  assert.equal(validated.subtotal,2499);
  assert.equal(validated.items[0].installation_review_required,true);
  assert.throws(() => validateOrderItems([{id:'test',quantity:1,price:1}],rows));
  assert.throws(() => validateOrderItems([{id:'test',quantity:-1,price:2499}],rows));
  assert.throws(() => validateOrderItems([{id:'test',quantity:1,price:2499}],[{...rows[0],active:false}]));
  assert.throws(() => validateOrderItems([{id:'test',quantity:1,price:2499},{id:'test',quantity:1,price:2499}],rows));
});
test('certificate record requires explicit verification and evidence', () => {
  assert.equal(validateInstallationReview({company:'Test',certificate:'ABC',evidence:'REF'},'admin'),null);
  const evidence=validateInstallationReview({company:'Test',certificate:'ABC',evidence:'REF',verified:true},'admin');
  assert.equal(evidence?.verifiedBy,'admin');
  assert.equal(orderNeedsInstallationReview([{category:'aer-conditionat'}]),true);
  assert.equal(orderNeedsInstallationReview([{category:'accesorii-montaj-ac'}]),false);
});
