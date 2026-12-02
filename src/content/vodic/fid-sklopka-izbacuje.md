---
title: FID sklopka izbacuje
seoTitle: 'FID sklopka izbacuje: najčešći uzroci i šta da uradite'
description: FID sklopka izbacuje kada deo struje odlazi u zemlju. Najčešći uzroci su vlaga, grejač bojlera ili veš mašine i oštećen kabl. Kako da suzite uzrok bez rizika.
card: Vlaga, grejač ili oštećen kabl. Kako da suzite uzrok bez rizika.
icon: alert
topic: kvarovi
quarters: [2, 3]
summary: FID sklopka izbacuje kada primeti da deo struje ne ide nazad kroz nulu, nego u zemlju, najčešće kroz vlagu ili oštećenu izolaciju. To je zaštita od strujnog udara, pa je nikad ne treba premošćavati. Uzrok se najčešće krije u jednom uređaju ili u vlažnoj utičnici, a pronalazi se isključivanjem uređaja jednog po jednog.
services: [kvar, fid, grejacv]
related: [zasto-iskace-osigurac, ves-masina-izbacuje-struju, bojler-ne-greje-vodu]
faq:
  - q: Šta znači 30 mA na FID sklopki?
    a: To je struja curenja na koju sklopka reaguje. Sklopka od 30 mA isključuje kada razlika između struje koja ulazi i struje koja se vraća dostigne najviše 30 miliampera. Ta vrednost je izabrana zato što štiti ljude od opasnog strujnog udara.
  - q: Da li smem da premostim FID da ne izbacuje?
    a: Ne. Time uklanjate jedinu zaštitu koja prepoznaje curenje struje kroz telo. Ako FID izbacuje, uzrok treba pronaći, a sklopka mora da ostane u funkciji.
  - q: Zašto FID izbacuje posle kiše?
    a: Najčešće zbog vlage u spoljnoj utičnici, rasveti na terasi ili razvodnoj kutiji na fasadi. Voda smanjuje otpor izolacije i deo struje odlazi u zemlju. Takvo mesto treba osušiti, pregledati i zaštititi od vode.
  - q: Koliko često treba pritisnuti test dugme?
    a: Proizvođači preporučuju redovnu proveru. ABB, na primer, savetuje proveru test dugmetom na svakih šest meseci. Ako sklopka ne isključi kada pritisnete dugme, treba je zameniti.
  - q: FID izbacuje noću, kada niko ništa ne uključuje. Zašto?
    a: Uređaji koji se sami uključuju (bojler na termostat, frižider, zamrzivač) mogu da imaju kvar koji se javlja tek kada počnu da rade. Pomaže da zapišete vreme kada je izbacilo i koji uređaji su tada mogli da rade.
sources:
  - title: ABB, Residual current devices, korisnička brošura (provera test dugmetom na šest meseci)
    url: https://library.e.abb.com/public/da743a0554c0fe3fc12573060030a49b/2CDC420007L0201.pdf
  - title: ABB, FAQ RCCBs (tipovi AC, A i način reagovanja)
    url: https://library.e.abb.com/public/8d7aeb25c10b4a839c43878fa9718de4/FAQ_RCCBs.pdf
  - title: Schneider Electric, učestalost testiranja FID sklopke (lokalni propisi i uslovi sredine)
    url: https://www.se.com/uk/en/faqs/FA166867
  - title: SRPS HD 60364-4-41:2017, Električne instalacije niskog napona, zaštita od električnog udara
    url: https://iss.rs/en/project/show/iss:proj:65460
    note: Institut za standardizaciju Srbije. Standard se kupuje, ovde je samo prepričan princip.
  - title: Pravilnik o tehničkim normativima za električne instalacije niskog napona
    note: '„Sl. list SFRJ“, br. 53/88 i 54/88 i „Sl. list SRJ“, br. 28/95'
checked: 2026-12-02
published: 2026-12-02
---

FID sklopka (u stručnoj literaturi zaštitni uređaj diferencijalne struje) neprestano poredi struju koja kroz fazu ulazi u instalaciju sa strujom koja se kroz nulu vraća. U ispravnoj instalaciji te dve struje su jednake. Ako deo struje nađe drugi put, na primer kroz vlagu, metalno kućište uređaja ili ljudsko telo, sklopka primeti razliku i isključi napajanje za delić sekunde.

Zato FID nije isto što i osigurač. Osigurač reaguje na preveliku struju, a FID na struju koja ide tamo gde ne bi smela.

## Najčešći uzroci

| Uzrok | Tipičan znak |
|---|---|
| Grejač bojlera, veš mašine ili sudo mašine | Izbacuje kada uređaj počne da greje vodu |
| Vlaga u spoljnoj utičnici ili rasveti | Izbacuje posle kiše, pranja terase ili zimi kad se stvara kondenz |
| Oštećen kabl (bušenje, ekser, glodari) | Izbacuje stalno, i kada su svi uređaji isključeni |
| Stari uređaj sa oštećenom izolacijom | Izbacuje čim ga uključite u bilo koju utičnicu |
| Više uređaja sa malim curenjem | Izbacuje povremeno, bez jasnog obrasca |

Poslednji slučaj je manje poznat. Svaki uređaj sa filterom za smetnje (računari, televizori, punjači) ima malu, normalnu struju curenja. Kada ih je mnogo na jednoj FID sklopki, zbir može da se približi granici od 30 mA, pa sklopka ponekad izbaci bez vidljivog razloga.

## Kako da suzite uzrok

<div class=„box box-safe“>

**Šta možete bezbedno sami**

- Spustite sve automatske osigurače ispod FID sklopke, pa podignite FID.
- Ako FID drži, podižite osigurače jedan po jedan. Kada FID izbaci, znate na kom krugu je problem.
- Na tom krugu isključite sve uređaje iz utičnica i probajte ponovo. Ako sada drži, uključujte uređaje jedan po jedan.
- Ako FID izbaci i kada su svi uređaji isključeni, kvar je u instalaciji. Tada ostavite taj krug isključen.
- Ne otvarajte utičnice, kutije ni tablu.

</div>

<div class=„box box-call“>

**Kada da pozovete električara**

- FID izbacuje kada su svi uređaji isključeni iz utičnica.
- FID ne isključuje kada pritisnete test dugme. Tada sklopka ne štiti i mora da se zameni.
- Osetili ste „struju“ kada ste dodirnuli uređaj, česmu ili kadu.
- Izbacuje posle kiše, a na terasi ili fasadi postoje utičnice ili rasveta.

</div>

## Šta kaže propis, a šta je preporuka

Standard SRPS HD 60364-4-41:2017 uređuje zaštitu od električnog udara i predviđa dodatnu zaštitu FID sklopkom od najviše 30 mA za utičnice opšte namene koje koriste obični korisnici. Stare instalacije građene po ranijim propisima često nemaju FID sklopku, i to ne znači automatski da su nezakonite, ali znači da nemaju zaštitu koja se danas smatra osnovnom. Ugradnja FID sklopke u postojeću tablu je obično brz posao, ako tabla i instalacija to dozvoljavaju.

Za domaćinstva u Srbiji nismo našli propis koji određuje tačan rok za proveru test dugmetom. Proizvođači preporučuju redovnu proveru, a ABB u uputstvu za korisnike navodi proveru na svakih šest meseci.

<div class=„box box-practice“>

**Preporuka iz prakse**

Pritisnite test dugme dva puta godišnje, na primer kada pomerate sat na letnje i zimsko računanje vremena. Lako se pamti, a odmah ćete znati da li sklopka radi. Pre testa ugasite računar i sve što ne sme naglo da ostane bez struje.

</div>
