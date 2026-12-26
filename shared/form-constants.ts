/** Shared contact / guide-request form constants (frontend + api/contact). */

export type AmericasDialCode = {
  /** Stable option value, e.g. "+52" or "+1-809". */
  code: string;
  labelEn: string;
  labelEs: string;
};

/** Dial codes for North America, Central America, South America, and the Caribbean. */
export const AMERICAS_DIAL_CODES: readonly AmericasDialCode[] = [
  { code: '+1', labelEn: 'United States / Canada (+1)', labelEs: 'EE. UU. / Canadá (+1)' },
  { code: '+1-242', labelEn: 'Bahamas (+1-242)', labelEs: 'Bahamas (+1-242)' },
  { code: '+1-246', labelEn: 'Barbados (+1-246)', labelEs: 'Barbados (+1-246)' },
  { code: '+1-264', labelEn: 'Anguilla (+1-264)', labelEs: 'Anguila (+1-264)' },
  { code: '+1-268', labelEn: 'Antigua and Barbuda (+1-268)', labelEs: 'Antigua y Barbuda (+1-268)' },
  { code: '+1-284', labelEn: 'British Virgin Islands (+1-284)', labelEs: 'Islas Vírgenes Británicas (+1-284)' },
  { code: '+1-340', labelEn: 'U.S. Virgin Islands (+1-340)', labelEs: 'Islas Vírgenes de EE. UU. (+1-340)' },
  { code: '+1-345', labelEn: 'Cayman Islands (+1-345)', labelEs: 'Islas Caimán (+1-345)' },
  { code: '+1-441', labelEn: 'Bermuda (+1-441)', labelEs: 'Bermudas (+1-441)' },
  { code: '+1-473', labelEn: 'Grenada (+1-473)', labelEs: 'Granada (+1-473)' },
  { code: '+1-649', labelEn: 'Turks and Caicos (+1-649)', labelEs: 'Turcas y Caicos (+1-649)' },
  { code: '+1-664', labelEn: 'Montserrat (+1-664)', labelEs: 'Montserrat (+1-664)' },
  { code: '+1-721', labelEn: 'Sint Maarten (+1-721)', labelEs: 'Sint Maarten (+1-721)' },
  { code: '+1-758', labelEn: 'Saint Lucia (+1-758)', labelEs: 'Santa Lucía (+1-758)' },
  { code: '+1-767', labelEn: 'Dominica (+1-767)', labelEs: 'Dominica (+1-767)' },
  { code: '+1-784', labelEn: 'Saint Vincent and the Grenadines (+1-784)', labelEs: 'San Vicente y las Granadinas (+1-784)' },
  { code: '+1-787', labelEn: 'Puerto Rico (+1-787)', labelEs: 'Puerto Rico (+1-787)' },
  { code: '+1-809', labelEn: 'Dominican Republic (+1-809)', labelEs: 'República Dominicana (+1-809)' },
  { code: '+1-829', labelEn: 'Dominican Republic (+1-829)', labelEs: 'República Dominicana (+1-829)' },
  { code: '+1-849', labelEn: 'Dominican Republic (+1-849)', labelEs: 'República Dominicana (+1-849)' },
  { code: '+1-868', labelEn: 'Trinidad and Tobago (+1-868)', labelEs: 'Trinidad y Tobago (+1-868)' },
  { code: '+1-869', labelEn: 'Saint Kitts and Nevis (+1-869)', labelEs: 'San Cristóbal y Nieves (+1-869)' },
  { code: '+1-876', labelEn: 'Jamaica (+1-876)', labelEs: 'Jamaica (+1-876)' },
  { code: '+1-939', labelEn: 'Puerto Rico (+1-939)', labelEs: 'Puerto Rico (+1-939)' },
  { code: '+51', labelEn: 'Peru (+51)', labelEs: 'Perú (+51)' },
  { code: '+52', labelEn: 'Mexico (+52)', labelEs: 'México (+52)' },
  { code: '+53', labelEn: 'Cuba (+53)', labelEs: 'Cuba (+53)' },
  { code: '+54', labelEn: 'Argentina (+54)', labelEs: 'Argentina (+54)' },
  { code: '+55', labelEn: 'Brazil (+55)', labelEs: 'Brasil (+55)' },
  { code: '+56', labelEn: 'Chile (+56)', labelEs: 'Chile (+56)' },
  { code: '+57', labelEn: 'Colombia (+57)', labelEs: 'Colombia (+57)' },
  { code: '+58', labelEn: 'Venezuela (+58)', labelEs: 'Venezuela (+58)' },
  { code: '+297', labelEn: 'Aruba (+297)', labelEs: 'Aruba (+297)' },
  { code: '+500', labelEn: 'Falkland Islands (+500)', labelEs: 'Islas Malvinas (+500)' },
  { code: '+501', labelEn: 'Belize (+501)', labelEs: 'Belice (+501)' },
  { code: '+502', labelEn: 'Guatemala (+502)', labelEs: 'Guatemala (+502)' },
  { code: '+503', labelEn: 'El Salvador (+503)', labelEs: 'El Salvador (+503)' },
  { code: '+504', labelEn: 'Honduras (+504)', labelEs: 'Honduras (+504)' },
  { code: '+505', labelEn: 'Nicaragua (+505)', labelEs: 'Nicaragua (+505)' },
  { code: '+506', labelEn: 'Costa Rica (+506)', labelEs: 'Costa Rica (+506)' },
  { code: '+507', labelEn: 'Panama (+507)', labelEs: 'Panamá (+507)' },
  { code: '+508', labelEn: 'Saint Pierre and Miquelon (+508)', labelEs: 'San Pedro y Miquelón (+508)' },
  { code: '+509', labelEn: 'Haiti (+509)', labelEs: 'Haití (+509)' },
  { code: '+590', labelEn: 'Guadeloupe (+590)', labelEs: 'Guadalupe (+590)' },
  { code: '+591', labelEn: 'Bolivia (+591)', labelEs: 'Bolivia (+591)' },
  { code: '+592', labelEn: 'Guyana (+592)', labelEs: 'Guyana (+592)' },
  { code: '+593', labelEn: 'Ecuador (+593)', labelEs: 'Ecuador (+593)' },
  { code: '+594', labelEn: 'French Guiana (+594)', labelEs: 'Guayana Francesa (+594)' },
  { code: '+595', labelEn: 'Paraguay (+595)', labelEs: 'Paraguay (+595)' },
  { code: '+596', labelEn: 'Martinique (+596)', labelEs: 'Martinica (+596)' },
  { code: '+597', labelEn: 'Suriname (+597)', labelEs: 'Surinam (+597)' },
  { code: '+598', labelEn: 'Uruguay (+598)', labelEs: 'Uruguay (+598)' },
  { code: '+599', labelEn: 'Curaçao / Caribbean Netherlands (+599)', labelEs: 'Curazao / Caribe Neerlandés (+599)' },
] as const;

export const AMERICAS_DIAL_CODE_SET = new Set(
  AMERICAS_DIAL_CODES.map((entry) => entry.code),
);

export const CONTACT_METHODS = ['email', 'phone', 'whatsapp'] as const;
export type ContactMethod = (typeof CONTACT_METHODS)[number];

export const CONTACT_TOPICS = [
  'service',
  'consulting',
  'hiring',
  'collaboration',
  'general',
] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export const CONTACT_TOPIC_LABELS: Record<ContactTopic, string> = {
  service: 'Request a service',
  consulting: 'Consulting',
  hiring: 'Hiring / Job opportunity',
  collaboration: 'Collaboration',
  general: 'General inquiry',
};

export const GUIDE_SLUGS = [
  'applied-ai-for-business',
  'physical-instagram-panel-esp32',
  'ai-bot-instagram-comments',
  'whatsapp-ai-chatbots',
  'n8n-native-mcp',
  'mcp-for-business',
  'instagram-whatsapp-funnel',
  'operate-ecosystem-mcp',
  'ai-in-team-workflow',
  'personal-ai-assistant',
  'rag-knowledge-base',
] as const;
export type GuideSlug = (typeof GUIDE_SLUGS)[number];
export const GUIDE_SLUG_SET = new Set<string>(GUIDE_SLUGS);

/** Special guide-request option: request more than one guide in a single submission. */
export const MULTIPLE_GUIDES_VALUE = 'multiple-guides';
export const GUIDE_REQUEST_VALUE_SET = new Set<string>([
  ...GUIDE_SLUGS,
  MULTIPLE_GUIDES_VALUE,
]);

export const GUIDE_EDITIONS = ['en', 'es', 'both'] as const;
export type GuideEdition = (typeof GUIDE_EDITIONS)[number];

export const GUIDE_EDITION_LABELS: Record<GuideEdition, string> = {
  en: 'English',
  es: 'Español',
  both: 'Both (EN & ES)',
};

export const MESSAGE_MIN_LENGTH = 15;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
