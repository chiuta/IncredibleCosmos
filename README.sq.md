# The Incredible Cosmos

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.5 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm · **Offline:** plotësisht offline

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

108 enigma kozmike graviteti në një skedar të vetëm HTML, me një univers procedural 3D për çdo enigmë.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/IncredibleCosmos/

**E re në 2.0.0:** *Redaktori i niveleve* — butoni „✎ Level editor“ në meny: vendosni objektivin, kometën (tërhiqeni që t'i jepni shpejtësi) dhe trupat e fiksuar, zgjidhni objektet që merr lojtari, dhe **verifikimi automatik** kërkon në mënyrë deterministe një zgjidhje me të njëjtën fizikë si loja (niveli merr pastaj shenjën „Verified“). Një nivel mund të ndahet si **kod i shkurtër**, **lidhje** ose **kod QR** i gjeneruar offline; marrësi mund ta luajë dhe ta rishikojë lokalisht zgjidhjen e ngulitur. Nivelet e personalizuara nuk i ndryshojnë kurrë yjet e fituar; mund të ruhen te „My levels“ (vetëm në këtë pajisje). Modaliteti kundër kohës dhe fantazma nuk janë pjesë e kësaj versioni.

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Një lojë enigmash e bazuar te graviteti: vendosni planetë, yje dhe objekte të tjera që graviteti i tyre ta udhëheqë kometën drejt objektivit. Aplikacioni përmban 108 enigma në 12 kategori tematike, me tri nivele vështirësie (Easy, Medium, Hard) dhe një vlerësim nga një deri në tre yje. Ndërfaqja është në rumanisht; titulli i shfaqur është „The Incredible Cosmos · 108 Puzzle-uri Cosmice“.

## Si funksionon loja

Kometën nuk e drejtoni kurrë. Ajo niset sipas shigjetës dhe graviteti bën pjesën tjetër — detyra juaj është të rregulloni një cep të vogël të kozmosit që tërheqja e tij ta përkulë rrugën drejt objektivit. Shtypni **▶ PLAY**, vëzhgoni, zhbëni, rirregulloni, provoni përsëri. Sa më pak objekte t'ju duhen, aq më shumë yje fitoni.

| Objekti | Çfarë bën në simulim |
|---|---|
| 🪐 Planet | Graviteti mesatar (masa 80, rrezja ≈ 75 px). |
| 🌙 Hënë | Graviteti i dobët (masa 20, rrezja ≈ 45 px): për rregullime të imta. |
| ⭐ Yll | Graviteti i fortë (masa 400, rrezja ≈ 130 px). |
| 🕳️ Vrimë e zezë | Graviteti më i fortë (masa 1200, rrezja ≈ 170 px) — dhe e përpin kometën nëse i afrohet shumë. |
| 🌀 Vorbull | Graviteti mesatar (masa 150) që e shtyn kometën edhe anash, në rrotullim, brenda ≈ 85 px. |
| ⚡ Përshpejtues | Pa gravitet; e përshpejton kometën gjatë kalimit nëpër të. |
| 💥 Bombë | Për një përdorim: shpërthen në kontakt dhe e hedh kometën larg vetes. |
| 🛡️ Mburojë | E reflekton kometën si pasqyrë. |
| 🌀 Vrimë krimbi A / B | Një çift: kometa që hyn në njërën del nga tjetra, duke ruajtur drejtimin. |

Përpjekja dështon nëse një vrimë e zezë e përpin kometën ose ajo del nga zona e lojës. Jo çdo enigmë ofron çdo objekt. *Vlerat vijnë nga kodi i lojës (versioni 2.0.1); janë konstante akordimi, jo njësi reale astrofizike.* Shënim i sinqertë: 108 enigmat janë variacione të të njëjtës mekanikë. Depoja përmban një pamje ekrani për secilën gjuhë të ndërfaqes (`screenshot.<lang>.png`).

## Veçoritë

- 108 enigma, të grupuara në 12 kategori (Literary, Philosophical, Critical, Readers, Future AI, NHI, Multi-D, Extra-U, Stellar, Hyper-C, Meta-C, Interior), me filtrim sipas kategorisë („All“) dhe një fushë **Search puzzle**: kërkon te emrat, nëntitujt, objektivat, kategoritë, vështirësia dhe objektet e disponueshme (p.sh. „wormhole“, „teleports“, „easy“), duke shpërfillur shenjat diakritike dhe duke kërkuar që të përputhen të gjitha fjalët; shfaq numrin e rezultateve.
- Objektet për t'u vendosur: Planet, Hënë, Yll, Vrimë e zezë, Përshpejtues, Bombë, Mburojë, Vorbull, Vrimë krimbi A dhe Vrimë krimbi B (shih „Si funksionon loja“).
- Një objektiv që ndryshon sipas enigmës, për shembull „Drejtojeni kometën te objektivi“, „Teleportojeni kometën përmes vrimës së krimbit“ ose „Sa më pak objekte“.
- Simulim me butonat **▶ PLAY**, shpejtësitë 0,5×/1×/2×/4×, **↩** (zhbëj) dhe **↻** (rivendos); trajektorja e kometës shfaqet si vijë me pika.
- Vlerësim me yje: sa më pak objekte të përdorura, aq më shumë yje; rezultati më i mirë për çdo enigmë ruhet.
- Butoni **3D Universe** i çdo enigme hap një pamje procedurale 3D (Three.js), që rrotullohet me mi ose me gisht, me zmadhim nga rrota e miut.
- **Tastiera:** `Tab` në ekranin e lojës, shigjetat (Shift = hap i madh) e lëvizin kursorin, `Enter`/`Space` vendos objektin e zgjedhur, `1`–`8` zgjedhin objektin, `P` = Play, `U` = zhbëj, `R` = rivendos; rezultatet dhe veprimet u njoftohen lexuesve të ekranit (zona `aria-live`).
- Galeria: „▶ Continue: next unsolved“ dhe „Clear progress“ (me konfirmim); yjet ruhen sapo ta zgjidhni enigmën.
- Një lidhje „📖 The Book“ te alexio.tf dhe lidhje mbështetjeje (Buy Me a Coffee).

## Udhëzues për përdoruesin

1. Nga lista e enigmave zgjidhni një kategori ose shkruani te „Search puzzle“, pastaj klikoni një kartë.
2. Kometa niset në drejtimin e shigjetës. Zgjidhni një objekt nga shiriti i veglave poshtë.
3. Klikoni në ekran aty ku doni ta vendosni; një objekt të vendosur tashmë mund ta tërhiqni për ta lëvizur.
4. Shtypni **▶ PLAY**. Graviteti e devijon kometën; nëse arrin objektivin (🎯), keni fituar. Nëse e humbisni, shtypni **↻ Retry** ose **↻** (rivendos).
5. Përdorni **↩** për të zhbërë objektin e fundit të vendosur dhe butonat e shpejtësisë për ta përshpejtuar simulimin.
6. Në fund të enigmës, mbylleni dhe zgjidhni një tjetër; përparimi (yjet) ruhet automatikisht.
7. Për pamjen 3D, shtypni **3D Universe** te karta; tërhiqni për të rrotulluar, përdorni rrotëzën për të zmadhuar, **✕ Close** për të dalë.

## Privatësia dhe rrjeti

- **Ruajtja lokale (localStorage):** një çelës i vetëm, `incrediblecosmos.progress`, me yjet e fituar në çdo enigmë. Nuk largohet kurrë nga pajisja.
- **Rrjeti:** React 18 dhe Three.js r128 përfshihen në skedar (pa CDN). Aplikacioni nuk bën kërkesa te serverë të palëve të treta dhe nuk ka analitikë. Lidhjet te alexio.tf dhe Buy Me a Coffee hapen vetëm me klikim. Politika CSP e faqes lejon skriptet vetëm sipas hash-it SHA-256 (pa `'unsafe-inline'` për skriptet) dhe i kufizon lidhjet në `connect-src 'self'` (shtrënguar në auditimin e raundit të dytë, pas kontrollit të kodit: pa kërkesa nga jashtë); lidhjet e jashtme janë ankora të thjeshta.

## Ekzekutimi lokalisht / offline

Shkarkoni `index.html` (përafërsisht 1,1 MB) dhe hapeni në një shfletues; funksionon pa internet. Pamja 3D kërkon WebGL.

## Licenca

MIT — shihni skedarin LICENSE.

## Auditimi

Auditim: 10 tetor 2026 — verifikuar në kod: të vetmet shfaqje të `fetch`/`XMLHttpRequest` janë në ngarkuesit e papërdorur të Three.js r128; kodi i aplikacionit nuk thërret asnjë burim të jashtëm. Rregullime kontrasti dhe një gabim stilimi te butoni „All“.

## Test i përputhshmërisë README–kod (2.1.0)

`tests/readme-valori.test.mjs` kontrollon, pa shfletues dhe në të 8 README-t, që masat dhe rrezet në tabelën „Si funksionon loja“ (planeti 80/75, hëna 20/45, ylli 400/130, vrima e zezë 1200/170, vorbulli 150/85) përputhen me konstantet në `index.html`. Vetë loja nuk ndryshon.

**Të pandryshuara dhe pse:** pamjet e ekranit (`screenshot.<lang>.png`) nuk u rigjeneruan: në këtë sesion nuk ka shfletues të qëndrueshëm me WebGL; ato ekzistueset mbeten.

## Historiku / Changelog

### 2.1.0 — 27 tetor 2026
- Test përputhshmërie README–kod për tabelën e mekanikës së lojës.


### 1.2.7 — 23 tetor 2026

- Rregullim: një hyrje e dëmtuar e përparimit të ruajtur (`null`, numër yjesh negativ ose i stërmadh te `incrediblecosmos.progress`) e rrëzonte gjithë ekranin në nisje; përparimi tani validohet (0–3 yje për enigmë). `app.json` tani liston çelësin `incrediblecosmos.progress`. Test i ri regresioni.

### 1.2.6 — 23 tetor 2026

- Ruajtja: çelësat tani mbajnë parashtesën e aplikacionit (`incrediblecosmos.progress`, `incrediblecosmos.lang`, `incrediblecosmos.tut`); të dhënat ekzistuese migrohen automatikisht në nisje nga çelësat e vjetër (`cosmos108`, `cosmos108:lang`, `cosmos108:tut`), dhe kopjet rezervë më të vjetra `.fff.json` importohen ende (fff-kit 1.2.0).
- Dialogët: kutitë native `alert`/`confirm`/`prompt` u zëvendësuan me dialogë `FFF.dialog` të aksesueshëm dhe të përkthyer (tastierë, kurth fokusi, Escape) me të njëjtin sjellje (fff-kit 1.2.0).

### 1.2.4 — 22 tetor 2026

fff-kit 1.1.4: objektiva prekjeje dhe madhësia minimale e tekstit. Objektivat e prekjes/teksti u rregulluan në aplikacion.

### 1.2.3 — 22 tetor 2026

fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 1.2.2 — 22 tetor 2026
- Konfirmimi bllokues i shfletuesit gjatë rivendosjes së përparimit zëvendësohet me një dialog modal të përkthyer (8 gjuhë).
- Celular: i gjithë teksti i ndërfaqes është të paktën 12 px (ishte 6–11 px) dhe çipat e filtrit të kategorive janë objektiva prekjeje më të mëdha.

### 1.2.1 — 22 tetor 2026
- Nëntitujt e enigmave (llojet e yjeve, kategoritë, përshkruesit e shkurtër) tani janë përkthyer në të 8 gjuhët; ishin shfaqur kudo në rumanisht.

### 1.1.0 — 14 tetor 2026
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 1.0.0 — 12 tetor 2026
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (fundi i galerisë).

### 11 tetor 2026 (raundi 7)
- Rregulluar: „Search puzzle“ kërkonte vetëm te emrat (p.sh. „wormhole“ jepte 0 rezultate); tani kërkon edhe te nëntitulli, objektivi, kategoria, vështirësia dhe objektet, duke shpërfillur shenjat diakritike, me njoftim të numrit të rezultateve dhe një mesazh kur nuk ka asnjë. Hash-i CSP i skriptit JSX u rillogarit.

### 11 tetor 2026 (raundi 6)
- Shtuar: lojë me tastierë (kursor me shigjeta, shkurtore), njoftime `aria-live`, „Continue“ dhe „Clear progress“ në galeri; përparimi ruhet kur fitohet, jo vetëm kur largoheni nga enigma.
- Siguria: CSP me `script-src` sipas hash-it (5 skripte) në vend të `'unsafe-inline'`.
- Të pandryshuara: 108 enigmat mbeten variacione të së njëjtës mekanikë (vendim përmbajtjeje i autorit).

### 11 tetor 2026
- Rregulluar: sfondi 3D nuk shfaq më katrorë kokrrizorë; grimcat (yje, mjegullnajat) tani përdorin një sprite rrethor të butë të gjeneruar lokalisht.
- Rregulluar: paneli „How to play“ shfaqet automatikisht vetëm në hapjen e parë (çelësi localStorage `cosmos108:tut`), mbyllet vetë pas 8 sekondash ose me Escape, dhe mbetet i disponueshëm nga butoni „?“.
- Rregulluar: strukturë me pika orientimi (`<main>`, `<aside>` për mbështetjen); 0 shkelje axe-core në 1280 dhe 360 px.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Përmbledhje

The Incredible Cosmos është një lojë enigmash graviteti me një skedar të vetëm, me 108 enigma në 12 kategori tematike: vendosni planetë, yje, vrima të zeza, përshpejtues, vorbulla dhe vrima krimbi që graviteti ta drejtojë kometën drejt objektivit, duke fituar deri në tre yje. Çdo enigmë ofron edhe një pamje univers procedural 3D. React dhe Three.js janë të përfshira; përparimi ruhet në localStorage (çelësi cosmos108) dhe nuk kontaktohet asnjë host i palës së tretë. Ndërfaqja në rumanisht. Licenca MIT.
