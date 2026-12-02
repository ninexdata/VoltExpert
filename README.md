# VoltExpert

Sajt za električarske usluge u Beogradu. Astro (statički build) + Tailwind CSS.

## Objava na GitHub Pages

1. Na GitHub-u napravi prazan repozitorijum `voltexpert` (Public).
2. Pošalji ovaj kod na granu `main`.
3. U repozitorijumu: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
4. Posle svakog push-a na `main` sajt se sam izgradi i objavi na `https://<korisnik>.github.io/voltexpert/`.

## Gde se šta menja

| Šta | Fajl |
|---|---|
| Telefon, Viber, link za zakazivanje, status, radno vreme | `src/data/site.ts` |
| **Cene i opis radova** | `src/data/cenovnik.csv` |
| Zone, doplate za termin, nazivi kategorija | `src/data/prices.ts` |
| Tekstovi stranica (SR i EN) | `src/views/*.astro` |
| Boje i fontovi | `src/styles/global.css` |

## Lokalno (opciono)

```
npm ci
npm run dev
```

Potreban je Node.js 22.23.4 ili noviji. Na GitHub-u build radi sa Node.js 26.

## Prelazak na sopstveni domen (cPanel)

Build sa promenljivom `SITE_URL`, na primer `SITE_URL=https://voltexpert.rs npm run build`, pa se sadržaj foldera `dist/` postavi u `public_html`.

## Kako se menja cenovnik

Otvori `src/data/cenovnik.csv` u VS Code-u. Jedan red je jedna usluga, kolone su odvojene znakom `;`:

| Kolona | Šta upisati |
|---|---|
| kategorija | inst, novo, tabla, apar, smart, pregled ili ostalo |
| id | kratka oznaka, samo mala slova i brojevi, ne sme da se ponovi |
| naziv, naziv_en | naziv usluge na srpskom i engleskom |
| cena | cena prvog komada u dinarima, bez tačke (3500) |
| svaki_sledeci | cena svakog sledećeg komada |
| jedinica | kom, m (po metru) ili h (po satu) |
| od | da ako je cena "od", inače ne |
| dolazak | da ako je dolazak uračunat u cenu, inače ne |
| ulazi, ulazi_en | šta ulazi u cenu (bez znaka `;`) |

Sačuvaj, pa u Source Control-u Commit i Sync Changes. Ako red nije ispravan, GitHub neće objaviti novu verziju, a u Actions piše tačan red i šta ne valja. Stari sajt ostaje online.

Ako fajl otvaraš u Excel-u, čuvaj ga kao "CSV UTF-8", inače se pokvare slova č, ć, š, ž, đ.

## Elektro vodič (članci)

- Svaki članak je jedan fajl u `src/content/vodic/` (Markdown). Ime fajla je adresa članka: `bojler-ne-greje-vodu.md` postaje `/vodic/bojler-ne-greje-vodu/`.
- Na vrhu fajla su podaci između `---` linija: naslov, opis za Google, rečenica za karticu, tema, kvartali, kratak odgovor, povezane usluge (ID iz cenovnika), povezani članci, česta pitanja i izvori.
- `quarters: []` znači da se članak ističe cele godine. `quarters: [1, 4]` znači da se na početnoj ističe od januara do marta i od oktobra do decembra. Sajt to sam računa po datumu posetioca.
- Okviri u tekstu: `<div class="box box-safe">` (šta možete sami), `box-call` (kada zvati električara), `box-practice` (preporuka iz prakse). Između `<div>` i teksta mora biti prazan red.
- Vrednost koja sadrži dvotačku i razmak mora biti pod jednostrukim navodnicima, inače build javlja grešku.

## Zone, firma, načini plaćanja

- Zone po opštinama: `src/data/prices.ts`, lista `zones`. Zona 0 znači dolazak po dogovoru (samo poziv).
- Podaci o radnji (naziv, adresa, MB, PIB) i načini plaćanja: `src/data/site.ts`, `FIRM` i `PAYMENT`. Dok je vrednost `null`, ništa se ne prikazuje.
- Cene nove instalacije po m²: `src/data/prices.ts`, `NEW_WIRING`.
