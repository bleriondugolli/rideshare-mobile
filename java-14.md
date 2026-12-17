# RideShare — Java 14

## Çfarë ndërtova
Prej Java 13, shtova tri teste të kalueshme për funksionin e pranimit të kërkesave, një skript `npm test`, udhëzimet e instalimit/testimit/nisjes në `aplikacioni/README.md` dhe këtë raport.

## Prova 1 — Testet dhe ndërtimi
Testet janë në `aplikacioni/tests/pranim.test.mjs`. Një logjikë e veçuar për rezultatet është në `aplikacioni/src/lib/pranim.mjs`. Komanda është `npm test`, e lidhur me `node --test tests/*.test.mjs`. Commit-i i testuar fillimisht ishte `f582ce5a892b4f1fcf13cc23c53fecd25b16ef50`; commit-i bazë ishte `11f61f305f1020118052075dbeb2ad7f1dd8f408`.

| Rasti | Gjendja dhe veprimi | Pritshmëria | Rezultati real pas rileximit | Niveli i provës |
| --- | --- | --- | --- | --- |
| 1 · Pranimi i vlefshëm | U7 ka 1 vend; pronari Driton pranon K2 që është në pritje. | 200; vendet `1 → 0`; K2 bëhet `e pranuar`. | Në test: 200; vendet 0; kërkesa `e pranuar`. | Unit test me të dhëna të simuluara |
| 2 · Vendi i fundit është zënë | U7 ka 0 vende; Driton provon të pranojë K2. | 409; vendet mbeten 0; K2 mbetet `ne pritje`. | Në test: 409; vendet 0; K2 `ne pritje`; mutacion false. | Unit test me të dhëna të simuluara |
| 3 · Shoferi tjetër nuk ka leje | U7 i Dritonit ka 1 vend; Beni i U9 provon të pranojë K2. | 403; vendet mbeten 1; K2 mbetet `ne pritje`. | Në test: 403; vendet 1; K2 `ne pritje`; mutacion false. | Unit test me të dhëna të simuluara |

Testi i rastit 1 e kapi gabimin e përkohshëm: llogaritja la numrin e vendeve të pandryshuar. Pritej `0`, por doli `1`. Pas korrigjimit, ritestimi kaloi 3/3.

Kontrolla ishte manuale: ekzekutova `npm test`, pastaj `npm run build`. Build-i i Next.js 16.4.2 u ndal nga paralajmërimi i sigurisë. Në worktree të veçantë, Next.js u përmirësua në 16.5.3; testet dhe build-i kaluan. Nuk u konfirmua CI/GitHub Actions.

## Prova 2 — Demonstrimi publik
Adresa publike Vercel dhe commit-i i publikuar nuk u konfirmuan. Pajisja, shfletuesi dhe ora e demonstrimit real nuk u regjistruan.

Rrjedha e planifikuar është: Artën e ftojmë si udhëtare për të kërkuar vend në U7; Dritonin e hapim si pronar dhe e pranojmë K2; pas suksesit, rifreskojmë të dy sesionet. Të dyja pamjet duhet të tregojnë K2 `e pranuar` dhe të njëjtin numër vendesh. Demonstrimi dy-sesion nuk u krye realisht.

## Prova 3 — Udhëzimet në README
Hyrja e përgjithshme është `README.md`, ndërsa udhëzimet e aplikacionit janë në `aplikacioni/README.md`.

```bash
cd aplikacioni
npm ci
npm test
npm run build
npm run dev
```

Hyrja lokale është `http://localhost:3000`. Emri i variablit privat është `DATABASE_URL`; konfigurimi i NextAuth mund të përdorë variabla të tjera sipas setup-it ekzistues. Nuk u dorëzuan vlera private.

## Kufizimet dhe hapi i ardhshëm
Nuk u verifikuan demonstrimi dy-sesion në telefon, adresa publike Vercel, databaza reale, push-i në remote dhe CI. Push-u u refuzua sepse `origin/main` ka commit-e që mungojnë në checkout-in lokal.

Hapi i ardhshëm: sinkronizo remote/main me kujdes, provo CI-n, publiko në Vercel, hap adresën nga një dritare private dhe kryej testin me dy sesione — një për Artën dhe një për Dritonin.

## Përdorimi i AI
Përdora Copilot SDK në VS Code për të shqyrtuar kodin, shtuar testet, ekzekutuar `npm test` dhe `npm run build`, përgatitur përmirësimin e Next.js dhe shkruar raportin. Rezultatet u kontrolluan nga output-i i komandave: 3 teste kaluan, build-i kaloi në Next.js 16.5.3 në worktree të veçantë.
