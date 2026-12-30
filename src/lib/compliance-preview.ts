import type { Product } from './products';
import { normalizePublicProduct } from './catalog-compliance';

export const COMPLIANCE_PREVIEW = process.env.NEXT_PUBLIC_COMPLIANCE_PREVIEW === '1';

// Synthetic preview pricing/stock only; never accessed in production.
export const PREVIEW_PRODUCTS: Product[] = [
  { id:'2042afd2-f745-4fd2-82f1-d7c61aab05d3',slug:'midea-black-kristal-12000-btu',name:'Midea Black Kristal 12000 BTU',brand:'Midea',category:'aer-conditionat',btu:12000,price:2499,energyClass:'A+++',description:'Exemplu de test, fără comandă reală.',features:[],specs:[],rating:0,reviews:0,stockStatus:'low_stock' },
  { id:'c5aaf80d-9c51-4044-befd-9f04867abd00',slug:'yamato-avanti-black-12000-btu',name:'Yamato Avanti Black 12000 BTU',brand:'Yamato',category:'aer-conditionat',btu:12000,price:1899,energyClass:'A++',description:'Exemplu de test, fără comandă reală.',features:[],specs:[],rating:0,reviews:0,stockStatus:'low_stock'},
].map(p => normalizePublicProduct(p as Product));
