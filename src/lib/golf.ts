import data from '../data/golf.json';
import type { Lang } from './i18n';

type L3 = Record<Lang, string>;
export interface GolfClub {
  slug: string; name: string; town: string; group: string;
  holes: number; layout: L3; par: string; hotel: boolean; site: string; desc: L3;
}
export const clubs = data as GolfClub[];

export const GROUPS: { key: string; label: L3 }[] = [
  { key: 'vergante', label: { it: "Stresa e il Vergante", de: "Stresa und der Vergante", en: "Stresa and the Vergante" } },
  { key: 'colline', label: { it: "Colline novaresi e basso lago", de: "Hügel bei Novara und Südende", en: "Novara hills and southern lake" } },
  { key: 'lombarda', label: { it: "Sponda lombarda", de: "Lombardisches Ufer", en: "Lombard shore" } },
  { key: 'svizzera', label: { it: "Sponda svizzera", de: "Schweizer Ufer", en: "Swiss shore" } },
];
export const groupLabel = (g: string, lang: Lang) => GROUPS.find((x) => x.key === g)!.label[lang];

export const holesLabel = (c: GolfClub, lang: Lang) =>
  c.holes ? `${c.holes} ${({ it: "buche", de: "Loch", en: "holes" } as L3)[lang]}` : ({ it: "Campo pratica", de: "Driving Range", en: "Driving range" } as L3)[lang];

export const claimMail = (c: GolfClub) =>
  `mailto:info@lovemaggiore.eu?subject=${encodeURIComponent('Scheda Lovemaggiore: ' + c.name)}`;
