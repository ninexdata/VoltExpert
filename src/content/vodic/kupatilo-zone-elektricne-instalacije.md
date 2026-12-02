---
title: Kupatilo i struja, zone i zaštita
seoTitle: 'Električne instalacije u kupatilu: zone 0, 1 i 2 i šta sme gde'
description: Kupatilo se deli na zone 0, 1 i 2 prema udaljenosti od kade i tuša. Saznajte koja zaštita od vode važi u kojoj zoni, gde smeju utičnice i zašto je FID obavezan.
card: Zone 0, 1 i 2, zaštita od vode i gde smeju utičnice.
icon: wave
topic: instalacije
quarters: [2, 3]
summary: Kupatilo se oko kade i tuša deli na zone 0, 1 i 2. U zoni 0 (unutar kade) smeju samo uređaji predviđeni za potapanje, u zonama 1 i 2 oprema mora biti zaštićena od prskanja vode (najmanje IPX4), a obične utičnice ne idu u zone 0 i 1. Svi strujni krugovi u kupatilu treba da budu zaštićeni FID sklopkom od 30 mA.
services: [ventilator, fid, novautic, bojler]
related: [fid-sklopka-izbacuje, bojler-ne-greje-vodu, topljivi-ili-automatski-osiguraci]
faq:
  - q: Koliko daleko od tuša sme da bude utičnica?
    a: Obična utičnica od 230 V ne postavlja se u zone 0 i 1, odnosno u kadu, tuš i prostor iznad njih do visine 2,25 m. Za zonu 2, koja se pruža 0,6 m dalje, važe posebni uslovi. Najsigurnije je da utičnica bude van zone 2, uz zaštitu FID sklopkom.
  - q: Šta znači oznaka IPX4 na svetiljci?
    a: IP oznaka govori koliko je uređaj zaštićen od prodora prašine i vode. Druga cifra se odnosi na vodu, a broj 4 znači zaštitu od prskanja vode iz svih pravaca. To je najmanja zaštita koja se traži u zonama 1 i 2.
  - q: Gde sme da stoji bojler u kupatilu?
    a: Bojler je fiksni uređaj i, prema pravilima za kupatila, može biti i u zoni 1 ako je za to predviđen i odgovarajuće zaštićen. U praksi se najčešće postavlja iznad ili pored kade, van domašaja direktnog mlaza. Tačne uslove daje uputstvo proizvođača bojlera.
  - q: Da li ventilator u kupatilu treba da bude na posebnom prekidaču?
    a: Ne mora. Ventilator se često vezuje na svetlo, pa radi dok je svetlo upaljeno, ili ima ugrađen tajmer da radi još nekoliko minuta. Bitno je da bude odgovarajuće IP zaštite za zonu u kojoj se nalazi.
  - q: Zašto mi je potrebna FID sklopka ako imam novu instalaciju?
    a: Zato što je kupatilo prostor u kome je telo mokro i lako dodiruje uzemljene metalne delove. FID sklopka isključuje struju za delić sekunde kada primeti curenje struje, i to je osnovna zaštita od strujnog udara u kupatilu.
sources:
  - title: SRPS HD 60364-7-701:2025, Električne instalacije niskog napona, prostorije sa kadom ili tušem
    note: Institut za standardizaciju Srbije, preuzet iz HD 60364-7-701:2024 i IEC 60364-7-701:2019. Standard se kupuje, ovde je samo prepričan princip.
  - title: Schneider Electric, Electrical Installation Guide, Bathroom electrical installation (zone 0, 1, 2 i IP zaštita prema IEC 60364-7-701)
    url: https://www.electrical-installation.org/enwiki/Bathroom_electrical_installation
  - title: SRPS HD 60364-4-41:2017, Električne instalacije niskog napona, zaštita od električnog udara
    url: https://iss.rs/en/project/show/iss:proj:65460
  - title: Pravilnik o tehničkim normativima za električne instalacije niskog napona
    note: '„Sl. list SFRJ“, br. 53/88 i 54/88 i „Sl. list SRJ“, br. 28/95'
checked: 2026-12-02
published: 2026-12-02
---

Voda i struja zajedno su najveći rizik u stanu, zato kupatilo ima svoja posebna pravila. U Srbiji ih uređuje standard SRPS HD 60364-7-701, čije je najnovije izdanje iz 2025. godine preuzeto iz evropskog dokumenta HD 60364-7-701:2024, odnosno međunarodnog standarda IEC 60364-7-701:2019. Ovde su prepričani osnovni principi, a za projektovanje i izvođenje važi sam standard.

## Zone u kupatilu

Kupatilo se deli na zone prema tome koliko je neko mesto blizu vode. Što je zona bliže kadi ili tušu, to su pravila stroža.

| Zona | Gde je | Najmanja zaštita od vode | Šta je dozvoljeno |
|---|---|---|---|
| Zona 0 | Unutrašnjost kade ili tuš kade | IPX7 (potapanje) | Samo oprema predviđena za tu zonu, sa veoma niskim naponom |
| Zona 1 | Iznad kade ili tuša, do visine 2,25 m od poda | IPX4 (prskanje), IPX5 gde ima mlazeva vode | Fiksni uređaji predviđeni za tu zonu, na primer bojler ili ventilator |
| Zona 2 | Pojas širok 0,6 m oko zone 1, do visine 2,25 m | IPX4 (prskanje) | Svetiljke, ventilatori i druga fiksna oprema odgovarajuće zaštite |
| Van zona | Ostatak kupatila | Prema uslovima prostorije | Utičnice i ostala oprema, uz FID zaštitu |

Kod tuša bez kade zona 1 se određuje prema mestu fiksne tuš glave, a ne prema zidu. U starijoj literaturi pominje se i zona 3, ali u izdanju standarda iz 2019. godine zone su 0, 1 i 2.

## FID sklopka u kupatilu

Pravila za kupatila predviđaju da svi strujni krugovi koji napajaju opremu u kupatilu budu zaštićeni FID sklopkom sa strujom reagovanja od najviše 30 mA. To uključuje rasvetu, utičnice, ventilator i bojler. Mokro telo ima mnogo manji otpor od suvog, pa je kupatilo mesto gde FID najčešće spasava život. Više o tome kako radi pročitajte u članku [FID sklopka izbacuje](../fid-sklopka-izbacuje/).

<div class=„box box-safe“>

**Šta možete bezbedno sami**

- Proverite da li tabla ima FID sklopku i pritisnite test dugme. Sklopka mora da isključi.
- Pogledajte oznaku IP na svetiljkama i ventilatoru u kupatilu (piše na kućištu ili u uputstvu).
- Ne koristite produžne kablove ni fen priključen iz hodnika preko praga kupatila.
- Ne postavljajte sami utičnice ni svetiljke u blizini kade i tuša.

</div>

<div class=„box box-call“>

**Kada da pozovete električara**

- Renovirate kupatilo i planirate novi raspored kade, tuša, bojlera i ogledala.
- U kupatilu nema FID zaštite ili sklopka ne isključi na test.
- Utičnica je preblizu kade ili tuša, ili je oštećena od vlage.
- Osetili ste „struju“ na česmi, kadi ili bojleru.

</div>

## Planiranje pri renoviranju

Najbolji trenutak da se kupatilo uredi kako treba jeste pre postavljanja pločica. Tada se lako planira mesto za bojler, ventilator, rasvetu iznad ogledala i utičnicu za fen, tako da sve bude van zona gde ne sme da bude, a da Vam opet bude pri ruci.

<div class=„box box-practice“>

**Preporuka iz prakse**

Pre nego što keramičar krene, nacrtajte kredom na zidu gde će biti kada ili tuš, ogledalo i bojler. Tako se lako vidi gde se završava zona 2 i gde je bezbedno mesto za utičnicu. Fotografišite vodove pre postavljanja pločica, kako biste kasnije znali gde smete da bušite.

</div>
