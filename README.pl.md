# The Incredible Cosmos

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.5 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** w pełni offline

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

108 kosmicznych łamigłówek grawitacyjnych w jednym pliku HTML, z proceduralnym wszechświatem 3D dla każdej łamigłówki.

**Aplikacja online:** https://chiuta.github.io/IncredibleCosmos/

**Nowość w wersji 2.0.0:** *Edytor poziomów* — przycisk „✎ Level editor” w menu: umieść cel, kometę (przeciągnij ją, aby nadać jej prędkość) i nieruchome ciała, wybierz obiekty, które otrzyma gracz, a **automatyczna weryfikacja** deterministycznie szuka rozwiązania z użyciem tej samej fizyki co gra (poziom otrzymuje wtedy odznakę „Verified”). Poziom można udostępnić jako **krótki kod**, **link** lub **kod QR** wygenerowany offline; odbiorca może w niego zagrać i lokalnie ponownie sprawdzić osadzone rozwiązanie. Poziomy własne nigdy nie zmieniają zdobytych gwiazdek; można je zapisać w „My levels” (tylko na tym urządzeniu). Tryb na czas i duch nie wchodzą w skład tej wersji.

![Zrzut ekranu](screenshot.en.png)

## Czym jest ta gra

Gra logiczna oparta na grawitacji: rozmieszczasz planety, gwiazdy i inne obiekty tak, aby ich grawitacja poprowadziła kometę do celu. Aplikacja zawiera 108 łamigłówek w 12 kategoriach tematycznych, z trzema poziomami trudności (Easy, Medium, Hard) i oceną od jednej do trzech gwiazdek. Interfejs jest w języku rumuńskim; wyświetlany tytuł to „The Incredible Cosmos · 108 Puzzle-uri Cosmice”.

## Jak działa gra

Kometą nigdy nie sterujesz. Wylatuje wzdłuż strzałki, a resztę robi grawitacja — twoim zadaniem jest ułożyć niewielki zakątek kosmosu tak, aby jego przyciąganie zakrzywiło tor na cel. Naciśnij **▶ PLAY**, obserwuj, cofnij, ułóż inaczej, spróbuj ponownie. Im mniej obiektów potrzebujesz, tym więcej gwiazdek zdobywasz.

| Obiekt | Co robi w symulacji |
|---|---|
| 🪐 Planeta | Średnia grawitacja (masa 80, zasięg ≈ 75 px). |
| 🌙 Księżyc | Słaba grawitacja (masa 20, zasięg ≈ 45 px): do drobnych korekt. |
| ⭐ Gwiazda | Silna grawitacja (masa 400, zasięg ≈ 130 px). |
| 🕳️ Czarna dziura | Najsilniejsza grawitacja (masa 1200, zasięg ≈ 170 px) — i pochłania kometę, jeśli ta zbliży się zbyt blisko. |
| 🌀 Wir | Średnia grawitacja (masa 150), która dodatkowo spycha kometę na bok, w ruchu wirowym, w promieniu ≈ 85 px. |
| ⚡ Przyspieszacz | Brak grawitacji; przyspiesza kometę podczas przelotu. |
| 💥 Bomba | Jednorazowa: wybucha przy kontakcie i odrzuca kometę od siebie. |
| 🛡️ Tarcza | Odbija kometę jak lustro. |
| 🌀 Tunel czasoprzestrzenny A / B | Para: kometa, która wleci w jeden, wylatuje z drugiego, zachowując kierunek. |

Próba kończy się niepowodzeniem, jeśli czarna dziura pochłonie kometę lub ta opuści pole gry. Nie każda łamigłówka oferuje wszystkie obiekty. *Wartości pochodzą z kodu gry (wersja 2.0.1); są to stałe strojenia, a nie rzeczywiste jednostki astrofizyczne.* Szczera uwaga: 108 łamigłówek to warianty tej samej mechaniki. Repozytorium zawiera zrzut ekranu dla każdego języka interfejsu (`screenshot.<lang>.png`).

## Funkcje

- 108 łamigłówek podzielonych na 12 kategorii (Literary, Philosophical, Critical, Readers, Future AI, NHI, Multi-D, Extra-U, Stellar, Hyper-C, Meta-C, Interior), z filtrowaniem według kategorii („All”) i polem **Search puzzle**: przeszukuje nazwy, podtytuły, cele, kategorie, poziom trudności i dostępne obiekty (np. „wormhole”, „teleports”, „easy”), ignoruje znaki diakrytyczne i wymaga dopasowania wszystkich słów; wyświetla liczbę wyników.
- Obiekty do umieszczania: Planeta, Księżyc, Gwiazda, Czarna dziura, Przyspieszacz, Bomba, Tarcza, Wir, Tunel czasoprzestrzenny A i Tunel czasoprzestrzenny B (zob. „Jak działa gra”).
- Cel zmienia się zależnie od łamigłówki, na przykład „Poprowadź kometę do celu”, „Teleportuj kometę przez tunel czasoprzestrzenny” lub „Jak najmniej obiektów”.
- Symulacja z przyciskami **▶ PLAY**, prędkościami 0,5×/1×/2×/4×, **↩** (cofnij) i **↻** (reset); tor komety jest pokazywany jako linia kropkowana.
- Ocena gwiazdkowa: im mniej użytych obiektów, tym więcej gwiazdek; najlepszy wynik dla każdej łamigłówki jest zapisywany.
- Przycisk **3D Universe** przy każdej łamigłówce otwiera proceduralny widok 3D (Three.js), obracany myszą lub palcem, z powiększaniem kółkiem myszy.
- **Klawiatura:** `Tab` na ekranie gry, strzałki (Shift = duży krok) przesuwają kursor, `Enter`/`Space` umieszcza wybrany obiekt, `1`–`8` wybierają obiekt, `P` = Play, `U` = cofnij, `R` = reset; wyniki i akcje są ogłaszane czytnikom ekranu (region `aria-live`).
- Galeria: „▶ Continue: next unsolved” i „Clear progress” (z potwierdzeniem); gwiazdki są zapisywane od razu po rozwiązaniu łamigłówki.
- Link „📖 The Book” do alexio.tf oraz linki wsparcia (Buy Me a Coffee).

## Instrukcja użytkownika

1. Z listy łamigłówek wybierz kategorię lub wpisz coś w „Search puzzle”, a następnie kliknij kartę.
2. Kometa wylatuje w kierunku strzałki. Wybierz obiekt na pasku narzędzi u dołu.
3. Kliknij miejsce na ekranie, w którym chcesz go umieścić; już umieszczony obiekt możesz przeciągnąć, aby go przesunąć.
4. Naciśnij **▶ PLAY**. Grawitacja odchyla kometę; jeśli dotrze do celu (🎯), wygrywasz. Jeśli chybisz, naciśnij **↻ Retry** lub **↻** (reset).
5. Użyj **↩**, aby cofnąć ostatnio umieszczony obiekt, oraz przycisków prędkości, aby przyspieszyć symulację.
6. Po zakończeniu łamigłówki zamknij ją i wybierz kolejną; postęp (gwiazdki) zapisuje się automatycznie.
7. Aby zobaczyć widok 3D, naciśnij **3D Universe** na karcie; przeciągaj, aby obracać, użyj przewijania, aby powiększać, **✕ Close** zamyka widok.

## Prywatność i sieć

- **Pamięć lokalna (localStorage):** jeden klucz, `incrediblecosmos.progress`, z gwiazdkami zdobytymi w każdej łamigłówce. Nigdy nie opuszcza urządzenia.
- **Sieć:** React 18 i Three.js r128 są dołączone do pliku (bez CDN). Aplikacja nie wysyła żądań do serwerów podmiotów trzecich i nie ma analityki. Linki do alexio.tf i Buy Me a Coffee otwierają się tylko po kliknięciu. Polityka CSP strony zezwala na skrypty wyłącznie według skrótu SHA-256 (bez `'unsafe-inline'` dla skryptów) i ogranicza połączenia do `connect-src 'self'` (zaostrzone podczas audytu drugiej rundy, po sprawdzeniu kodu: brak żądań na zewnątrz); linki zewnętrzne są zwykłymi kotwicami.

## Uruchamianie lokalnie / offline

Pobierz `index.html` (ok. 1,1 MB) i otwórz go w przeglądarce; działa bez internetu. Widok 3D wymaga WebGL.

## Licencja

MIT — zob. plik LICENSE.

## Audyt

Audyt: 10.10.2026 — zweryfikowano w kodzie: jedyne wystąpienia `fetch`/`XMLHttpRequest` znajdują się w nieużywanych loaderach Three.js r128; kod aplikacji nie wywołuje żadnego zasobu zewnętrznego. Poprawki kontrastu i błędu stylu przycisku „All”.

## Test zgodności README z kodem (2.1.0)

`tests/readme-valori.test.mjs` sprawdza, bez przeglądarki i we wszystkich 8 plikach README, czy masy i zasięgi w tabeli „Jak działa gra” (planeta 80/75, księżyc 20/45, gwiazda 400/130, czarna dziura 1200/170, wir 150/85) zgadzają się ze stałymi w `index.html`. Sama gra pozostaje bez zmian.

**Bez zmian i dlaczego:** zrzuty ekranu (`screenshot.<lang>.png`) nie zostały wygenerowane ponownie: w tej sesji nie ma stabilnej przeglądarki z WebGL; dotychczasowe pozostają.

## Historia / Changelog

### 2.1.0 — 27.10.2026
- Test zgodności README z kodem dla tabeli mechaniki gry.


### 1.2.7 — 23.10.2026

- Poprawka: uszkodzony wpis zapisanego postępu (`null`, ujemna lub ogromna liczba gwiazdek w `incrediblecosmos.progress`) przy starcie zawieszał cały ekran; postęp jest teraz walidowany (0–3 gwiazdki na łamigłówkę). `app.json` wymienia teraz klucz `incrediblecosmos.progress`. Nowy test regresji.

### 1.2.6 — 23.10.2026

- Pamięć: klucze mają teraz prefiks aplikacji (`incrediblecosmos.progress`, `incrediblecosmos.lang`, `incrediblecosmos.tut`); istniejące dane są automatycznie migrowane przy starcie ze starych kluczy (`cosmos108`, `cosmos108:lang`, `cosmos108:tut`), a starsze kopie `.fff.json` nadal można importować (fff-kit 1.2.0).
- Okna dialogowe: natywne okna `alert`/`confirm`/`prompt` zastąpiono dostępnymi, przetłumaczonymi oknami `FFF.dialog` (klawiatura, pułapka fokusu, Escape) o tym samym działaniu (fff-kit 1.2.0).

### 1.2.4 — 22.10.2026

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst poprawiono w aplikacji.

### 1.2.3 — 22.10.2026

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.2.2 — 22.10.2026
- Blokujące potwierdzenie przeglądarki przy resecie postępu zastąpiono przetłumaczonym oknem modalnym (8 języków).
- Urządzenia mobilne: cały tekst interfejsu ma co najmniej 12 px (wcześniej 6–11 px), a chipy filtra kategorii są większymi celami dotykowymi.

### 1.2.1 — 22.10.2026
- Podtytuły łamigłówek (typy gwiazd, kategorie, krótkie opisy) są teraz przetłumaczone na wszystkie 8 języków; wcześniej wszędzie wyświetlały się po rumuńsku.

### 1.1.0 — 14.10.2026
- Kopia zapasowa i etykietowanie danych (fff-kit).

### 1.0.0 — 12.10.2026
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (stopka galerii).

### 11 października 2026 (runda 7)
- Naprawiono: „Search puzzle” przeszukiwało tylko nazwy (np. „wormhole” dawało 0 wyników); teraz przeszukuje także podtytuł, cel, kategorię, poziom trudności i obiekty, ignorując znaki diakrytyczne, z ogłaszaniem liczby wyników i komunikatem, gdy nic nie znaleziono. Hash CSP skryptu JSX został przeliczony.

### 11 października 2026 (runda 6)
- Dodano: grę z klawiatury (kursor strzałkami, skróty klawiszowe), ogłoszenia `aria-live`, „Continue” i „Clear progress” w galerii; postęp zapisuje się po wygranej, nie tylko przy opuszczeniu łamigłówki.
- Bezpieczeństwo: CSP z `script-src` według skrótu (5 skryptów) zamiast `'unsafe-inline'`.
- Bez zmian: 108 łamigłówek pozostaje wariantami tej samej mechaniki (decyzja autora co do treści).

### 11 października 2026
- Naprawiono: tło 3D nie pokazuje już ziarnistych kwadratów; cząstki (gwiazdy, mgławice) używają teraz miękkiego, okrągłego sprite'a generowanego lokalnie.
- Naprawiono: panel „How to play” pojawia się automatycznie tylko przy pierwszym otwarciu (klucz localStorage `cosmos108:tut`), zamyka się sam po 8 sekundach lub klawiszem Escape i pozostaje dostępny pod przyciskiem „?”.
- Naprawiono: struktura z punktami orientacyjnymi (`<main>`, `<aside>` dla wsparcia); 0 naruszeń axe-core przy 1280 i 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Podsumowanie

The Incredible Cosmos to jednoplikowa gra logiczna oparta na grawitacji, ze 108 łamigłówkami w 12 kategoriach tematycznych: umieszczaj planety, gwiazdy, czarne dziury, przyspieszacze, wiry i tunele czasoprzestrzenne tak, aby grawitacja poprowadziła kometę do celu, zdobywając do trzech gwiazdek. Każda łamigłówka oferuje też widok proceduralnego wszechświata 3D. React i Three.js są dołączone; postęp jest przechowywany w localStorage (klucz cosmos108), a żadne serwery podmiotów trzecich nie są kontaktowane. Interfejs po rumuńsku. Licencja MIT.
