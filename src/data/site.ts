// Contact data and switches. Change things here, not in the pages.

export const PHONE_E164 = '+381601661314';
export const PHONE_DISPLAY = '060 166 1314';

export const telHref = `tel:${PHONE_E164}`;
// Opens a Viber chat with this number when Viber is installed.
export const viberHref = `viber://chat?number=${encodeURIComponent(PHONE_E164)}`;

// Google Calendar booking page link (Appointment schedule). Used only in the calculator,
// after a service is chosen and not for same-day jobs. Empty = button disabled.
export const BOOKING_URL = 'https://calendar.app.google/2gz1P8PDgzdgzz9bA';

// Short availability note shown in the hero, e.g. "Danas slobodan od 14:00".
// null = hidden. Keep it true or leave it hidden.
export const STATUS: { sr: string; en: string } | null = null;

// Working hours shown in the footer and contact section. null = hidden.
export const HOURS: { sr: string; en: string } | null = null;

// Contact form needs PHP, which GitHub Pages does not run. Turn on after moving to cPanel.
export const FORM_ENABLED = false;

// Business details shown in the footer once the business is registered. null = hidden.
// Example: { name: 'VoltExpert, Lazar Atelj PR', address: '...', mb: '...', pib: '...' }
export const FIRM: { name: string; address: string; mb: string; pib: string } | null = null;

// Payment methods shown in the FAQ once the cash register is set up. null = hidden.
export const PAYMENT: { sr: string; en: string } | null = null;
