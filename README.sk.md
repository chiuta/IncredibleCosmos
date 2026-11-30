# The Incredible Cosmos

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.5 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** plne offline

Jazyky rozhrania: **rumunčina, angličtina, francúzština, taliančina, španielčina, portugalčina (PT), nemčina, maďarčina**

108 kozmických gravitačných hlavolamov v jedinom súbore HTML, s procedurálnym 3D vesmírom pre každý hlavolam.

**Živá aplikácia:** https://chiuta.github.io/IncredibleCosmos/

**Novinka vo verzii 2.0.0:** *Editor úrovní* — tlačidlo „✎ Level editor“ v ponuke: umiestnite cieľ, kométu (potiahnutím jej dáte rýchlosť) a pevné telesá, vyberte objekty, ktoré hráč dostane, a **automatické overenie** deterministicky hľadá riešenie podľa rovnakej fyziky ako hra (úroveň potom dostane odznak „Overené“). Úroveň môžete zdieľať ako **krátky kód**, **odkaz** alebo QR kód vytvorený offline; príjemca ju môže odohrať a vložené riešenie si lokálne znova overiť. Vlastné úrovne nikdy nemenia získané hviezdičky; možno ich uložiť do „Moje úrovne“ (iba na tomto zariadení). Režim na čas a duch nie sú súčasťou tejto verzie.

![Screenshot](screenshot.en.png)

## Čo to je

Hlavolam založený na gravitácii: umiestňujete planéty, hviezdy a ďalšie objekty tak, aby ich gravitácia nasmerovala kométu k cieľu. Aplikácia obsahuje 108 hlavolamov v 12 tematických kategóriách, s tromi úrovňami obťažnosti (ľahká, stredná, ťažká) a hodnotením od jednej do troch hviezdičiek. Rozhranie je v rumunčine; zobrazený názov je „The Incredible Cosmos · 108 Puzzle-uri Cosmice“.

## Ako hra funguje

Kométu nikdy neriadite. Vyletí v smere šípky a zvyšok urobí gravitácia — vašou úlohou je usporiadať malý kútik vesmíru tak, aby jeho príťažlivosť ohla dráhu na cieľ. Stlačte **▶ PLAY**, sledujte, vráťte späť, preusporiadajte, skúste znova. Čím menej objektov potrebujete, tým viac hviezdičiek získate.

| Objekt | Čo robí v simulácii |
|---|---|
| 🪐 Planéta | Stredná gravitácia (hmotnosť 80, dosah ≈ 75 px). |
| 🌙 Mesiac | Slabá gravitácia (hmotnosť 20, dosah ≈ 45 px): na jemné úpravy. |
| ⭐ Hviezda | Silná gravitácia (hmotnosť 400, dosah ≈ 130 px). |
| 🕳️ Čierna diera | Najsilnejšia gravitácia (hmotnosť 1200, dosah ≈ 170 px) — a pohltí kométu, ak sa priblíži príliš blízko. |
| 🌀 Vír | Stredná gravitácia (hmotnosť 150), ktorá kométu navyše tlačí do strany, do otáčania, v okruhu ≈ 85 px. |
| ⚡ Zosilňovač | Bez gravitácie; zrýchli kométu, kým ním prechádza. |
| 💥 Bomba | Jednorazová: pri dotyku exploduje a odhodí kométu od seba. |
| 🛡️ Štít | Odráža kométu ako zrkadlo. |
| 🌀 Červia diera A / B | Dvojica: kométa, ktorá vstúpi do jednej, vyjde z druhej so zachovaným smerom. |

Pokus zlyhá, ak čierna diera pohltí kométu alebo opustí hraciu plochu. Nie každý hlavolam ponúka všetky objekty. *Hodnoty pochádzajú z kódu hry (verzia 2.0.1); sú to ladiace konštanty, nie skutočné astrofyzikálne jednotky.* Úprimná poznámka: 108 hlavolamov sú variácie tej istej mechaniky. Repozitár obsahuje jednu snímku obrazovky pre každý jazyk rozhrania (`screenshot.<lang>.png`).

## Funkcie

- 108 hlavolamov zoskupených do 12 kategórií (Literary, Philosophical, Critical, Readers, Future AI, NHI, Multi-D, Extra-U, Stellar, Hyper-C, Meta-C, Interior), s filtrovaním podľa kategórie („All“) a poľom **Search puzzle**: prehľadáva názvy, podnadpisy, ciele, kategórie, obťažnosť a dostupné objekty (napr. „wormhole“, „teleports“, „easy“), ignoruje diakritiku a vyžaduje zhodu všetkých slov; zobrazí počet výsledkov.
- Objekty na umiestnenie: planéta, mesiac, hviezda, čierna diera, zosilňovač, bomba, štít, vír, červia diera A a červia diera B (pozri „Ako hra funguje“).
- Cieľ, ktorý sa líši podľa hlavolamu, napríklad „Guide the comet to the target“, „Teleport the comet through the wormhole“ alebo „As few objects as possible“.
- Simulácia s tlačidlami **▶ PLAY**, rýchlosťami 0.5×/1×/2×/4×, **↩** (späť) a **↻** (reset); dráha kométy sa zobrazuje bodkovanou čiarou.
- Hodnotenie hviezdičkami: čím menej použitých objektov, tým viac hviezdičiek; najlepší výsledok každého hlavolamu sa ukladá.
- Tlačidlo **3D Universe** pri každom hlavolame otvorí procedurálne 3D zobrazenie (Three.js), ktoré sa otáča myšou alebo prstom, s priblížením kolieskom myši.
- **Klávesnica:** `Tab` na obrazovke hry, šípky (Shift = veľký krok) posúvajú kurzor, `Enter`/`Space` umiestni vybraný objekt, `1`–`8` vyberajú objekt, `P` = Play, `U` = späť, `R` = reset; výsledky a akcie sa oznamujú čítačkám obrazovky (oblasť `aria-live`).
- Galéria: „▶ Continue: next unsolved“ a „Clear progress“ (s potvrdením); hviezdičky sa ukladajú hneď po vyriešení hlavolamu.
- Odkaz „📖 The Book“ na alexio.tf a odkazy na podporu (Buy Me a Coffee).

## Používateľská príručka

1. V zozname hlavolamov vyberte kategóriu alebo zadajte text do „Search puzzle“, potom kliknite na kartu.
2. Kométa vyletí v smere šípky. Vyberte objekt na paneli nástrojov dole.
3. Kliknite na miesto na obrazovke, kam ho chcete umiestniť; už umiestnený objekt môžete presunúť potiahnutím.
4. Stlačte **▶ PLAY**. Gravitácia vychyľuje kométu; ak dosiahne cieľ (🎯), vyhrali ste. Ak minie, stlačte **↻ Retry** alebo **↻** (reset).
5. Pomocou **↩** vrátite späť posledný umiestnený objekt a tlačidlami rýchlosti simuláciu zrýchlite.
6. Na konci hlavolamu ho zatvorte a vyberte ďalší; postup (hviezdičky) sa ukladá automaticky.
7. Pre 3D zobrazenie stlačte **3D Universe** na karte; potiahnutím otáčajte, posúvaním kolieska približujte, **✕ Close** ukončí zobrazenie.

## Súkromie a sieť

- **Lokálne úložisko (localStorage):** jediný kľúč, `incrediblecosmos.progress`, s hviezdičkami získanými v každom hlavolame. Nikdy neopúšťa zariadenie.
- **Sieť:** React 18 a Three.js r128 sú súčasťou súboru (bez CDN). Aplikácia nevykonáva žiadne požiadavky na servery tretích strán a nemá analytiku. Odkazy na alexio.tf a Buy Me a Coffee sa otvoria iba po kliknutí. Politika CSP stránky povoľuje skripty iba podľa hashu SHA-256 (bez `'unsafe-inline'` pre skripty) a obmedzuje pripojenia na `connect-src 'self'` (sprísnené pri audite druhého kola po overení kódu: žiadne požiadavky navonok); externé odkazy sú obyčajné kotvy.

## Spustenie lokálne / offline

Stiahnite si `index.html` (približne 1,1 MB) a otvorte ho v prehliadači; funguje bez internetu. 3D zobrazenie vyžaduje WebGL.

## Licencia

MIT — pozri súbor LICENSE.

## Audit

Audit: 2026-10-10 — overené v kóde: jediné výskyty `fetch`/`XMLHttpRequest` sú v nepoužívaných načítavačoch Three.js r128; kód aplikácie nevolá žiadny externý zdroj. Opravy kontrastu a chyba štýlovania tlačidla „All“.

## Test konzistencie README a kódu (2.1.0)

`tests/readme-valori.test.mjs` overuje bez prehliadača a vo všetkých 8 README, že hmotnosti a dosahy v tabuľke „Ako hra funguje“ (planéta 80/75, mesiac 20/45, hviezda 400/130, čierna diera 1200/170, vír 150/85) zodpovedajú konštantám v `index.html`. Samotná hra sa nezmenila.

**Nezmenené a prečo:** snímky obrazovky (`screenshot.<lang>.png`) neboli znova vytvorené: v tejto relácii nie je stabilný prehliadač s WebGL; existujúce zostávajú.

## História / zoznam zmien

### 2.1.0 — 2026-10-27
- Test konzistencie README a kódu pre tabuľku mechaniky hry.


### 1.2.7 — 2026-10-23

- Oprava: poškodený záznam uloženého postupu (`null`, záporný alebo obrovský počet hviezdičiek v `incrediblecosmos.progress`) pri spustení zrútil celú obrazovku; postup sa teraz overuje (0–3 hviezdičky na hlavolam). `app.json` teraz uvádza kľúč `incrediblecosmos.progress`. Nový regresný test.

### 1.2.6 — 2026-10-23

- Úložisko: kľúče teraz nesú predponu aplikácie (`incrediblecosmos.progress`, `incrediblecosmos.lang`, `incrediblecosmos.tut`); existujúce údaje sa pri spustení automaticky migrujú zo starých kľúčov (`cosmos108`, `cosmos108:lang`, `cosmos108:tut`) a staršie zálohy `.fff.json` sa stále importujú (fff-kit 1.2.0).
- Dialógy: natívne okná `alert`/`confirm`/`prompt` boli nahradené prístupnými, preloženými dialógmi `FFF.dialog` (klávesnica, zachytenie fokusu, Escape) s rovnakým správaním (fff-kit 1.2.0).

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 1.2.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.2.2 — 2026-10-22
- Blokujúce potvrdenie prehliadača pri resetovaní postupu bolo nahradené preloženým modálnym dialógom (8 jazykov).
- Mobil: všetok text rozhrania má aspoň 12 px (predtým 6–11 px) a filtračné čipy kategórií sú väčšie dotykové plochy.

### 1.2.1 — 2026-10-22
- Podnadpisy hlavolamov (typy hviezd, kategórie, krátke popisy) sú teraz preložené do všetkých 8 jazykov; predtým sa všade zobrazovali v rumunčine.

### 1.1.0 — 2026-10-14
- Záložná kópia a označovanie údajov (fff-kit).

### 1.0.0 — 2026-10-12
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (päta galérie).

### 11. október 2026 (kolo 7)
- Opravené: „Search puzzle“ prehľadávalo iba názvy (napr. „wormhole“ dalo 0 výsledkov); teraz prehľadáva aj podnadpis, cieľ, kategóriu, obťažnosť a objekty, ignoruje diakritiku, oznamuje počet výsledkov a zobrazí správu, keď nie sú žiadne. Hash CSP skriptu JSX bol prepočítaný.

### 11. október 2026 (kolo 6)
- Pridané: hra klávesnicou (kurzor šípkami, klávesové skratky), oznamy `aria-live`, „Continue“ a „Clear progress“ v galérii; postup sa ukladá pri výhre, nielen pri opustení hlavolamu.
- Bezpečnosť: CSP so `script-src` podľa hashu (5 skriptov) namiesto `'unsafe-inline'`.
- Nezmenené: 108 hlavolamov zostáva variáciami tej istej mechaniky (rozhodnutie autora o obsahu).

### 11. október 2026
- Opravené: 3D pozadie už nezobrazuje zrnité štvorce; častice (hviezdy, hmloviny) teraz používajú jemný kruhový sprite vytvorený lokálne.
- Opravené: panel „How to play“ sa zobrazí automaticky iba pri prvom otvorení (kľúč localStorage `cosmos108:tut`), sám sa zatvorí po 8 sekundách alebo klávesom Escape a zostáva dostupný cez tlačidlo „?“.
- Opravené: štruktúra s orientačnými bodmi (`<main>`, `<aside>` pre podporu); 0 porušení axe-core pri 1280 a 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Zhrnutie

The Incredible Cosmos je jednosúborová gravitačná hra s hlavolamami so 108 hlavolamami v 12 tematických kategóriách: umiestňujte planéty, hviezdy, čierne diery, zosilňovače, víry a červie diery tak, aby gravitácia nasmerovala kométu k cieľu, a získajte až tri hviezdičky. Každý hlavolam ponúka aj procedurálne zobrazenie 3D vesmíru. React a Three.js sú súčasťou balíka; postup sa uchováva v localStorage (kľúč cosmos108) a nekontaktujú sa žiadni hostitelia tretích strán. Rozhranie v rumunčine. Licencia MIT.
