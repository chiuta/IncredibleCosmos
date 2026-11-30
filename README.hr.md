# The Incredible Cosmos

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.5 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno izvan mreže

Jezici sučelja: **rumunjski, engleski, francuski, talijanski, španjolski, portugalski (PT), njemački, mađarski**

108 kozmičkih gravitacijskih zagonetki u jednoj HTML datoteci, s proceduralnim 3D svemirom za svaku zagonetku.

**Aplikacija na mreži:** https://chiuta.github.io/IncredibleCosmos/

**Novo u 2.0.0:** *Uređivač razina* — gumb „✎ Level editor” u izborniku: postavite cilj, komet (povucite ga da mu zadate brzinu) i nepomična tijela, odaberite objekte koje igrač dobiva, a **automatska provjera** deterministički traži rješenje s istom fizikom kao igra (razina tada dobiva oznaku „Provjereno”). Razinu podijelite kao **kratki kod**, **poveznicu** ili QR kod generiran izvan mreže; primatelj je može odigrati i lokalno ponovno provjeriti ugrađeno rješenje. Prilagođene razine nikada ne mijenjaju zarađene zvjezdice; mogu se spremiti u „Moje razine” (samo na ovom uređaju). Način rada na vrijeme i duh nisu dio ove verzije.

![Screenshot](screenshot.en.png)

## Što je to

Zagonetka temeljena na gravitaciji: postavljate planete, zvijezde i druge objekte tako da njihova gravitacija usmjeri komet prema cilju. Aplikacija sadrži 108 zagonetki u 12 tematskih kategorija, s tri razine težine (lako, srednje, teško) i ocjenom od jedne do tri zvjezdice. Sučelje je na rumunjskom; prikazani naslov je „The Incredible Cosmos · 108 Puzzle-uri Cosmice”.

## Kako igra funkcionira

Komet nikada ne usmjeravate. Polazi duž strelice, a ostalo radi gravitacija — vaš je zadatak rasporediti mali kutak svemira tako da njegovo privlačenje skrene putanju na cilj. Pritisnite **▶ PLAY**, promatrajte, poništite, preslažite, pokušajte ponovno. Što vam treba manje objekata, to zarađujete više zvjezdica.

| Objekt | Što radi u simulaciji |
|---|---|
| 🪐 Planet | Srednja gravitacija (masa 80, domet ≈ 75 px). |
| 🌙 Mjesec | Slaba gravitacija (masa 20, domet ≈ 45 px): za fina podešavanja. |
| ⭐ Zvijezda | Jaka gravitacija (masa 400, domet ≈ 130 px). |
| 🕳️ Crna rupa | Najjača gravitacija (masa 1200, domet ≈ 170 px) — i proguta komet ako mu se previše približi. |
| 🌀 Vrtlog | Srednja gravitacija (masa 150) koja komet povrh toga gura u stranu, u vrtnji, u krugu od ≈ 85 px. |
| ⚡ Pojačivač | Bez gravitacije; ubrzava komet dok prolazi kroz njega. |
| 💥 Bomba | Jednokratna: eksplodira pri dodiru i odbacuje komet od sebe. |
| 🛡️ Štit | Odbija komet poput zrcala. |
| 🌀 Crvotočina A / B | Par: komet koji uđe u jednu izlazi iz druge, zadržavajući smjer. |

Pokušaj ne uspijeva ako crna rupa proguta komet ili on napusti igraće područje. Ne nudi svaka zagonetka sve objekte. *Vrijednosti potječu iz koda igre (verzija 2.0.1); to su konstante za podešavanje, a ne stvarne astrofizičke jedinice.* Iskrena napomena: 108 zagonetki varijacije su iste mehanike. Repozitorij sadrži po jednu snimku zaslona za svaki jezik sučelja (`screenshot.<lang>.png`).

## Značajke

- 108 zagonetki, grupiranih u 12 kategorija (Literary, Philosophical, Critical, Readers, Future AI, NHI, Multi-D, Extra-U, Stellar, Hyper-C, Meta-C, Interior), s filtriranjem po kategorijama („All”) i poljem **Search puzzle**: pretražuje nazive, podnaslove, ciljeve, kategorije, težinu i dostupne objekte (npr. „wormhole”, „teleports”, „easy”), zanemaruje dijakritike i zahtijeva da se podudaraju sve riječi; prikazuje broj rezultata.
- Objekti za postavljanje: planet, mjesec, zvijezda, crna rupa, pojačivač, bomba, štit, vrtlog, crvotočina A i crvotočina B (vidi „Kako igra funkcionira”).
- Cilj koji se razlikuje od zagonetke do zagonetke, na primjer „Guide the comet to the target”, „Teleport the comet through the wormhole” ili „As few objects as possible”.
- Simulacija s gumbima **▶ PLAY**, brzinama 0.5×/1×/2×/4×, **↩** (poništi) i **↻** (resetiraj); putanja komete prikazuje se kao točkasta linija.
- Ocjenjivanje zvjezdicama: manje upotrijebljenih objekata znači više zvjezdica; najbolji rezultat za svaku zagonetku se sprema.
- Gumb **3D Universe** svake zagonetke otvara proceduralni 3D prikaz (Three.js), koji se rotira mišem ili prstom, uz zumiranje kotačićem miša.
- **Tipkovnica:** `Tab` na zaslonu igre, strelice (Shift = veliki korak) pomiču kursor, `Enter`/`Space` postavlja odabrani objekt, `1`–`8` biraju objekt, `P` = Play, `U` = poništi, `R` = resetiraj; rezultati i radnje najavljuju se čitačima zaslona (područje `aria-live`).
- Galerija: „▶ Continue: next unsolved” i „Clear progress” (uz potvrdu); zvjezdice se spremaju čim riješite zagonetku.
- Poveznica „📖 The Book” na alexio.tf i poveznice za potporu (Buy Me a Coffee).

## Korisnički priručnik

1. S popisa zagonetki odaberite kategoriju ili upišite u „Search puzzle”, zatim kliknite karticu.
2. Komet polazi u smjeru strelice. Odaberite objekt na alatnoj traci pri dnu.
3. Kliknite na zaslon gdje ga želite postaviti; već postavljeni objekt možete povući da biste ga pomaknuli.
4. Pritisnite **▶ PLAY**. Gravitacija skreće komet; ako dosegne cilj (🎯), pobijedili ste. Ako promašite, pritisnite **↻ Retry** ili **↻** (resetiraj).
5. Koristite **↩** da poništite zadnji postavljeni objekt i gumbe za brzinu da ubrzate simulaciju.
6. Na kraju zagonetke zatvorite je i odaberite drugu; napredak (zvjezdice) sprema se automatski.
7. Za 3D prikaz pritisnite **3D Universe** na kartici; povlačite za rotaciju, koristite kotačić za zumiranje, **✕ Close** za izlaz.

## Privatnost i mreža

- **Lokalna pohrana (localStorage):** jedan ključ, `incrediblecosmos.progress`, sa zvjezdicama zarađenima u svakoj zagonetki. Nikada ne napušta uređaj.
- **Mreža:** React 18 i Three.js r128 uključeni su u datoteku (bez CDN-a). Aplikacija ne šalje zahtjeve poslužiteljima trećih strana i nema analitike. Poveznice na alexio.tf i Buy Me a Coffee otvaraju se samo klikom. CSP politika stranice dopušta skripte samo prema SHA-256 hashu (bez `'unsafe-inline'` za skripte) i ograničava veze na `connect-src 'self'` (pooštreno u reviziji drugog kruga, nakon provjere koda: nema zahtjeva prema van); vanjske poveznice obična su sidra.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` (oko 1,1 MB) i otvorite ga u pregledniku; radi bez interneta. 3D prikaz zahtijeva WebGL.

## Licencija

MIT — vidi datoteku LICENSE.

## Revizija

Revizija: 2026-10-10 — provjereno u kodu: jedina pojavljivanja `fetch`/`XMLHttpRequest` nalaze se u nekorištenim učitavačima Three.js r128; kod aplikacije ne poziva nijedan vanjski resurs. Ispravci kontrasta i greška u stiliziranju gumba „All”.

## Test usklađenosti README-a i koda (2.1.0)

`tests/readme-valori.test.mjs` provjerava, bez preglednika i u svih 8 README datoteka, da se mase i dometi iz tablice „Kako igra funkcionira” (planet 80/75, mjesec 20/45, zvijezda 400/130, crna rupa 1200/170, vrtlog 150/85) podudaraju s konstantama u `index.html`. Sama igra nije promijenjena.

**Nepromijenjeno i zašto:** snimke zaslona (`screenshot.<lang>.png`) nisu ponovno generirane: u ovoj sesiji nema stabilnog preglednika s WebGL-om; postojeće ostaju.

## Povijest / popis promjena

### 2.1.0 — 2026-10-27
- Test usklađenosti README-a i koda za tablicu mehanike igre.


### 1.2.7 — 2026-10-23

- Ispravak: oštećeni unos spremljenog napretka (`null`, negativan ili ogroman broj zvjezdica u `incrediblecosmos.progress`) rušio je cijeli zaslon pri pokretanju; napredak se sada provjerava (0–3 zvjezdice po zagonetki). `app.json` sada navodi ključ `incrediblecosmos.progress`. Novi regresijski test.

### 1.2.6 — 2026-10-23

- Pohrana: ključevi sada nose prefiks aplikacije (`incrediblecosmos.progress`, `incrediblecosmos.lang`, `incrediblecosmos.tut`); postojeći se podaci pri pokretanju automatski prenose sa starih ključeva (`cosmos108`, `cosmos108:lang`, `cosmos108:tut`), a starije sigurnosne kopije `.fff.json` i dalje se uvoze (fff-kit 1.2.0).
- Dijalozi: izvorni okviri `alert`/`confirm`/`prompt` zamijenjeni su pristupačnim, prevedenim dijalozima `FFF.dialog` (tipkovnica, hvatanje fokusa, Escape) s istim ponašanjem (fff-kit 1.2.0).

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dodirne površine i najmanja veličina teksta. Dodirne površine/tekst ispravljeni u aplikaciji.

### 1.2.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.2.2 — 2026-10-22
- Blokirajuća potvrda preglednika pri resetiranju napretka zamijenjena je prevedenim modalnim dijalogom (8 jezika).
- Mobilni uređaji: sav tekst sučelja je najmanje 12 px (prije 6–11 px), a čipovi za filtriranje kategorija veće su dodirne površine.

### 1.2.1 — 2026-10-22
- Podnaslovi zagonetki (vrste zvijezda, kategorije, kratki opisi) sada su prevedeni na svih 8 jezika; prije su se posvuda prikazivali na rumunjskom.

### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 1.0.0 — 2026-10-12
- Verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (podnožje galerije).

### 11. listopada 2026 (krug 7)
- Ispravljeno: „Search puzzle” pretraživao je samo nazive (npr. „wormhole” davao je 0 rezultata); sada pretražuje i podnaslov, cilj, kategoriju, težinu i objekte, zanemarujući dijakritike, uz najavu broja rezultata i poruku kada ih nema. CSP hash JSX skripte ponovno je izračunat.

### 11. listopada 2026 (krug 6)
- Dodano: igra tipkovnicom (kursor strelicama, prečaci), najave putem `aria-live`, „Continue” i „Clear progress” u galeriji; napredak se sprema pri pobjedi, a ne samo pri napuštanju zagonetke.
- Sigurnost: CSP sa `script-src` prema hashu (5 skripti) umjesto `'unsafe-inline'`.
- Nepromijenjeno: 108 zagonetki i dalje su varijacije iste mehanike (autorova odluka o sadržaju).

### 11. listopada 2026
- Ispravljeno: 3D pozadina više ne prikazuje zrnate kvadrate; čestice (zvijezde, maglice) sada koriste mekani kružni sprite generiran lokalno.
- Ispravljeno: ploča „How to play” pojavljuje se automatski samo pri prvom otvaranju (ključ localStorage `cosmos108:tut`), sama se zatvara nakon 8 sekundi ili tipkom Escape i ostaje dostupna preko gumba „?”.
- Ispravljeno: struktura s orijentirima (`<main>`, `<aside>` za potporu); 0 povreda axe-core pri 1280 i 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Sažetak

The Incredible Cosmos je jednodatotečna igra zagonetki o gravitaciji sa 108 zagonetki u 12 tematskih kategorija: postavljajte planete, zvijezde, crne rupe, pojačivače, vrtloge i crvotočine tako da gravitacija usmjeri komet prema cilju, zarađujući do tri zvjezdice. Svaka zagonetka nudi i proceduralni prikaz 3D svemira. React i Three.js su ugrađeni; napredak se čuva u localStorageu (ključ cosmos108) i ne kontaktiraju se poslužitelji trećih strana. Sučelje na rumunjskom. Licencija MIT.
