# The Incredible Cosmos

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · **Magyar** · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzió:** 2.2.6 · **Utolsó frissítés:** 2026-11-30

**Állapot:** stabil · **Offline:** teljes

A felület nyelvei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

108 kozmikus gravitációs fejtörő egyetlen HTML-fájlban, minden fejtörőhöz procedurális 3D univerzummal.

**Online alkalmazás:** https://chiuta.github.io/IncredibleCosmos/

![Képernyőkép](screenshot.hu.png)

## Mi ez

Gravitáción alapuló fejtörőjáték: bolygókat, csillagokat és más objektumokat helyezel el úgy, hogy a gravitációjuk egy üstököst vezessen a célhoz. Az alkalmazás 108 fejtörőt tartalmaz 12 tematikus kategóriában, három nehézségi szinttel (Könnyű, Közepes, Nehéz) és egytől háromig terjedő csillagos értékeléssel. A felület román nyelvű; a megjelenített cím „The Incredible Cosmos · 108 Puzzle-uri Cosmice”.

## Hogyan működik a játék

Nem te irányítod az üstököst. A nyíl irányában indul, a gravitáció elvégzi a többit: a te dolgod a kozmosz egy kis szegletét úgy elrendezni, hogy vonzása a célba hajlítsa a pályát. Nyomd meg a **▶ PLAY** gombot, nézd, vond vissza, rendezd át, próbáld újra. Minél kevesebb objektumot használsz, annál több csillagot kapsz.

| Objektum | Mit tesz a szimulációban |
|---|---|
| 🪐 Bolygó | Közepes gravitáció (tömeg 80, hatótávolság ≈ 75 px). |
| 🌙 Hold | Gyenge gravitáció (tömeg 20, hatótávolság ≈ 45 px): finomhangoláshoz. |
| ⭐ Csillag | Erős gravitáció (tömeg 400, hatótávolság ≈ 130 px). |
| 🕳️ Fekete lyuk | A legerősebb gravitáció (tömeg 1200, hatótávolság ≈ 170 px) — és elnyeli az üstököst, ha túl közel kerül. |
| 🌀 Örvény | Közepes gravitáció (tömeg 150), amely ráadásul oldalirányba, forgásban tolja az üstököst ≈ 85 px-en belül. |
| ⚡ Booster | Nincs gravitációja; gyorsítja az üstököst, amíg áthalad rajta. |
| 💥 Bomba | Egyszer használatos: érintésre felrobban, és az ellenkező irányba löki az üstököst. |
| 🛡️ Pajzs | Tükörként visszaveri az üstököst. |
| 🌀 Wormhole A / B | Egy pár: az egyikbe belépő üstökös a másikból lép ki, megtartva az irányát. |

A kísérlet kudarcba fullad, ha egy fekete lyuk elnyeli az üstököst, vagy az elhagyja a játékteret. Nem minden fejtörő kínál minden objektumot. *Az értékek a játék kódjából származnak (2.0.1-es verzió): hangolási állandók, nem valódi asztrofizikai mértékegységek.* Őszinte megjegyzés: a 108 fejtörő ugyanannak a mechanikának a variációja. A tároló felületi nyelvenként egy képernyőképet tartalmaz (`screenshot.<nyelv>.png`).

## Funkciók

- 108 fejtörő, 12 kategóriába csoportosítva (Irodalmi, Filozófiai, Kritikai, Olvasók, Jövő MI-je, NHI, Multi-D, Extra-U, Csillagászati, Hiper-C, Meta-C, Belső), kategóriaszűréssel („Mind”) és egy **Fejtörő keresése** mezővel: a nevek, alcímek, célok, kategóriák, nehézség és az elérhető objektumok között keres (pl. „wormhole”, „teleportál”, „könnyű”), a diakritikus jelek figyelmen kívül hagyásával, és minden szónak egyeznie kell; megjeleníti a találatok számát.
- Elhelyezhető objektumok: Bolygó, Hold, Csillag, Fekete lyuk, Booster, Bomba, Pajzs, Örvény, Wormhole A és Wormhole B (lásd: „Hogyan működik a játék”).
- Fejtörőnként változó cél, például „Vezesd az üstököst a célhoz”, „Teleportáld az üstököst a wormholeon át” vagy „Minél kevesebb objektum”.
- Szimuláció **▶ PLAY** gombokkal, 0,5×/1×/2×/4× sebességgel, **↩** (visszavonás) és **↻** (visszaállítás); az üstökös pályája pontozott vonalként jelenik meg.
- Csillagos értékelés: minél kevesebb objektumot használsz, annál több csillagot kapsz; fejtörőnként a legjobb eredmény kerül mentésre.
- Minden fejtörő **3D univerzum** gombja procedurális 3D nézetet nyit meg (Three.js), amelyet egérrel vagy ujjal lehet forgatni, az egérgörgővel pedig nagyítani.
- **Billentyűzet:** `Tab` a játékképernyőn, a nyilak (Shift = nagy lépés) mozgatnak egy kurzort, az `Enter`/`Szóköz` elhelyezi a kijelölt objektumot, az `1`–`8` kiválasztja az objektumot, `P` = Play, `U` = visszavonás, `R` = visszaállítás; az eredményeket és a műveleteket felolvassák a képernyőolvasók számára (`aria-live` régió).
- Galéria: „▶ Folytatás: a következő megoldatlan” és „Haladás törlése” (megerősítéssel); a csillagok azonnal mentésre kerülnek, amint megoldod a fejtörőt.
- „📖 A könyv” hivatkozás az alexio.tf oldalra és támogatási hivatkozások (Buy Me a Coffee).

## Használati útmutató

1. A fejtörők listájából válassz kategóriát, vagy írj a „Fejtörő keresése” mezőbe, majd kattints egy kártyára.
2. Az üstökös a nyíl irányába indul. Válassz ki egy objektumot az alsó eszköztárból.
3. Kattints a képernyőn arra a helyre, ahová el szeretnéd helyezni; egy már elhelyezett objektumot áthúzással mozgathatsz.
4. Nyomd meg a **▶ PLAY** gombot. A gravitáció eltéríti az üstököst; ha eléri a célt (🎯), nyertél. Ha elvéted, nyomd meg a **↻ Újra** vagy a **↻** (visszaállítás) gombot.
5. A **↩** gombbal visszavonhatod az utoljára elhelyezett objektumot, a sebességgombokkal pedig gyorsíthatod a szimulációt.
6. A fejtörő végén zárd be, és válassz egy másikat; a haladás (a csillagok) automatikusan mentésre kerül.
7. A 3D nézethez nyomd meg a kártyán a **3D univerzum** gombot; húzással forgathatod, görgetéssel nagyíthatod, a **✕ Bezárás** gombbal kiléphetsz.

## Adatvédelem és hálózat

- **Helyi tárolás (localStorage):** egyetlen kulcs, a `incrediblecosmos.progress`, az egyes fejtörőknél szerzett csillagokkal. Nem hagyja el az eszközt.
- **Hálózat:** a React 18 és a Three.js r128 a fájlba van építve (CDN nélkül). Az alkalmazás nem küld kéréseket harmadik fél szervereinek, és nincs analitikája. Az alexio.tf és a Buy Me a Coffee hivatkozásai csak kattintásra nyílnak meg. Az oldal CSP-szabályzata a szkripteket csak SHA-256 ellenőrzőösszeg alapján engedélyezi (szkriptekhez nincs `'unsafe-inline'`), és a kapcsolatokat a `connect-src 'self'` irányelvre korlátozza (a 2. forduló auditján szigorítva, a kód ellenőrzése után: nincs kérés kifelé); a külső hivatkozások egyszerű horgonyok.

## Helyi futtatás / offline

Töltsd le az `index.html` fájlt (kb. 1,1 MB), és nyisd meg böngészőben; internet nélkül is működik. A 3D nézethez WebGL szükséges.

## Licenc

Apache-2.0 — lásd a LICENSE fájlt.

## Audit

Audit: 2026-10-10 — a kódban ellenőrizve: a `fetch`/`XMLHttpRequest` egyetlen előfordulása a Three.js r128 nem használt betöltőiben (loader) található; az alkalmazás kódja nem hív meg semmilyen külső erőforrást. Kontrasztjavítások és egy stílushiba a „Mind” gombnál.

## README-to-code consistency test (2.1.0)

_(English only; not yet translated into this language. Machine translation intentionally not added to avoid errors in technical statements.)_

`tests/readme-valori.test.mjs` checks, without a browser and in all 8 READMEs, that the masses and ranges in the "How the game works" table (planet 80/75, moon 20/45, star 400/130, black hole 1200/170, vortex 150/85) match the constants in `index.html`. The game itself is unchanged.

**Unchanged and why:** the screenshots (`screenshot.<lang>.png`) were not regenerated: there is no stable WebGL browser in this session; the existing ones stay.

## Előzmények / Változásnapló

### 2.1.0 — 2026-10-27
- README-to-code consistency test for the game mechanics table.


### 1.2.7 — 2026-10-23

- Javítás: egy sérült haladásbejegyzés (`null`, negatív vagy óriási csillagszám az `incrediblecosmos.progress` kulcsban) indításkor összeomlasztotta az egész képernyőt; a haladás most ellenőrzött (rejtvényenként 0–3 csillag). Az `app.json` mostantól felsorolja az `incrediblecosmos.progress` kulcsot. Új regressziós teszt.

### 1.2.6 — 2026-10-23

- Tárolás: a kulcsok mostantól az alkalmazás előtagját viselik (`incrediblecosmos.progress`, `incrediblecosmos.lang`, `incrediblecosmos.tut`); a meglévő adatok indításkor automatikusan átkerülnek a régi kulcsokból (`cosmos108`, `cosmos108:lang`, `cosmos108:tut`), a régebbi `.fff.json` mentések pedig továbbra is importálhatók (fff-kit 1.2.0).
- Párbeszédablakok: a natív `alert`/`confirm`/`prompt` ablakokat akadálymentes, lefordított `FFF.dialog` ablakok váltották fel (billentyűzet, fókuszcsapda, Esc), változatlan viselkedéssel (fff-kit 1.2.0).

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: érintési célok és minimális szövegméret. Érintési célok/szöveg javítva az alkalmazásban.

### 1.2.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 600 000 iterációval, clickjacking elleni védelem.

### 1.2.2 — 2026-10-22
- A haladás visszaállításakor megjelenő blokkoló böngészőmegerősítést lefordított modális ablak váltja fel (8 nyelv).
- Mobil: a felület összes szövege legalább 12 px (korábban 6–11 px), a kategóriaszűrő gombok érintési felülete pedig nagyobb.

### 1.2.1 — 2026-10-22
- A rejtvények alcímei (csillagtípusok, kategóriák, rövid leírások) mind a 8 nyelvre le vannak fordítva; korábban mindenhol románul jelentek meg.

### 1.1.0 — 2026-10-14
- Biztonsági másolat és adatcímkézés (fff-kit).

### 1.0.0 — 2026-10-12
- A verzió és az utolsó frissítés dátuma megjelenik az alkalmazásban (a galéria láblécében).

### 2026. október 11. (7. forduló)
- Javítva: a „Fejtörő keresése” csak a nevekben keresett (pl. a „wormhole” 0 találatot adott); mostantól az alcímben, a célban, a kategóriában, a nehézségben és az objektumokban is keres, a diakritikus jelek figyelmen kívül hagyásával, a találatok számának felolvasásával és üzenettel, ha nincs találat. A JSX-szkript CSP-ellenőrzőösszege újraszámolva.

### 2026. október 11. (6. forduló)
- Hozzáadva: billentyűzetes játék (kurzor nyilakkal, gyorsbillentyűk), `aria-live` közlemények, „Folytatás” és „Haladás törlése” a galériában; a haladás nyeréskor mentésre kerül, nem csak a fejtörő elhagyásakor.
- Biztonság: CSP ellenőrzőösszeg alapú `script-src`-vel (5 szkript) az `'unsafe-inline'` helyett.
- Változatlan: a 108 fejtörő ugyanazon mechanikák variációja marad (a szerző tartalmi döntése).

### 2026. október 11.
- Javítva: a 3D háttér már nem mutat szemcsés négyzeteket; a részecskék (csillagok, ködök) mostantól helyben generált lágy, kör alakú sprite-ot használnak.
- Javítva: a „Hogyan kell játszani” panel csak az első megnyitáskor jelenik meg automatikusan (localStorage-kulcs: `cosmos108:tut`), 8 másodperc után vagy az Escape-pel magától bezáródik, és a „?” gombról továbbra is elérhető.
- Javítva: szerkezet tájékozódási pontokkal (`<main>`, `<aside>` a támogatáshoz); 0 axe-core szabálysértés 1280 és 360 px szélességnél.

## Szerző

Alexio — Alexandru-Ionuț Chiuță. Kapcsolat: alexio@trom.tf

## Összefoglaló

A The Incredible Cosmos egyfájlos gravitációs fejtörőjáték 108 fejtörővel 12 tematikus kategóriában: helyezz el bolygókat, csillagokat, fekete lyukakat, boostereket, örvényeket és wormholeokat úgy, hogy a gravitáció egy üstököst a céljához vezessen, akár három csillagot is szerezve. Minden fejtörő procedurális 3D univerzumnézetet is kínál. A React és a Three.js be van építve; a haladás a localStorage-ban marad (cosmos108 kulcs), és nem veszi fel a kapcsolatot harmadik fél hosztjával. Román nyelvű felület. Apache-2.0 licenc.
