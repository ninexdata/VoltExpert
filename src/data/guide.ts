import type { Lang } from './prices';

export type Topic = 'kvarovi' | 'zastita' | 'instalacije' | 'potrosnja';

export const topics: { id: Topic; name: Record<Lang, string> }[] = [
  { id: 'kvarovi', name: { sr: 'Kvarovi i simptomi', en: 'Faults and symptoms' } },
  { id: 'zastita', name: { sr: 'Zaštita i tabla', en: 'Protection and fuse board' } },
  { id: 'instalacije', name: { sr: 'Instalacije i propisi', en: 'Wiring and regulations' } },
  { id: 'potrosnja', name: { sr: 'Potrošnja i planiranje', en: 'Consumption and planning' } },
];

export const topicName = (id: Topic, lang: Lang) => topics.find((t) => t.id === id)!.name[lang];

/** 02.12.2026. */
export const formatDate = (d: Date) =>
  `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}.`;

/** Rough reading time in minutes (about 200 words per minute). */
export const readingMinutes = (text: string) => Math.max(2, Math.round(text.split(/\s+/).length / 200));
