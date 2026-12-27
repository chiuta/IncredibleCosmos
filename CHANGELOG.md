# CHANGELOG

Format: SemVer (MAJOR.MINOR.PATCH). Intrările mai vechi sunt copiate din README (secțiunea „History / Changelog”), neschimbate.

## 2.3.2 — 2026-12-27

- Butoanele de final primesc clicuri; niciun nivel nu se mai câștigă fără obiecte
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.3.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.3.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.2.6 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.2.5 — 2026-11-20

- Cardurile de puzzle: butonul 3D «🌌» ieșea din card cu 15–25 px la lățimea de 320 px (în engleză și franceză, unde eticheta categoriei este mai lungă); eticheta se taie acum cu elipsă (textul complet rămâne în indiciul de la trecerea cursorului), spațierea literelor este mai mică pe ecrane înguste, iar butonul nu se mai micșorează (constatat cu bateria adversarială, 20 noiembrie 2026)

## 2.2.4 — 2026-11-20

- Bara fixă de jos (linkul de credit) are acum `z-index: 10`: elemente din pagină cu strat propriu (carduri cu `opacity`/`position`) se desenau peste ea la derulare (constatat cu sonda de acoperire a bateriei adversariale, 20 noiembrie 2026)
- Butonul «Buy Me a Coffee» este ridicat deasupra barei fixe (clasa `tf-lift`): la sfârșitul paginii bara îl acoperea pe o înălțime de 17 px, atât la 320×640, cât și la 1280×800

## 2.2.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.2.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.2.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 2.2.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 2.1.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.1.3 — 2026-11-08

Mesajul de eșec numește cauza: gaură neagră sau ieșire din zona de joc (chei noi `a_lose_hole`, `a_lose_out` în 8 limbi).

## 2.1.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.1.0 — 2026-10-27 (anterior: 2.0.1)

- Test nou `tests/readme-valori.test.mjs`: masele și razele din tabelul „Cum funcționează jocul” (8 limbi) coincid cu `TYPES` și cu raza vortexului din `index.html` (9 verificări).
- Jocul nu s-a modificat. Capturile de ecran nu au fost regenerate (fără browser WebGL stabil în sesiune).
- `tests/editor-niveluri.test.mjs` rulat acum până la capăt: 72 ok, 0 eșuate (în 2.0.1 expirase în sandbox); `progress-corruption` 9 ok.

---

## 2.0.1 — 2026-10-27 (anterior: 2.0.0)

Recenzie (doar texte, fără modificări de logică):
- README (8 limbi): secțiune nouă „Cum funcționează jocul” cu tabelul obiectelor (valorile sunt citite din codul jocului) și nota sinceră că cele 108 puzzle-uri sunt variații pe aceeași mecanică; lista „Obiecte de plasat” completată cu **Lună** și **Scut**, care existau în cod dar lipseau din listă; dimensiunea fișierului corectată (≈ 1,1 MB).
- Descrierea scurtă a aplicației (meta description / fișa din `app.json`) rescrisă mai atractiv.
- Adăugat „Stare: stabil” și „Offline: complet” în README.
- Salvarea progresului (`incrediblecosmos.progress`, cu `try/catch`) și editorul de niveluri existau deja din 1.2.7 / 2.0.0; nu s-a modificat nimic acolo.

---

## Istoric anterior (din README.md)

#### 1.2.7 — 2026-10-23

- Fix: a damaged saved-progress entry (`null`, negative or huge star count in `incrediblecosmos.progress`) crashed the whole screen on start; progress is now validated (0–3 stars per puzzle). `app.json` now lists the `incrediblecosmos.progress` key. New regression test.

#### 1.2.6 — 2026-10-23

- Storage: keys now carry the app prefix (`incrediblecosmos.progress`, `incrediblecosmos.lang`, `incrediblecosmos.tut`); existing data is migrated automatically at startup from the old key(s) (`cosmos108`, `cosmos108:lang`, `cosmos108:tut`), and older `.fff.json` backups still import (fff-kit 1.2.0).
- Dialogs: the native `alert`/`confirm`/`prompt` boxes were replaced with accessible, translated `FFF.dialog` dialogs (keyboard, focus trap, Escape) with the same behavior (fff-kit 1.2.0).

#### 1.2.4 — 2026-10-22

fff-kit 1.1.4: touch targets and minimum text size. Touch targets/text fixed in the app.

#### 1.2.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 with 600,000 iterations, anti-clickjacking protection.

#### 1.2.2 — 2026-10-22
- The blocking browser confirmation when resetting progress is replaced by a translated modal dialog (8 languages).
- Mobile: all UI text is at least 12 px (it was 6–11 px) and the category filter chips are larger touch targets.

#### 1.2.1 — 2026-10-22
- Puzzle subtitles (star types, categories, short descriptors) are now translated into all 8 languages; they were shown in Romanian everywhere.

#### 1.1.0 — 2026-10-14
- Backup copy and data labelling (fff-kit).

#### 1.0.0 — 2026-10-12
- The version and the date of the last update are shown in the app (gallery footer).

#### 11 October 2026 (round 7)
- Fixed: "Search puzzle" searched only names (e.g. "wormhole" gave 0 results); it now also searches subtitle, goal, category, difficulty and objects, ignoring diacritics, with the number of results announced and a message when there are none. The CSP hash of the JSX script was recalculated.

#### 11 October 2026 (round 6)
- Added: keyboard play (cursor with arrows, hotkeys), `aria-live` announcements, "Continue" and "Clear progress" in the gallery; progress is saved on winning, not only when leaving the puzzle.
- Security: CSP with `script-src` by hash (5 scripts) instead of `'unsafe-inline'`.
- Unchanged: the 108 puzzles remain variations on the same mechanics (the author's content decision).

#### 11 October 2026
- Fixed: the 3D background no longer shows grainy squares; particles (stars, nebulae) now use a soft circular sprite generated locally.
- Fixed: the "How to play" panel appears automatically only on first opening (localStorage key `cosmos108:tut`), closes by itself after 8 seconds or with Escape, and remains available from the "?" button.
- Fixed: structure with landmarks (`<main>`, `<aside>` for support); 0 axe-core violations at 1280 and 360 px.
