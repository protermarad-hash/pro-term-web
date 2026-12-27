// Build-time flag for the isolated, protected website draft only.
// No public intake URL is defined until the ProVentaris contract is supplied.
export const SERVICE_CENTER_PREVIEW = process.env.NEXT_PUBLIC_CENTRU_SERVICE_PREVIEW === '1';
export const SERVICE_CENTER_PATH = '/centru-service';

export const SERVICE_REQUEST_TYPES = [
  { id: 'sesizare', title: 'Reclamații și sesizări', description: 'Semnalează o neconformitate, o problemă de funcționare sau o situație care necesită clarificare.', icon: 'message' },
  { id: 'garantie', title: 'Reparații în garanție', description: 'Solicită evaluarea unei defecțiuni și verificarea condițiilor de garanție.', icon: 'shield' },
  { id: 'postgarantie', title: 'Reparații postgaranție', description: 'Diagnoză și propunere de remediere pentru echipamente ieșite din garanție.', icon: 'wrench' },
  { id: 'mentenanta', title: 'Revizii și mentenanță', description: 'Întreținere preventivă, igienizare și verificări periodice.', icon: 'calendar' },
  { id: 'pif', title: 'Punere în funcțiune', description: 'Verifică disponibilitatea și condițiile de punere în funcțiune.', icon: 'power' },
  { id: 'diagnoza', title: 'Diagnoză și suport tehnic', description: 'Identificarea cauzei unei erori sau a unui comportament neobișnuit.', icon: 'activity' },
  { id: 'evaluare', title: 'Evaluare și optimizare instalații', description: 'Evaluarea funcționării și recomandări de îmbunătățire a sistemului HVAC.', icon: 'gauge' },
  { id: 'contract', title: 'Contracte de mentenanță pentru companii', description: 'Planificarea întreținerii pentru portofoliul tău de echipamente.', icon: 'building' },
] as const;

export type ServiceRequestId = typeof SERVICE_REQUEST_TYPES[number]['id'];

export function getServiceRequestType(value: unknown) {
  return SERVICE_REQUEST_TYPES.find((type) => type.id === value) ?? SERVICE_REQUEST_TYPES[0];
}

// Internal preview navigation only. These are not provider parameter names.
export function servicePreviewHref(type?: ServiceRequestId) {
  return type ? `${SERVICE_CENTER_PATH}?tip=${type}#formular` : SERVICE_CENTER_PATH;
}
