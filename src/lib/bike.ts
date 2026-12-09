import type { Lang } from './i18n';
import bikeData from '../data/bike.json';

export type BikeCat = 'lago' | 'monti';
export type Diff = 'easy' | 'mid' | 'hard';
export interface BikeRoute {
  cat: BikeCat; n: number; name: string; slug: string; diff: Diff; km: number; gain: number;
  start: string; via: string; note: string | null; loop: string | null; oneway?: boolean;
  gpx: string | null;
  src?: Record<Lang, string>; desc?: Record<Lang, string>; family?: boolean;
  links: { rwgps: string | null; wikiloc: string | null; outdooractive: string | null; komoot: string | null };
  poly: [number, number][] | null; prof: [number, number][] | null;
}
export const routes = bikeData as unknown as BikeRoute[];
export const CATS: BikeCat[] = ['lago', 'monti'];

export const CAT: Record<BikeCat, { label: Record<Lang, string>; claim: Record<Lang, string>; intro: Record<Lang, string>; map: string }> = {
  lago: { label: {"it": "Lungolago", "de": "Seeufer", "en": "Lakefront"}, claim: {"it": "Le rive in piano, davanti alle Isole Borromee", "de": "Flach am Ufer, gegenüber den Borromäischen Inseln", "en": "The shores on the flat, facing the Borromean Islands"}, intro: {"it": "Ville, giardini e imbarcaderi lungo la sponda piemontese: percorsi per tutti, con il battello per il rientro.", "de": "Villen, Gärten und Anlegestellen am piemontesischen Ufer: Strecken für alle, mit dem Schiff für die Rückfahrt.", "en": "Villas, gardens and landing stages along the Piedmont shore: routes for everyone, with the ferry for the way back."}, map: '' },
  monti: { label: {"it": "Il Mottarone", "de": "Der Mottarone", "en": "The Mottarone"}, claim: {"it": "Dal lago alla vetta, tra due laghi", "de": "Vom See zum Gipfel, zwischen zwei Seen", "en": "From the lake to the summit, between two lakes"}, intro: {"it": "La salita storica da Stresa al Mottarone, con il panorama sul Lago Maggiore, sul Lago d’Orta e sul Monte Rosa.", "de": "Der historische Anstieg von Stresa zum Mottarone, mit Blick auf Lago Maggiore, Ortasee und Monte Rosa.", "en": "The historic climb from Stresa to the Mottarone, with views of Lake Maggiore, Lake Orta and Monte Rosa."}, map: '' },
};

export const DIFF: Record<Diff, Record<Lang, string>> = {
  easy: { it: 'Facile', de: 'Leicht', en: 'Easy' },
  mid: { it: 'Intermedio', de: 'Mittel', en: 'Intermediate' },
  hard: { it: 'Difficile', de: 'Schwer', en: 'Hard' },
};

export const NOTES: Record<string, Record<Lang, string>> = {
  feriolo: {"it": "Sola andata su strada statale; rientro in battello o in treno da Baveno.", "de": "Einfache Strecke auf der Staatsstraße; Rückfahrt mit Schiff oder Bahn ab Baveno.", "en": "One way on the main road; back by ferry or by train from Baveno."},
  ghiffa: {"it": "Sola andata, con brevi saliscendi; rientro in battello.", "de": "Einfache Strecke mit kurzem Auf und Ab; Rückfahrt mit dem Schiff.", "en": "One way with short ups and downs; back by ferry."},
  belgirate: {"it": "Sola andata su strada statale; rientro in treno o in battello.", "de": "Einfache Strecke auf der Staatsstraße; Rückfahrt mit Bahn oder Schiff.", "en": "One way on the main road; back by train or ferry."},
  mottarone: {"it": "Strada di montagna aperta al traffico, in parte a pedaggio per le auto. Per ciclisti allenati o in e-bike.", "de": "Bergstraße mit Verkehr, für Autos teils mautpflichtig. Für Trainierte oder mit E-Bike.", "en": "A mountain road open to traffic, partly tolled for cars. For fit riders or e-bikes."},
  toce: {"it": "Tutto in piano, in gran parte su pista ciclabile. Adatto a tutti. Sola andata.", "de": "Ganz flach, größtenteils auf dem Radweg. Für alle. Einfache Strecke.", "en": "Entirely flat, mostly on a cycle path. For everyone. One way."},
  cannobio: {"it": "Quasi tutto in piano, ma sulla statale con traffico. Sola andata.", "de": "Fast ganz flach, aber auf der Staatsstraße mit Verkehr. Einfache Strecke.", "en": "Almost entirely flat, but on the main road with traffic. One way."},
  vergante: {"it": "Anello con una salita di circa 300 metri. Per ciclisti abituati alle salite.", "de": "Runde mit einem Anstieg von etwa 300 Metern. Für Radfahrer mit etwas Bergerfahrung.", "en": "A loop with a climb of about 300 metres. For riders used to some climbing."},
};

export const fmtKm = (km: number, lang: Lang) => (lang === 'en' ? String(km) : String(km).replace('.', ','));

export const oneWay = (r: BikeRoute) => !!r.oneway;

/** Percorso SVG dalla traccia, in un riquadro w×h */
export function routePath(poly: [number, number][] | null, w = 400, h = 300, pad = 16) {
  if (!poly || poly.length < 2) return { d: '', start: null as null | [number, number] };
  const lat0 = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const xs = poly.map((p) => p[0] * k), ys = poly.map((p) => -p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min((w - 2 * pad) / (maxx - minx || 1), (h - 2 * pad) / (maxy - miny || 1));
  const ox = (w - (maxx - minx) * s) / 2, oy = (h - (maxy - miny) * s) / 2;
  const pts = xs.map((x, i) => [ox + (x - minx) * s, oy + (ys[i] - miny) * s] as [number, number]);
  return { d: 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), start: pts[0] };
}

/** Profilo altimetrico SVG */
export function profilePath(prof: [number, number][] | null, w = 800, h = 160, pad = 6) {
  if (!prof || prof.length < 2) return { line: '', area: '', min: 0, max: 0 };
  const maxd = prof[prof.length - 1][0] || 1;
  const es = prof.map((p) => p[1]);
  const min = Math.min(...es), max = Math.max(...es);
  const sy = (h - 2 * pad) / (max - min || 1);
  const pts = prof.map((p) => [(p[0] / maxd) * w, h - pad - (p[1] - min) * sy]);
  const line = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  return { line, area: line + `L${w} ${h}L0 ${h}Z`, min: Math.round(min), max: Math.round(max) };
}
