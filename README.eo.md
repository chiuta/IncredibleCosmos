# The Incredible Cosmos

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.5 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** tute senrete

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

108 kosmaj gravitaj enigmoj en unu sola HTML-dosiero, kun proceda 3D-universo por ĉiu enigmo.

**Retejo vivanta:** https://chiuta.github.io/IncredibleCosmos/

**Nova en 2.0.0:** *Nivelredaktilo* — la butono „✎ Level editor“ en la menuo: metu la celon, la kometon (tiru ĝin por doni al ĝi rapidon) kaj fiksajn korpojn, elektu la objektojn, kiujn ricevas la ludanto, kaj la **aŭtomata kontrolo** determinisme serĉas solvon per la sama fiziko kiel la ludo (la nivelo tiam ricevas la emblemon „Verified“). Nivelo estas kunhavigebla kiel **mallonga kodo**, **ligilo** aŭ **QR-kodo** kreita senrete; la ricevanto povas ludi ĝin kaj loke rekontroli la enigitan solvon. Propraj niveloj neniam ŝanĝas la gajnitajn stelojn; ili povas esti konservitaj en „My levels“ (nur en ĉi tiu aparato). La tempokontraŭa reĝimo kaj la fantomo ne estas parto de ĉi tiu versio.

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Enigma ludo bazita sur gravito: vi metas planedojn, stelojn kaj aliajn objektojn tiel, ke ilia gravito gvidu kometon al la celo. La aplikaĵo enhavas 108 enigmojn en 12 temaj kategorioj, kun tri malfacilecaj niveloj (Easy, Medium, Hard) kaj taksado de unu ĝis tri steloj. La interfaco estas rumana; la montrata titolo estas „The Incredible Cosmos · 108 Puzzle-uri Cosmice“.

## Kiel la ludo funkcias

Vi neniam stiras la kometon. Ĝi ekiras laŭ la sago kaj la gravito faras la reston — via tasko estas aranĝi malgrandan angulon de la kosmo tiel, ke ĝia tiro kurbigu la vojon al la celo. Premu **▶ PLAY**, observu, malfaru, rearanĝu, provu denove. Ju malpli da objektoj vi bezonas, des pli da steloj vi gajnas.

| Objekto | Kion ĝi faras en la simulado |
|---|---|
| 🪐 Planedo | Meza gravito (maso 80, atingo ≈ 75 px). |
| 🌙 Luno | Malforta gravito (maso 20, atingo ≈ 45 px): por fajnaj ĝustigoj. |
| ⭐ Stelo | Forta gravito (maso 400, atingo ≈ 130 px). |
| 🕳️ Nigra truo | La plej forta gravito (maso 1200, atingo ≈ 170 px) — kaj ĝi englutas la kometon, se ĝi tro proksimiĝas. |
| 🌀 Kirlo | Meza gravito (maso 150), kiu ankaŭ puŝas la kometon flanken, en turniĝo, ene de ≈ 85 px. |
| ⚡ Akcelilo | Neniu gravito; akcelas la kometon dum ĝi trapasas. |
| 💥 Bombo | Unufoja: eksplodas ĉe kontakto kaj forĵetas la kometon for de si. |
| 🛡️ Ŝildo | Reflektas la kometon kiel spegulo. |
| 🌀 Vermtruo A / B | Paro: la kometo, kiu eniras unu, eliras el la alia, konservante sian direkton. |

La provo malsukcesas, se nigra truo englutas la kometon aŭ se ĝi forlasas la luddomajnon. Ne ĉiu enigmo ofertas ĉiujn objektojn. *La valoroj venas de la ludkodo (versio 2.0.1); ili estas agordaj konstantoj, ne realaj astrofizikaj unuoj.* Sincera noto: la 108 enigmoj estas variaĵoj de la sama mekaniko. La deponejo enhavas ekrankopion por ĉiu interfaca lingvo (`screenshot.<lang>.png`).

## Funkcioj

- 108 enigmoj, grupigitaj en 12 kategoriojn (Literary, Philosophical, Critical, Readers, Future AI, NHI, Multi-D, Extra-U, Stellar, Hyper-C, Meta-C, Interior), kun filtrado laŭ kategorio („All“) kaj kampo **Search puzzle**: ĝi serĉas en nomoj, subtitoloj, celoj, kategorioj, malfacilo kaj disponeblaj objektoj (ekz. „wormhole“, „teleports“, „easy“), ignorante diakritojn kaj postulante, ke ĉiuj vortoj kongruu; ĝi montras la nombron de rezultoj.
- Metendaj objektoj: Planedo, Luno, Stelo, Nigra truo, Akcelilo, Bombo, Ŝildo, Kirlo, Vermtruo A kaj Vermtruo B (vidu „Kiel la ludo funkcias“).
- Celo, kiu varias laŭ enigmo, ekzemple „Gvidu la kometon al la celo“, „Teleportu la kometon tra la vermtruo“ aŭ „Kiel eble malplej da objektoj“.
- Simulado kun butonoj **▶ PLAY**, rapidoj 0,5×/1×/2×/4×, **↩** (malfari) kaj **↻** (restarigi); la trajektorio de la kometo aperas kiel punkta linio.
- Stela taksado: malpli da uzitaj objektoj signifas pli da steloj; la plej bona rezulto por ĉiu enigmo estas konservata.
- La butono **3D Universe** de ĉiu enigmo malfermas procedan 3D-vidon (Three.js), turnatan per muso aŭ fingro, kun zomo per la musrado.
- **Klavaro:** `Tab` sur la luda ekrano, sagoj (Shift = granda paŝo) movas kursoron, `Enter`/`Space` metas la elektitan objekton, `1`–`8` elektas la objekton, `P` = Play, `U` = malfari, `R` = restarigi; rezultoj kaj agoj estas anoncataj al ekranlegiloj (regiono `aria-live`).
- Galerio: „▶ Continue: next unsolved“ kaj „Clear progress“ (kun konfirmo); steloj estas konservataj tuj kiam vi solvas la enigmon.
- Ligilo „📖 The Book“ al alexio.tf kaj subtenaj ligiloj (Buy Me a Coffee).

## Uzgvido

1. El la listo de enigmoj elektu kategorion aŭ tajpu en „Search puzzle“, poste alklaku karton.
2. La kometo ekiras en la direkto de la sago. Elektu objekton el la ilobreto malsupre.
3. Alklaku sur la ekrano, kie vi volas meti ĝin; jam metitan objekton vi povas treni por movi ĝin.
4. Premu **▶ PLAY**. La gravito deviigas la kometon; se ĝi atingas la celon (🎯), vi venkis. Se vi maltrafas, premu **↻ Retry** aŭ **↻** (restarigi).
5. Uzu **↩** por malfari la laste metitan objekton kaj la rapidbutonojn por akceli la simuladon.
6. Ĉe la fino de la enigmo fermu ĝin kaj elektu alian; la progreso (steloj) estas konservata aŭtomate.
7. Por la 3D-vido premu **3D Universe** sur la karto; trenu por turni, uzu rulumon por zomi, **✕ Close** por eliri.

## Privateco kaj reto

- **Loka konservo (localStorage):** unu sola ŝlosilo, `incrediblecosmos.progress`, kun la steloj gajnitaj en ĉiu enigmo. Ĝi neniam forlasas la aparaton.
- **Reto:** React 18 kaj Three.js r128 estas inkluzivitaj en la dosiero (neniu CDN). La aplikaĵo faras neniujn petojn al triaj serviloj kaj ne havas analizilojn. La ligiloj al alexio.tf kaj Buy Me a Coffee malfermiĝas nur per alklako. La CSP-politiko de la paĝo permesas skriptojn nur laŭ SHA-256-haŝo (neniu `'unsafe-inline'` por skriptoj) kaj limigas konektojn al `connect-src 'self'` (streĉite en la revizio de la dua rondo, post kontrolo de la kodo: neniuj petoj eksteren); eksteraj ligiloj estas simplaj ankroj.

## Ruli loke / senrete

Elŝutu `index.html` (ĉ. 1,1 MB) kaj malfermu ĝin en retumilo; ĝi funkcias sen interreto. La 3D-vido bezonas WebGL.

## Licenco

MIT — vidu la dosieron LICENSE.

## Revizio

Revizio: 2026-10-10 — kontrolite en la kodo: la solaj aperoj de `fetch`/`XMLHttpRequest` estas en la neuzataj ŝargiloj de Three.js r128; la kodo de la aplikaĵo vokas neniun eksteran rimedon. Kontrastaj korektoj kaj stila eraro ĉe la butono „All“.

## Konsekvenca testo README-kodo (2.1.0)

`tests/readme-valori.test.mjs` kontrolas, sen retumilo kaj en ĉiuj 8 README-oj, ke la masoj kaj atingoj en la tabelo „Kiel la ludo funkcias“ (planedo 80/75, luno 20/45, stelo 400/130, nigra truo 1200/170, kirlo 150/85) kongruas kun la konstantoj en `index.html`. La ludo mem ne ŝanĝiĝas.

**Neŝanĝite kaj kial:** la ekrankopioj (`screenshot.<lang>.png`) ne estis regeneritaj: en ĉi tiu seanco ne ekzistas stabila retumilo kun WebGL; la ekzistantaj restas.

## Historio / Changelog

### 2.1.0 — 2026-10-27
- Konsekvenca testo README-kodo por la tabelo de ludmekaniko.


### 1.2.7 — 2026-10-23

- Korekto: difektita enskribo de konservita progreso (`null`, negativa aŭ grandega nombro de steloj en `incrediblecosmos.progress`) kraŝigis la tutan ekranon ĉe starto; la progreso nun estas validigata (0–3 steloj por enigmo). `app.json` nun listigas la ŝlosilon `incrediblecosmos.progress`. Nova regresa testo.

### 1.2.6 — 2026-10-23

- Konservo: la ŝlosiloj nun portas la prefikson de la aplikaĵo (`incrediblecosmos.progress`, `incrediblecosmos.lang`, `incrediblecosmos.tut`); ekzistantaj datumoj estas aŭtomate migrataj ĉe starto el la malnovaj ŝlosiloj (`cosmos108`, `cosmos108:lang`, `cosmos108:tut`), kaj pli malnovaj sekurkopioj `.fff.json` ankoraŭ importiĝas (fff-kit 1.2.0).
- Dialogoj: la denaskaj fenestroj `alert`/`confirm`/`prompt` estis anstataŭigitaj per alireblaj, tradukitaj dialogoj `FFF.dialog` (klavaro, fokusa kaptilo, Escape) kun la sama konduto (fff-kit 1.2.0).

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco. Tuŝceloj/teksto korektitaj en la aplikaĵo.

### 1.2.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 1.2.2 — 2026-10-22
- La blokanta konfirmo de la retumilo ĉe restarigo de progreso estas anstataŭigita per tradukita modala dialogo (8 lingvoj).
- Poŝtelefone: la tuta interfaca teksto estas almenaŭ 12 px (antaŭe 6–11 px) kaj la kategoriaj filtrilaj ĉipoj estas pli grandaj tuŝceloj.

### 1.2.1 — 2026-10-22
- La subtitoloj de la enigmoj (specoj de steloj, kategorioj, mallongaj priskriboj) nun estas tradukitaj en ĉiujn 8 lingvojn; antaŭe ili aperis ĉie en la rumana.

### 1.1.0 — 2026-10-14
- Sekurkopio kaj etikedado de datumoj (fff-kit).

### 1.0.0 — 2026-10-12
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (subo de la galerio).

### 11 oktobro 2026 (rondo 7)
- Riparite: „Search puzzle“ serĉis nur en nomoj (ekz. „wormhole“ donis 0 rezultojn); nun ĝi serĉas ankaŭ en subtitolo, celo, kategorio, malfacilo kaj objektoj, ignorante diakritojn, kun anonco de la nombro de rezultoj kaj mesaĝo kiam estas neniu. La CSP-haŝo de la JSX-skripto estis rekalkulita.

### 11 oktobro 2026 (rondo 6)
- Aldonite: luda per klavaro (kursoro per sagoj, ŝparklavoj), anoncoj `aria-live`, „Continue“ kaj „Clear progress“ en la galerio; la progreso estas konservata ĉe venko, ne nur ĉe forlaso de la enigmo.
- Sekureco: CSP kun `script-src` laŭ haŝo (5 skriptoj) anstataŭ `'unsafe-inline'`.
- Neŝanĝite: la 108 enigmoj restas variaĵoj de la sama mekaniko (enhava decido de la aŭtoro).

### 11 oktobro 2026
- Riparite: la 3D-fono ne plu montras grajnajn kvadratojn; partikloj (steloj, nebulozoj) nun uzas molan rondan sprajton generitan loke.
- Riparite: la panelo „How to play“ aperas aŭtomate nur ĉe la unua malfermo (ŝlosilo localStorage `cosmos108:tut`), fermiĝas mem post 8 sekundoj aŭ per Escape, kaj restas disponebla per la butono „?“.
- Riparite: strukturo kun orientiloj (`<main>`, `<aside>` por subteno); 0 malobservoj de axe-core ĉe 1280 kaj 360 px.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Resumo

The Incredible Cosmos estas unudosiera gravita enigma ludo kun 108 enigmoj en 12 temaj kategorioj: metu planedojn, stelojn, nigrajn truojn, akcelilojn, kirlojn kaj vermtruojn tiel, ke la gravito stiru kometon al ĝia celo, gajnante ĝis tri stelojn. Ĉiu enigmo ankaŭ ofertas procedan 3D-universan vidon. React kaj Three.js estas inkluzivitaj; la progreso estas konservata en localStorage (ŝlosilo cosmos108) kaj neniuj triaj gastigantoj estas kontaktataj. Interfaco en la rumana. Licenco MIT.
