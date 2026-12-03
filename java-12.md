# RideShare — Java 12 · Validimi dhe siguria mobile

## Çfarë ndërtova

Përditësova veprimin ekzistues `PATCH /api/kerkesat/[id]` në `aplikacioni/src/app/api/kerkesat/[id]/route.ts`. Serveri merr identitetin nga sesioni, refuzon sesionin që mungon (401), validon ID-në numerike të kërkesës (400) dhe kontrollon pronësinë e udhëtimit në databazë para se ta pranojë (403 për përdorues tjetër). Klienti nuk mund të caktojë rolin, pronarin apo numrin e vendeve.

Pranimi i kërkesës dhe ulja e vendeve bëhen në një statement SQL të kushtëzuar: kërkesa duhet të jetë në pritje, udhëtimi duhet të ketë vende dhe përdoruesi duhet të jetë shoferi pronar. Për gabimet kthehen kode të dallueshme (400, 401, 403, 404, 409 ose 503). Përsëritja e një kërkese tashmë të pranuar nga shoferi pronar kthen sukses me `alreadyAccepted: true` dhe nuk ul vendet sërish.

Fshehja e butonit nuk mbron të dhënat: një klient mund të dërgojë vetë kërkesë HTTP. Prandaj autorizimi dhe validimi bëhen në server për çdo thirrje.

## Përgatitja

Kodi është përgatitur për përdorim me ID numerike të kërkesave dhe udhëtime/kërkesa të ruajtura në skemën ekzistuese. Nuk krijova ose ndryshova të dhëna në databazën reale dhe nuk kam verifikuar sesione testimi.

- ID-të fiktive, vendet fillestare, shoferi pronar, udhëtarët dhe sesionet e ndara: **nuk u përgatitën/provuan në Neon**.
- Mos përdor llogari apo udhëtime reale për provat; përgatit udhëtim testimi me 2 vende për rastin 1 dhe një tjetër me 1 vend për rastin 3.

## Provat që bëra

### Rasti 1 · Pranimi i vlefshëm

- ID e udhëtimit dhe kërkesës, vendet para/pas: **nuk u provua në Neon**.
- Veprimi, përgjigjja reale dhe gjendja e ruajtur: **nuk u provuan me llogari testimi**.
- Çfarë pa udhëtari pas rileximit: **nuk u provua**.
- Përsëritja me të njëjtën ID: logjika e endpoint-it kthen sukses idempotent vetëm pasi kontrollon pronësinë; **nuk u verifikua me thirrje reale**.

### Rasti 2 · Serveri refuzon veprimin e palejuar

- Thirrje nga sesioni i udhëtarit, pa sesion dhe me ID të pavlefshme: **nuk u kryen në serverin e publikuar**.
- Përgjigjet e përcaktuara në kod: 403 për përdorues që nuk është shoferi pronar, 401 pa sesion, 400 për ID jo numerike. Nuk u kontrollua gjendja e databazës pas këtyre thirrjeve reale.
- Prova me role ose vende të dërguara nga klienti: **nuk u krye**. Endpoint-i nuk i lexon këto fusha nga trupi i kërkesës.

### Rasti 3 · Vendi i fundit, vetëm një fitues

- Udhëtim me 1 vend dhe dy kërkesa: **nuk u përgatit në Neon**.
- Dy thirrje të njëkohshme, përgjigjet, pranimi përfundimtar dhe rileximi nga udhëtarët: **nuk u provuan**.
- SQL-ja përdor kushtet për statusin në pritje dhe vende pozitive, si dhe bllokon rreshtat e kërkesës/udhëtimit gjatë veprimit. Kjo është mbrojtja e implementuar; ajo vetë nuk zëvendëson demonstrimin praktik me thirrje paralele.

## Ku gjendet puna

- Pranimi dhe kontrollet e sesionit/pronësisë: `aplikacioni/src/app/api/kerkesat/[id]/route.ts`.
- Leximi i gjendjes së udhëtimit sipas përdoruesit: `aplikacioni/src/lib/kerkesat.ts`.
- Skema e kërkesave dhe indeksi: `aplikacioni/schema-java10.sql`.
- Kufiri për vendet negative në skemën bazë: `aplikacioni/schema.sql` (`CHECK (vende >= 0)`).
- Build-i lokal: `npm.cmd run build` përfundoi me sukses pasi u hoq një `route.ts` bosh dhe i papërdorur te API-ja e njoftimeve.
- Deploy: [aplikacioni në Vercel](https://aplikacioni-csoufians-udhtimet.vercel.app). Deploy ID/inspect: [ExkGdrLUxKE1oZZpZzf2dQQiFD9S](https://vercel.com/udhtimet/aplikacioni/ExkGdrLUxKE1oZZpZzf2dQQiFD9S). Dalja e CLI-së dha URL-në, por statusi përfundimtar i build-it në Vercel nuk u konfirmua në këtë sesion.

## Prova me kolegun

**Nuk u krye.** Kolegu duhet të zgjedhë ID/rend të ri, të parashikojë rezultatin dhe pastaj të krahasojë përgjigjet me gjendjen e lexuar nga serveri.

## Kufizimi dhe përmirësimi

Build-i lokal kaloi. Provat me sesione të ndara, Neon, lejet, rileximet pas pranimit dhe gara e dy shkrimeve nuk janë kryer, prandaj nuk raportohen si rezultate të vërtetuara. Hapi vijues është kryerja e tyre me llogari dhe të dhëna fiktive, pastaj shënimi i ID-ve dhe përgjigjeve reale në këtë raport.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)

U përdor ndihma e AI për rishikimin e endpoint-it, ndryshimin e përgjigjes idempotente, diagnostikimin e gabimit të build-it, heqjen e skedarit bosh dhe hartimin e këtij raporti. Verifikimi i kryer ishte build-i lokal; testet e databazës dhe autorizimit nuk u kryen.

## Pas dorëzimit të parë

Plotësoje këtë seksion pas krijimit të Issue-t dhe commit-it të kontrolluar.
