---
title: B ili C osigurač
seoTitle: 'B ili C osigurač: razlika, oznake (B16, C10) i kada koji'
description: Šta znače oznake B16 ili C10 na osiguraču, po čemu se razlikuju krive B, C i D i koji se osigurač koristi u stanu. Uz tabelu i preporuke iz prakse.
card: Šta znače oznake B16 i C10 i koji osigurač ide u stan.
icon: check
topic: zastita
quarters: []
summary: Slovo na osiguraču (B, C ili D) govori koliko brzo osigurač reaguje na kratak spoj, a broj (10, 16, 20) koliku struju trajno propušta. U stanovima se za utičnice i rasvetu najčešće koriste osigurači B karakteristike, a C se bira za uređaje sa velikom strujom pri uključivanju. Jačina se uvek bira prema preseku kabla, a ne prema tome koliko uređaja želite da priključite.
services: [osigurac, tabla, fid]
related: [zasto-iskace-osigurac, topljivi-ili-automatski-osiguraci, fid-sklopka-izbacuje]
faq:
  - q: Šta znači oznaka B16?
    a: Slovo B je karakteristika okidanja, a 16 je nazivna struja u amperima. Osigurač B16 trajno propušta do 16 A, a na kratak spoj reaguje gotovo trenutno kada struja dostigne tri do pet puta veću vrednost, odnosno 48 do 80 A.
  - q: Da li mogu da zamenim B16 osigurač sa C16?
    a: Oba propuštaju istu trajnu struju, ali C reaguje na kratak spoj tek pri većoj struji. Na dugim vodovima to može da znači da osigurač ne isključi dovoljno brzo. Zato tu zamenu ne treba raditi bez provere instalacije.
  - q: Zašto ne smem da stavim jači osigurač, na primer 20 A umesto 16 A?
    a: Osigurač štiti kabl. Ako je kabl predviđen za 16 A, osigurač od 20 A pustiće struju koju kabl ne podnosi trajno, pa se kabl pregreva u zidu. To je čest uzrok požara u starim stanovima.
  - q: Koji osigurač ide za utičnice, a koji za svetlo?
    a: U praksi se za svetlo najčešće koristi osigurač od 10 A, a za utičnice od 16 A, uz odgovarajući presek kabla. Tačan izbor zavisi od kabla, dužine voda i načina polaganja.
  - q: Šta je D karakteristika i da li je ima u stanu?
    a: D osigurači reaguju na kratak spoj tek pri deset do dvadeset puta većoj struji od nazivne. Koriste se za motore i transformatore sa veoma velikom strujom pri uključivanju, a u stanovima se praktično ne koriste.
sources:
  - title: ABB, System pro M, tehnički katalog automatskih osigurača (karakteristike B, C, D prema IEC 60898-1)
    url: https://library.e.abb.com/public/50ee702e65c293a7c1256f6b0040619b/2CSC400001D0201.pdf
  - title: 'ABB, tabele koordinacije (B: Im = 3 do 5 In, C: 5 do 10 In, D: 10 do 20 In)'
    url: https://library.e.abb.com/public/507f908158d750d5c1257ce7002d54b2/CoordinationTablescompacten.pdf
  - title: Hager, katalog zaštitne opreme (krive B i C, IEC 60898-1)
    url: https://assets1.sc.hager.com/exports/files/19en_imc_catafr_web_289_chapters_446-561.pdf
  - title: Pravilnik o tehničkim normativima za električne instalacije niskog napona
    note: '„Sl. list SFRJ“, br. 53/88 i 54/88 i „Sl. list SRJ“, br. 28/95, zaštita od prekomernih struja'
checked: 2026-12-02
published: 2026-12-02
---

Na svakom automatskom osiguraču piše oznaka poput B16 ili C10. Slovo i broj imaju dva potpuno različita značenja, i kada se razumeju, lako je shvatiti zašto osigurač ne sme da se bira „napamet“.

## Šta znači broj

Broj je nazivna struja u amperima, odnosno struja koju osigurač trajno propušta bez isključivanja. Osigurač se bira tako da ta struja ne bude veća od struje koju kabl trajno podnosi. Zato je pravilo jednostavno: **jačinu osigurača određuje kabl.**

## Šta znači slovo

Slovo je karakteristika okidanja i govori pri kojoj struji osigurač reaguje gotovo trenutno, odnosno pri kratkom spoju. Prema standardu IEC 60898-1, kako ga navode proizvođači ABB i Hager:

| Karakteristika | Trenutno isključenje pri | Primer za 16 A | Gde se koristi |
|---|---|---|---|
| B | 3 do 5 puta nazivne struje | 48 do 80 A | Utičnice i rasveta u stanovima, dugi vodovi |
| C | 5 do 10 puta nazivne struje | 80 do 160 A | Uređaji sa većom strujom pri uključivanju |
| D | 10 do 20 puta nazivne struje | 160 do 320 A | Motori i transformatori, ne u stanovima |

Pored ovog brzog dela, svaki automatski osigurač ima i termički deo, koji reaguje na preopterećenje. On isključuje sporije, tek kada povećana struja traje duže, pa kratkotrajno uključivanje fena ili usisivača ne izbacuje osigurač.

## Zašto se u stanu najčešće koristi B

Kod kratkog spoja na kraju dugog voda struja nije toliko velika kao kod kratkog spoja pored table, jer i sam kabl ima otpor. Osigurač B reaguje već pri tri do pet puta nazivne struje, pa sigurnije isključi i takav kvar. Osigurač C je bolji izbor kada uređaj pri uključivanju kratko povuče veliku struju (na primer neki motori ili veće grupe LED rasvete sa napajanjima), pa B povremeno izbaci bez stvarnog kvara.

<div class=„box box-safe“>

**Šta možete bezbedno sami**

- Pogledajte oznake na osiguračima u tabli i zapišite ih ili ih fotografišite.
- Proverite da li pored osigurača piše za koju sobu ili uređaj su. Ako ne piše, zapišite sami koji krug gasi koji deo stana.
- Ne menjajte osigurače i ne skidajte poklopac table.

</div>

<div class=„box box-call“>

**Kada da pozovete električara**

- Neko je ranije stavio jači osigurač „da ne izbacuje“.
- U tabli su pomešani različiti tipovi osigurača bez jasnog razloga.
- Osigurač C stalno izbacuje ili B izbacuje pri uključivanju određenog uređaja.
- Tabla nema FID sklopku. Više o tome u članku [FID sklopka izbacuje](../fid-sklopka-izbacuje/).

</div>

## Propis i praksa

Pravilnik o tehničkim normativima za električne instalacije niskog napona zahteva da zaštita od prekomernih struja odgovara provodniku koji štiti. Koja će karakteristika (B ili C) biti izabrana za određeni krug stvar je proračuna i projekta, a ne slobodnog izbora pri zameni.

<div class=„box box-practice“>

**Preporuka iz prakse**

Kada se menja osigurač, nov treba da bude iste karakteristike i jačine kao stari, osim ako električar proveri kabl i dužinu voda i zaključi da treba drugačije. Na novim tablama dobro je da svaki osigurač ima natpis. Kada nešto izbaci u ponoć, tačno znate koji krug je u pitanju.

</div>
