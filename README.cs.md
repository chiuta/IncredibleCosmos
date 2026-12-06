# The Incredible Cosmos

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.5 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní · **Offline:** plně offline

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

108 kosmických gravitačních hádanek v jediném souboru HTML, s procedurálně generovaným 3D vesmírem pro každou hádanku.

**Živá aplikace:** https://chiuta.github.io/IncredibleCosmos/

**Novinka ve verzi 2.0.0:** *Editor úrovní* — tlačítko „✎ Level editor“ v nabídce: umístěte cíl, kometu (přetažením jí udělíte rychlost) a pevná tělesa, zvolte objekty, které hráč dostane, a **automatické ověření** deterministicky hledá řešení se stejnou fyzikou jako hra (úroveň pak získá odznak „Verified“). Úroveň můžete sdílet jako **krátký kód**, **odkaz** nebo **QR kód** vygenerovaný offline; příjemce ji může hrát a vložené řešení si lokálně znovu ověřit. Vlastní úrovně nikdy nemění získané hvězdy; lze je uložit do „My levels“ (pouze na tomto zařízení). Režim na čas a duch nejsou součástí této verze.

![Snímek obrazovky](screenshot.en.png)

## Co to je

Hra-hádanka založená na gravitaci: rozmístíte planety, hvězdy a další objekty tak, aby jejich gravitace navedla kometu k cíli. Aplikace obsahuje 108 hádanek ve 12 tematických kategoriích, se třemi úrovněmi obtížnosti (Easy, Medium, Hard) a hodnocením jedna až tři hvězdy. Rozhraní je v rumunštině; zobrazený název je „The Incredible Cosmos · 108 Puzzle-uri Cosmice“.

## Jak hra funguje

Kometu nikdy neřídíte. Vylétne ve směru šipky a zbytek obstará gravitace — vaším úkolem je uspořádat malý kousek kosmu tak, aby jeho přitažlivost zakřivila dráhu na cíl. Stiskněte **▶ PLAY**, sledujte, vraťte krok, přeuspořádejte, zkuste to znovu. Čím méně objektů potřebujete, tím více hvězd získáte.

| Objekt | Co dělá v simulaci |
|---|---|
| 🪐 Planeta | Střední gravitace (hmotnost 80, dosah ≈ 75 px). |
| 🌙 Měsíc | Slabá gravitace (hmotnost 20, dosah ≈ 45 px): pro jemné úpravy. |
| ⭐ Hvězda | Silná gravitace (hmotnost 400, dosah ≈ 130 px). |
| 🕳️ Černá díra | Nejsilnější gravitace (hmotnost 1200, dosah ≈ 170 px) — a pohltí kometu, pokud se příliš přiblíží. |
| 🌀 Vír | Střední gravitace (hmotnost 150), která navíc v dosahu ≈ 85 px postrkuje kometu do strany, do víru. |
| ⚡ Posilovač | Žádná gravitace; zrychlí kometu, když jím prolétá. |
| 💥 Bomba | Jednorázová: při kontaktu exploduje a odhodí kometu od sebe. |
| 🛡️ Štít | Odráží kometu jako zrcadlo. |
| 🌀 Červí díra A / B | Dvojice: kometa, která vletí do jedné, vyletí z druhé a zachová si směr. |

Pokus selže, pokud černá díra pohltí kometu nebo kometa opustí hrací plochu. Ne každá hádanka nabízí všechny objekty. *Hodnoty pocházejí z kódu hry (verze 2.0.1); jsou to ladicí konstanty, nikoli skutečné astrofyzikální jednotky.* Upřímná poznámka: 108 hádanek jsou variace na tutéž mechaniku. Repozitář obsahuje snímek obrazovky pro každý jazyk rozhraní (`screenshot.<lang>.png`).

## Funkce

- 108 hádanek seskupených do 12 kategorií (Literary, Philosophical, Critical, Readers, Future AI, NHI, Multi-D, Extra-U, Stellar, Hyper-C, Meta-C, Interior), s filtrováním podle kategorií („All“) a polem **Search puzzle**: prohledává názvy, podtituly, cíle, kategorie, obtížnost a dostupné objekty (např. „wormhole“, „teleports“, „easy“), ignoruje diakritiku a vyžaduje shodu všech slov; zobrazuje počet výsledků.
- Objekty k umístění: Planeta, Měsíc, Hvězda, Černá díra, Posilovač, Bomba, Štít, Vír, Červí díra A a Červí díra B (viz „Jak hra funguje“).
- Cíl, který se liší podle hádanky, například „Naveďte kometu k cíli“, „Teleportujte kometu červí dírou“ nebo „Co nejméně objektů“.
- Simulace s tlačítky **▶ PLAY**, rychlostmi 0,5×/1×/2×/4×, **↩** (zpět) a **↻** (reset); dráha komety se zobrazuje jako tečkovaná čára.
- Hodnocení hvězdami: méně použitých objektů znamená více hvězd; nejlepší výsledek každé hádanky se ukládá.
- Tlačítko **3D Universe** u každé hádanky otevře procedurální 3D pohled (Three.js), který se otáčí myší nebo prstem, s přibližováním kolečkem myši.
- **Klávesnice:** `Tab` na herní obrazovce, šipky (Shift = velký krok) posouvají kurzor, `Enter`/`Space` umístí vybraný objekt, `1`–`8` volí objekt, `P` = Play, `U` = zpět, `R` = reset; výsledky a akce jsou oznamovány čtečkám obrazovky (oblast `aria-live`).
- Galerie: „▶ Continue: next unsolved“ a „Clear progress“ (s potvrzením); hvězdy se ukládají hned po vyřešení hádanky.
- Odkaz „📖 The Book“ na alexio.tf a odkazy na podporu (Buy Me a Coffee).

## Uživatelská příručka

1. V seznamu hádanek zvolte kategorii nebo napište do „Search puzzle“, poté klikněte na kartu.
2. Kometa vylétne ve směru šipky. Vyberte objekt na liště nástrojů dole.
3. Klikněte na místo na obrazovce, kam jej chcete umístit; už umístěný objekt můžete přetažením přesunout.
4. Stiskněte **▶ PLAY**. Gravitace odkloní kometu; pokud dosáhne cíle (🎯), vyhráli jste. Pokud minete, stiskněte **↻ Retry** nebo **↻** (reset).
5. Tlačítkem **↩** vrátíte poslední umístěný objekt a tlačítky rychlosti simulaci urychlíte.
6. Na konci hádanky ji zavřete a vyberte další; postup (hvězdy) se ukládá automaticky.
7. Pro 3D pohled stiskněte **3D Universe** na kartě; tažením otáčíte, kolečkem přibližujete, **✕ Close** ukončí zobrazení.

## Soukromí a síť

- **Místní úložiště (localStorage):** jediný klíč, `incrediblecosmos.progress`, s hvězdami získanými v každé hádance. Zařízení nikdy neopouští.
- **Síť:** React 18 a Three.js r128 jsou součástí souboru (žádné CDN). Aplikace nevytváří žádné požadavky na servery třetích stran a nemá žádnou analytiku. Odkazy na alexio.tf a Buy Me a Coffee se otevřou pouze po kliknutí. Politika CSP stránky povoluje skripty pouze podle hashe SHA-256 (žádné `'unsafe-inline'` pro skripty) a omezuje spojení na `connect-src 'self'` (zpřísněno při auditu kola 2 po ověření kódu: žádné požadavky navenek); externí odkazy jsou obyčejné kotvy.

## Spuštění lokálně / offline

Stáhněte `index.html` (cca 1,1 MB) a otevřete jej v prohlížeči; funguje bez internetu. 3D pohled vyžaduje WebGL.

## Licence

MIT — viz soubor LICENSE.

## Audit

Audit: 10. 10. 2026 — ověřeno v kódu: jediné výskyty `fetch`/`XMLHttpRequest` jsou v nepoužívaných zavaděčích Three.js r128; kód aplikace nevolá žádný externí zdroj. Opravy kontrastu a chyba ve stylování tlačítka „All“.

## Test shody README a kódu (2.1.0)

`tests/readme-valori.test.mjs` kontroluje, bez prohlížeče a ve všech 8 souborech README, že hmotnosti a dosahy v tabulce „Jak hra funguje“ (planeta 80/75, měsíc 20/45, hvězda 400/130, černá díra 1200/170, vír 150/85) odpovídají konstantám v `index.html`. Samotná hra se nemění.

**Beze změny a proč:** snímky obrazovky (`screenshot.<lang>.png`) nebyly znovu vygenerovány: v této relaci není k dispozici stabilní prohlížeč s WebGL; stávající zůstávají.

## Historie / Changelog

### 2.1.0 — 27. 10. 2026
- Test shody README a kódu pro tabulku herní mechaniky.


### 1.2.7 — 23. 10. 2026

- Oprava: poškozený záznam uloženého postupu (`null`, záporný nebo obrovský počet hvězd v `incrediblecosmos.progress`) při spuštění shodil celou obrazovku; postup se nyní ověřuje (0–3 hvězdy na hádanku). `app.json` nyní uvádí klíč `incrediblecosmos.progress`. Nový regresní test.

### 1.2.6 — 23. 10. 2026

- Úložiště: klíče nyní nesou prefix aplikace (`incrediblecosmos.progress`, `incrediblecosmos.lang`, `incrediblecosmos.tut`); stávající data se při spuštění automaticky migrují ze starých klíčů (`cosmos108`, `cosmos108:lang`, `cosmos108:tut`) a starší zálohy `.fff.json` lze stále importovat (fff-kit 1.2.0).
- Dialogy: nativní okna `alert`/`confirm`/`prompt` byla nahrazena přístupnými, přeloženými dialogy `FFF.dialog` (klávesnice, zachycení fokusu, Escape) se stejným chováním (fff-kit 1.2.0).

### 1.2.4 — 22. 10. 2026

fff-kit 1.1.4: dotykové cíle a minimální velikost textu. Dotykové cíle/text opraveny v aplikaci.

### 1.2.3 — 22. 10. 2026

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.2.2 — 22. 10. 2026
- Blokující potvrzení prohlížeče při resetu postupu je nahrazeno přeloženým modálním dialogem (8 jazyků).
- Mobil: veškerý text rozhraní má alespoň 12 px (dříve 6–11 px) a filtrační čipy kategorií jsou větší dotykové cíle.

### 1.2.1 — 22. 10. 2026
- Podtituly hádanek (typy hvězd, kategorie, krátké popisky) jsou nyní přeloženy do všech 8 jazyků; dříve se všude zobrazovaly rumunsky.

### 1.1.0 — 14. 10. 2026
- Záložní kopie a označování dat (fff-kit).

### 1.0.0 — 12. 10. 2026
- Verze a datum poslední aktualizace se zobrazují v aplikaci (zápatí galerie).

### 11. října 2026 (kolo 7)
- Opraveno: „Search puzzle“ prohledávalo pouze názvy (např. „wormhole“ dávalo 0 výsledků); nyní prohledává také podtitul, cíl, kategorii, obtížnost a objekty, ignoruje diakritiku, oznamuje počet výsledků a při žádné shodě zobrazí zprávu. Hash CSP skriptu JSX byl přepočítán.

### 11. října 2026 (kolo 6)
- Přidáno: hraní z klávesnice (kurzor šipkami, klávesové zkratky), oznámení `aria-live`, „Continue“ a „Clear progress“ v galerii; postup se ukládá při výhře, nejen při odchodu z hádanky.
- Zabezpečení: CSP s `script-src` podle hashe (5 skriptů) místo `'unsafe-inline'`.
- Beze změny: 108 hádanek zůstává variacemi téže mechaniky (obsahové rozhodnutí autora).

### 11. října 2026
- Opraveno: 3D pozadí již neukazuje zrnitá čtverce; částice (hvězdy, mlhoviny) nyní používají měkký kruhový sprite generovaný lokálně.
- Opraveno: panel „How to play“ se zobrazí automaticky pouze při prvním otevření (klíč localStorage `cosmos108:tut`), zavře se sám po 8 sekundách nebo klávesou Escape a zůstává dostupný z tlačítka „?“.
- Opraveno: struktura s orientačními body (`<main>`, `<aside>` pro podporu); 0 porušení axe-core při 1280 a 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Shrnutí

The Incredible Cosmos je jednosouborová gravitační hra-hádanka se 108 hádankami ve 12 tematických kategoriích: umísťujte planety, hvězdy, černé díry, posilovače, víry a červí díry tak, aby gravitace navedla kometu k cíli, a získejte až tři hvězdy. Každá hádanka nabízí také pohled na procedurální 3D vesmír. React a Three.js jsou součástí balíčku; postup se uchovává v localStorage (klíč cosmos108) a nekontaktují se žádní hostitelé třetích stran. Rozhraní v rumunštině. Licence MIT.
