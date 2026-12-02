import type { Lang } from '../data/prices';

export type PageKey = 'home' | 'calc' | 'prices' | 'sos' | 'diag' | 'smart' | 'privacy' | 'wiring' | 'repair' | 'guide';

const routes: Record<PageKey, Record<Lang, string>> = {
  home: { sr: '/', en: '/en/' },
  calc: { sr: '/kalkulator/', en: '/en/price-calculator/' },
  prices: { sr: '/cenovnik/', en: '/en/price-list/' },
  sos: { sr: '/hitno/', en: '/en/emergency/' },
  diag: { sr: '/dijagnostika/', en: '/en/diagnosis/' },
  smart: { sr: '/pametna-kuca/', en: '/en/smart-home/' },
  privacy: { sr: '/privatnost/', en: '/en/privacy/' },
  wiring: { sr: '/nova-instalacija/', en: '/en/new-wiring/' },
  repair: { sr: '/isplati-li-se-popravka/', en: '/en/repair-or-replace/' },
  guide: { sr: '/vodic/', en: '/en/guide/' },
};

/** Path with the site base prefix (GitHub Pages serves the site under /<repo>/). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}

export const href = (page: PageKey, lang: Lang, hash = '') => withBase(routes[page][lang]) + hash;

export const ui = {
  sr: {
    htmlLang: 'sr-Latn',
    skip: 'Preskočite na sadržaj',
    home: 'Početna',
    emergency: 'Hitno',
    call: 'Pozovite',
    viber: 'Viber',
    price: 'Cena',
    navServices: 'Usluge',
    navList: 'Cenovnik',
    navPrices: 'Kalkulator cene',
    navGuide: 'Elektro vodič',
    navSmart: 'Pametna kuća',
    navSos: 'Hitni slučajevi',
    navDiag: 'Provera kvara',
    navWiring: 'Nova instalacija',
    navRepair: 'Isplati li se popravka',
    langLabel: 'Jezik',
    quickActions: 'Brze akcije',
    mainNav: 'Glavni meni',
    menu: 'Meni',
    closeMenu: 'Zatvorite meni',
    breadcrumb: 'Putanja',
    privacy: 'Privatnost',
    pages: 'Stranice',
    madeBy: 'Izrada sajta: NinexData',
    area: 'Električar za Beograd i okolinu',
    hours: 'Radno vreme',
    firmMb: 'MB',
    firmPib: 'PIB',
  },
  en: {
    htmlLang: 'en',
    skip: 'Skip to content',
    home: 'Home',
    emergency: 'Emergency',
    call: 'Call',
    viber: 'Viber',
    price: 'Price',
    navServices: 'Services',
    navList: 'Price list',
    navPrices: 'Price calculator',
    navGuide: 'Electrical guide',
    navSmart: 'Smart home',
    navSos: 'Emergencies',
    navDiag: 'Fault check',
    navWiring: 'New wiring',
    navRepair: 'Repair or replace',
    langLabel: 'Language',
    quickActions: 'Quick actions',
    mainNav: 'Main menu',
    menu: 'Menu',
    closeMenu: 'Close menu',
    breadcrumb: 'Breadcrumb',
    privacy: 'Privacy',
    pages: 'Pages',
    madeBy: 'Website by NinexData',
    area: 'Electrician for Belgrade and the surrounding area',
    hours: 'Working hours',
    firmMb: 'Reg. no.',
    firmPib: 'Tax ID',
  },
} as const;
