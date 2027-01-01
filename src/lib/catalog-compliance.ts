import type { Product, ProductSpec } from './products';

type Documentation = {
  energyClass: string;
  model: string;
  sourceUrl: string;
  sourceLabel: string;
  specs: ProductSpec[];
  labelImage?: string;
  labelPdf?: string;
  fichePdf?: string;
  instructionsUrl: string;
  registrant?: string;
};
const DOCS: Record<string, Documentation> = {
  '2042afd2-f745-4fd2-82f1-d7c61aab05d3': {
    energyClass: 'A+++',
    model: 'AG16Black-12NXD6-I / AG16Black-12NXD6-O',
    sourceUrl: 'https://eprel.ec.europa.eu/screen/product/airconditioners/1470008',
    sourceLabel: 'Registrul european EPREL – 1470008',
    labelImage: '/documentatie/midea/black-crystal-12-energie.png',
    labelPdf: '/documentatie/midea/black-crystal-12-energie.pdf',
    fichePdf: '/documentatie/midea/black-crystal-12-fisa-eprel-ro.pdf',
    instructionsUrl: 'https://www.midea.com/content/dam/midea-aem/gr/rac/ag16-black-crystal/Black-Crystal-Manual.pdf',
    registrant: 'F.G. EUROPE A.E. – contact EPREL: Vouliagmenis 128, Glyfada, Atena 16674, Grecia; customer.support@fgeurope.gr.',
    specs: [
      { label: 'Model', value: 'AG16Black-12NXD6-I / AG16Black-12NXD6-O' },
      { label: 'Clasă energetică (răcire / încălzire, climat mediu)', value: 'A+++ / A++' },
      { label: 'SEER / SCOP (climat mediu)', value: '8,5 / 4,6' },
      { label: 'Putere acustică interior / exterior (EPREL)', value: '55 / 61 dB(A)' },
      { label: 'Capacitate nominală răcire / încălzire', value: '12.000 / 13.000 BTU/h' },
      { label: 'Alimentare', value: '220–240 V / 50 Hz / 1 fază' },
      { label: 'Agent frigorific / încărcare de fabrică conform manualului', value: 'R32 / 0,62 kg' },
      { label: 'GWP / echivalent CO₂', value: '675 / 0,4185 t CO₂e' },
    ],
  },
  'c5aaf80d-9c51-4044-befd-9f04867abd00': {
    energyClass: 'A++',
    model: 'YW12T3B',
    sourceUrl: 'https://www.yamato.ro/wp-content/uploads/2026/09/Pliant_Yamato_Avanti_2025_opt.pdf',
    sourceLabel: 'Pliant oficial Yamato Avanti 2025 – tabelul de specificații',
    labelImage: '/documentatie/yamato/avanti-black-12-energie.jpg',
    instructionsUrl: 'https://www.yamato.ro/wp-content/uploads/2026/09/user_manual_yamato_avanti_t3n_t3b.pdf',
    specs: [
      { label: 'Model', value: 'YW12T3B' },
      { label: 'Clasă energetică (răcire / încălzire)', value: 'A++ / A+' },
      { label: 'SEER / SCOP', value: '6,10 / 4,00' },
      { label: 'Capacitate nominală răcire / încălzire', value: '11.601 / 11.669 BTU/h' },
      { label: 'Presiune acustică interior (mod silențios)', value: '22 dB(A)' },
      { label: 'Putere acustică interior / exterior (etichetă)', value: '51 / 60 dB(A)' },
      { label: 'Domeniu de funcționare răcire / încălzire', value: '−15…+53 °C / −20…+30 °C' },
      { label: 'Alimentare', value: '230 V / 50 Hz / 1 fază' },
      { label: 'Agent frigorific / încărcare de fabrică conform pliantului', value: 'R32 / 0,49 kg' },
      { label: 'GWP / echivalent CO₂', value: '675 / 0,33075 t CO₂e' },
    ],
  },
  '79124567-2b52-4eb4-8671-085203884c1a': {
    energyClass: 'A+++', model: 'GWH12AUCXD-K6DNA1C/I / GWH12AUCXD-K6DNA1C/O',
    sourceUrl: 'https://eprel.ec.europa.eu/screen/product/airconditioners/1503756', sourceLabel: 'Registrul european EPREL – 1503756',
    labelImage: '/documentatie/gree/clivia12-label.png', labelPdf: '/documentatie/gree/clivia12-label.pdf', fichePdf: '/documentatie/gree/clivia12-fiche.pdf',
    instructionsUrl: 'https://www.gree.ro/wp-content/uploads/2024/08/600005066654ro.pdf',
    specs: [
      { label: 'Model', value: 'GWH12AUCXD-K6DNA1C' },
      { label: 'Clasă energetică (răcire / încălzire, climat mediu)', value: 'A+++ / A++' },
      { label: 'SEER / SCOP (climat mediu)', value: '8,5 / 4,6' },
      { label: 'Putere acustică interior / exterior (EPREL)', value: '60 / 64 dB(A)' },
      { label: 'Presiune acustică interior (mod silențios)', value: '19 dB(A)' },
      { label: 'Capacitate nominală răcire / încălzire', value: '11.976 / 13.000 BTU/h' },
      { label: 'Domeniu de funcționare răcire / încălzire', value: '−15…+50 °C / −25…+30 °C' },
      { label: 'Agent frigorific / încărcare conform tabelului Gree România', value: 'R32 / 0,80 kg' },
      { label: 'GWP / echivalent CO₂', value: '675 / 0,540 t CO₂e' },
    ],
  },
  'a28542f1-c743-451f-be21-aed8a59c6e97': {
    energyClass: 'A++', model: 'MGPXV-12RD0',
    sourceUrl: 'https://midea-romania.ro/solunar/solunar-lite-12000-btu/', sourceLabel: 'Fișă tehnică Midea România (nu înlocuiește fișa energetică)',
    instructionsUrl: 'https://midea-romania.ro/wp-content/uploads/2026/05/manual-de-utilizare_RO_solunar.pdf',
    specs: [
      { label: 'Model', value: 'MGPXV-12RD0' },
      { label: 'Clasă energetică (răcire / încălzire, climat mediu)', value: 'A++ / A+' },
      { label: 'SEER / SCOP', value: '6,5 / 4,1' },
      { label: 'Putere acustică interior / exterior', value: '58 / 65 dB(A)' },
      { label: 'Presiune acustică interior (H/M/L/S)', value: '39 / 32 / 24 / 20 dB(A)' },
      { label: 'Capacitate nominală răcire / încălzire', value: '11.942 / 12.966 BTU/h' },
      { label: 'Domeniu de funcționare răcire / încălzire', value: '−15…+50 °C / −20…+24 °C' },
      { label: 'Agent frigorific', value: 'R32' },
    ],
  },
};

export function getCatalogDocumentation(product: Pick<Product, 'id'>): Documentation | undefined {
  return DOCS[product.id];
}

// Conservative classification for manual pre-sale review. Not a claim that every
// AC, heat pump or individual multisplit component contains fluorinated gas.
export function needsInstallationReview(category?: string): boolean {
  return ['aer-conditionat', 'pompe-caldura', 'multisplit', 'multisplit-pachet', 'comercial-caseta', 'comercial-duct', 'comercial-podea'].includes(category ?? '');
}

export function isEquipmentProduct(category?: string): boolean {
  return needsInstallationReview(category) || category === 'centrale-termice';
}

// Until price history and provenance of reviews are verified, do not render
// imported reference prices, percentages or invented ratings as customer facts.
export function normalizePublicProduct(product: Product): Product {
  const doc = getCatalogDocumentation(product);
  let result = { ...product, originalPrice: undefined, rating: 0, reviews: 0 };
  if (doc) result = {
    ...result,
    energyClass: doc.energyClass,
    specs: doc.specs,
    description: `${product.name}. Model ${doc.model}. Consultați documentația oficială și specificațiile de mai jos pentru alegerea și instalarea echipamentului.`,
    features: [],
  };
  if (result.category === 'service-montaj') result.energyClass = '';
  return result;
}
