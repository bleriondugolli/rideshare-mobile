# RideShare · Java 13

## Pika e nisjes

- Faqja dhe skenari fiktiv: `http://localhost:3000/udhetimi/demo-103` · detajet e udhëtimit demo 103, Elira, Gjilan → AAB.
- Commit-i bazë: `11f61f305f1020118052075dbeb2ad7f1dd8f408` (ndryshimet lokale demo nuk ishin commit-uar).
- Pajisja ose emulimi, gjerësia, shfletuesi dhe versioni: Lighthouse emuloi Moto G Power; gjerësia e saktë nuk u shënua. Chromium 158.0.0.0, Lighthouse 13.5.0.
- Mënyra e nisjes, profili i rrjetit dhe gjendja e cache-it: `npm.cmd run build` dhe `npm.cmd run start`; Navigation · Mobile · Performance; Slow 4G. Në matjen e parë Lighthouse raportoi se pastrimi i cache-it mbaroi me timeout.
- Problemi që pashë dhe çfarë parashikova: CLS ishte 0 në dy matje dhe 0,021 në të tretën. Nuk u identifikua ende elementi që lëvizi; në raportin e tretë u shfaq inspektimi “Layout shift culprits”.

## Matjet

Vlerat janë marrë nga tri raporte në të njëjtën faqe. Matja 1 pati paralajmërimin për timeout të cache-it. Nuk ka ende matje pas ndryshimit të performancës.

| Versioni | Commit | Metrika / njësia | Matja 1 | Matja 2 | Matja 3 | Mediana |
| --- | --- | --- | --- | --- | --- | --- |
| Para | `11f61f3` + ndryshime lokale demo | CLS / pa njësi | 0 | 0 | 0,021 | 0 |
| Para | `11f61f3` + ndryshime lokale demo | LCP / sekonda | 1,3 s | 1,2 s | 0,9 s | 1,2 s |
| Pas | — | CLS / pa njësi | — | — | — | — |

## Ndryshimi

- U shtua shfaqja e dy udhëtimeve demo kur databaza nuk lidhet dhe faqe statike për detajin demo 103. Skedarët: `aplikacioni/src/app/page.tsx` dhe `aplikacioni/src/app/udhetimi/[id]/page.tsx`. Ky ndryshim mundësoi faqen e provës; nuk ishte optimizim performance.
- Matjet tregojnë LCP mediane 1,2 s dhe CLS mediane 0. Një raport mati CLS 0,021, prandaj duhet kontrolluar “Layout shift culprits” për të gjetur elementin. Nuk ka matje pas optimizimit, ndaj ende s’mund të krahasohen medianat para/pas.
- Prova e ruajtur: vlerat dhe mjedisi janë kopjuar nga raportet Lighthouse në këtë bisedë; pamje ekrani nuk u ruajt.

## Rasti 1 · Lista mbërrin më shpejt

- Lista shfaqi dy udhëtime demo. Detaji demo 103 u hap dhe u verifikua me HTTP 200. Filtri nuk u provua.

## Rasti 2 · Pamja mbetet e qëndrueshme

- Lighthouse mati faqen e detajeve në telefon të emuluar. CLS ishte 0, 0 dhe 0,021. Nuk u pa apo shënua lëvizja e një butoni; faqja demo nuk përmban figurë itinerari.

## Rasti 3 · Optimizimi ruan saktësinë

- Nuk u provua. Udhëtimet demo janë vetëm për shfaqje; nuk u testuan kërkesat, pranimi, ulja e vendeve ose ndarja private e të dhënave.

## Dorëzimi

- Lidhja e Issue-t: nuk u hap.
- Korrigjimi pas kontrollit: nuk është raportuar.
- Hapat e mbetur: gjej elementin te “Layout shift culprits”; bëj një ndryshim performance të lidhur me metrikën; ndërto e nis përsëri; kryej tri matje “Pas” me të njëjtat cilësime; plotëso tabelën dhe provo filtrin/rrjedhën e rezervimit kur të jenë të disponueshme të dhënat fiktive të databazës.
