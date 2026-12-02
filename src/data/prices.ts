// Prices are edited in cenovnik.csv (one row per service, ";" separated, UTF-8).
// This file reads the CSV at build time and checks it. A broken row stops the build
// with a clear message, so a mistake never reaches the live site.
import csvText from './cenovnik.csv?raw';

// Subtracted once for every extra service that already includes the call-out,
// so the client pays the call-out only once. Also added when only per-metre or
// per-hour items are chosen.
export const ARRIVAL_SHARE = 1500;
export const DIAGNOSTIC_FEE = 2500; // charged only if the client declines the work after inspection

// New wiring for a whole flat, price per m2 (RSD). Market analysis: elektro/plan-sajta.md.
export const NEW_WIRING = { labourPerM2: 3000, fullPerM2: 5500, minM2: 30 };

export type Lang = 'sr' | 'en';
type Text = Record<Lang, string>;

export type Unit = 'kom' | 'm' | 'h';

export interface Service {
  id: string;
  name: Text;
  price: number; // first unit
  next: number; // each additional unit
  unit: Unit;
  from: boolean; // price shown as "from"
  arrival: boolean; // price already includes the call-out
  includes: Text;
}

export interface Category {
  id: string;
  name: Text;
  items: Service[];
}

// Category order and names. A row in the CSV must use one of these ids.
const categoryNames: Record<string, Text> = {
  inst: { sr: 'Utičnice i rasveta', en: 'Sockets and lighting' },
  novo: { sr: 'Nove utičnice i vodovi', en: 'New sockets and lines' },
  tabla: { sr: 'Table i kvarovi', en: 'Fuse boards and faults' },
  apar: { sr: 'Aparati', en: 'Appliances' },
  smart: { sr: 'Smart home', en: 'Smart home' },
  pregled: { sr: 'Pregled stana', en: 'Flat inspection' },
  ostalo: { sr: 'Ostalo', en: 'Other' },
};

const COLUMNS = ['kategorija', 'id', 'naziv', 'naziv_en', 'cena', 'svaki_sledeci', 'jedinica', 'od', 'dolazak', 'ulazi', 'ulazi_en'] as const;

function parseCsv(text: string): Category[] {
  const lines = text.replace(/^﻿/, '').split(/\r?\n/).filter((l) => l.trim() !== '');
  const header = lines[0].split(';').map((h) => h.trim());
  if (COLUMNS.some((c, i) => header[i] !== c)) {
    throw new Error(`cenovnik.csv: prvi red mora biti: ${COLUMNS.join(';')}`);
  }
  const byCat = new Map<string, Service[]>();
  const ids = new Set<string>();
  lines.slice(1).forEach((line, idx) => {
    const row = idx + 2;
    const f = line.split(';').map((v) => v.trim());
    if (f.length !== COLUMNS.length) throw new Error(`cenovnik.csv, red ${row}: ima ${f.length} kolona umesto ${COLUMNS.length}. Proverite znak ";" u tekstu.`);
    const [cat, id, nameSr, nameEn, price, next, unit, from, arrival, incSr, incEn] = f;
    if (!categoryNames[cat]) throw new Error(`cenovnik.csv, red ${row}: nepoznata kategorija "${cat}". Dozvoljeno: ${Object.keys(categoryNames).join(', ')}`);
    if (!/^[a-z0-9]+$/.test(id) || ids.has(id)) throw new Error(`cenovnik.csv, red ${row}: id "${id}" mora biti jedinstven, samo mala slova i brojevi.`);
    const p = Number(price), n = Number(next);
    if (!Number.isInteger(p) || p <= 0 || !Number.isInteger(n) || n < 0) throw new Error(`cenovnik.csv, red ${row}: cena i svaki_sledeci moraju biti celi brojevi bez tačke (npr. 3500).`);
    if (!['kom', 'm', 'h'].includes(unit)) throw new Error(`cenovnik.csv, red ${row}: jedinica mora biti kom, m ili h.`);
    if (!['da', 'ne'].includes(from) || !['da', 'ne'].includes(arrival)) throw new Error(`cenovnik.csv, red ${row}: kolone od i dolazak moraju biti da ili ne.`);
    if (!nameSr || !nameEn) throw new Error(`cenovnik.csv, red ${row}: naziv i naziv_en ne smeju biti prazni.`);
    ids.add(id);
    const list = byCat.get(cat) ?? [];
    list.push({
      id,
      name: { sr: nameSr, en: nameEn },
      price: p,
      next: n,
      unit: unit as Unit,
      from: from === 'da',
      arrival: arrival === 'da',
      includes: { sr: incSr, en: incEn },
    });
    byCat.set(cat, list);
  });
  return Object.keys(categoryNames)
    .filter((id) => byCat.has(id))
    .map((id) => ({ id, name: categoryNames[id], items: byCat.get(id)! }));
}

export const categories: Category[] = parseCsv(csvText);
export const allServices: Service[] = categories.flatMap((c) => c.items);
export const service = (id: string) => allServices.find((s) => s.id === id);

export interface Zone {
  id: number; // 0 = by arrangement (no price in the calculator, phone only)
  fee: number;
  areas: string[];
}

// Zones are measured from the base in Žarkovo (Čukarica). One municipality = one zone.
export const zones: Zone[] = [
  { id: 1, fee: 0, areas: ['Čukarica', 'Rakovica', 'Savski venac', 'Novi Beograd', 'Voždovac'] },
  { id: 2, fee: 500, areas: ['Vračar', 'Stari grad', 'Zemun', 'Zvezdara', 'Palilula', 'Surčin'] },
  { id: 3, fee: 1000, areas: ['Barajevo', 'Grocka'] },
  { id: 0, fee: 0, areas: ['Obrenovac', 'Lazarevac', 'Mladenovac', 'Sopot'] },
];

/** All municipalities in alphabetical order (Serbian collation), with their zone. */
export const municipalities = zones
  .flatMap((z) => z.areas.map((name) => ({ name, zone: z.id, fee: z.fee })))
  .sort((a, b) => a.name.localeCompare(b.name, 'sr-Latn'));

export interface TimeSlot {
  id: string;
  name: Text;
  add: number;
}

// "hitno" is phone-only: the calculator never offers calendar booking for it.
export const timeSlots: TimeSlot[] = [
  { id: 'dan', name: { sr: 'Radnim danom', en: 'Weekday' }, add: 0 },
  { id: 'vece', name: { sr: 'Uveče ili subotom', en: 'Evening or Saturday' }, add: 2000 },
  { id: 'hitno', name: { sr: 'Hitno, što pre', en: 'Urgent, as soon as possible' }, add: 3000 },
];

export const unitLabel: Record<Unit, Text> = {
  kom: { sr: '', en: '' },
  m: { sr: 'po metru', en: 'per metre' },
  h: { sr: 'po satu', en: 'per hour' },
};

/** Lowest first-unit price in a category, for "from" labels. */
// Lowest price in a category, counting only complete jobs (call-out included).
// Add-on items such as chasing per metre are left out, so "from" is never misleading.
export const fromPrice = (categoryId: string) => {
  const items = categories.find((c) => c.id === categoryId)?.items ?? [];
  const jobs = items.filter((i) => i.arrival);
  return Math.min(...(jobs.length ? jobs : items).map((i) => i.price));
};

export const formatRsd = (n: number) => `${n.toLocaleString('sr-RS')} RSD`;
