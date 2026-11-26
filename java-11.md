# RideShare — Java 11: Njoftimet e përgjigjes

## Çfarë u shtua

- Kur shoferi pranon një kërkesë, databaza ruan statusin `e pranuar`, ul vendet e lira dhe krijon njoftim për udhëtarin në të njëjtin statement SQL.
- Çelësi unik `(kerkesa_id, lloji)` parandalon njoftimet e dyfishta. Përsëritja e pranimit të një kërkese të pranuar kthen sukses pa ulur përsëri vendet.
- API-ja e njoftimeve përdor identitetin nga sesioni për të kufizuar listën te marrësi. Lista rifreskohet periodikisht, shfaq numrin e njoftimeve të palexuara dhe sinjalizon njoftimet e reja.
- Hapja e njoftimit e shënon si të lexuar në server. Faqja e lidhur kontrollon marrësin dhe lidhjen mes njoftimit, kërkesës dhe udhëtimit.

## Skema dhe publikimi

- Skema e kërkesave është te `aplikacioni/schema-java10.sql`; tabela e njoftimeve krijohet nga `aplikacioni/schema-java11.sql`.
- Përdoruesi konfirmoi se migrimi Java 11 është ekzekutuar në të njëjtën databazë Neon të projektit. Nuk u bë verifikim i drejtpërdrejtë i tabelave nga ky mjedis.
- Deploy-i production në Vercel përfundoi me sukses: [aplikacioni](https://aplikacioni-pi.vercel.app). Deploy ID: `dpl_4CuS8gEnp6Hb3xJQtEc3wFCbBqZh`.

## Provat

### Prova teknike: Build dhe endpoint publik

- **Build:** `npm.cmd run build` përfundoi me sukses; Next.js përpiloi kodin dhe kontrolli TypeScript kaloi.
- **Faqja production:** `GET https://aplikacioni-pi.vercel.app/` ktheu HTTP 200.
- **Mbrojtja pa sesion:** `PATCH /api/kerkesat/1` pa hyrje ktheu HTTP 401; kërkesa u bllokua para ndryshimit të databazës.
- **Kufizim:** Këto kontrolle nuk provojnë pranimin me llogarinë e shoferit, krijimin e njoftimit ose uljen e vendeve.

### Prova 1: Njoftimi krijohet pas pranimit

- **Hapat:** Udhëtari dërgon kërkesë; shoferi e pranon; udhëtari hap listën e njoftimeve.
- **Rezultati i pritshëm:** Statusi bëhet `e pranuar`, vendet pakësohen me një, shfaqet një njoftim i palexuar dhe ai hapet te kërkesa përkatëse.
- **Statusi:** Nuk u verifikua plotësisht me dy llogari. Në pamjen e dhënë nga përdoruesi, udhëtimi 2 kishte një kërkesë të pranuar dhe një në pritje, me një vend të lirë.

### Prova 2: Pranimi i kërkesës në pritje

- **Hapat:** Si shofer i identifikuar, prano kërkesën në pritje për udhëtimin 2.
- **Rezultati i pritshëm:** Kërkesa pranohet dhe krijohet njoftimi për udhëtarin.
- **Rezultati i vëzhguar:** Dështoi në production me mesazhin “Kërkesa nuk u përditësua. Provo përsëri.” Përdoruesi raportoi se ndodh edhe për kërkesa të tjera. Shkaku i gabimit në databazë nuk u identifikua ende.

### Prova 3: Pranimi i përsëritur dhe njoftimi i dyfishtë

- **Hapat:** Përsërit pranimin e së njëjtës kërkesë të pranuar; kontrollo statusin e vendeve dhe numrin e njoftimeve.
- **Rezultati i pritshëm:** Kërkesa mbetet e pranuar, vendet nuk pakësohen përsëri dhe ekziston vetëm një njoftim për atë përgjigje.
- **Statusi:** Nuk u provua manualisht.

### Prova 4: Kufizimi i njoftimeve sipas marrësit

- **Hapat:** Hyr si udhëtar dhe provo të lexosh listën ose të hapësh një njoftim që i përket një përdoruesi tjetër.
- **Rezultati i pritshëm:** Lista përmban vetëm njoftimet e sesionit aktual; njoftimi i përdoruesit tjetër nuk hapet.
- **Statusi:** Nuk u provua manualisht me dy llogari.

### Prova 5: Shënimi si i lexuar

- **Hapat:** Hape një njoftim të palexuar dhe rifresko listën.
- **Rezultati i pritshëm:** Njoftimi shënohet si i lexuar në databazë dhe numri i palexuar ulet.
- **Statusi:** Nuk u provua manualisht.

### Prova 6: Rifreskimi dhe sinjalizimi i njoftimeve të reja

- **Hapat:** Mbaj hapur listën e njoftimeve, krijo një përgjigje nga sesioni i shoferit dhe prit rifreskimin automatik.
- **Rezultati i pritshëm:** Njoftimi shfaqet pa rifreskuar faqen dhe sinjalizohet vetëm një herë gjatë sesionit.
- **Statusi:** Nuk u provua manualisht.

## Skedarët kryesorë

- Skema e njoftimeve: `aplikacioni/schema-java11.sql`.
- Lista dhe ndërveprimet e njoftimeve: `aplikacioni/src/components/Njoftimet.tsx`.
- API-ja e listës: `aplikacioni/src/app/api/njoftimet/route.ts`.
- API-ja e shënimit si e lexuar: `aplikacioni/src/app/api/njoftimet/[id]/route.ts`.
- Pranimi dhe krijimi i njoftimit: `aplikacioni/src/app/api/kerkesat/[id]/route.ts`.
- Hapja e njoftimit: `aplikacioni/src/app/udhetimi/[id]/kerkesa/page.tsx`.

## Çfarë mbetet

Build-i, faqja publike dhe bllokimi i endpoint-it pa sesion u verifikuan. Pranimi me sesion shoferi ende dështon në production dhe kërkon kontrollin e Runtime Logs të Vercel-it për gabimin e regjistruar nga endpoint-i. Pas rregullimit duhen përsëritur provat 1–6, duke ruajtur ID-në e kërkesës, statusin para/pas, numrin e vendeve dhe numrin e njoftimeve.

## Ndihma nga AI

U përdor AI për zhvillimin dhe dokumentimin e kësaj veçorie. Deploy-i në Vercel u publikua me sukses. Provat manuale të listuara më sipër nuk janë kryer, përveç vëzhgimit të dështimit të pranimit të raportuar nga përdoruesi.
