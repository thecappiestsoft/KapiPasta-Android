# KapiPasta - Android

Kurs programowania aplikacji mobilnych na Androida z kapibarą Kapi. Są dwa równorzędne kursy, **Kotlin** i **Java**, z tymi samymi zadaniami w obu językach. Teoria, zadania i emulator telefonu działają w przeglądarce, bez instalowania Android Studio.

Materiał jest przygotowany pod **egzamin zawodowy INF.04** (część: programowanie aplikacji mobilnych) i podstawę programową technika programisty:
- ramki „Na egzaminie INF.04”,
- zadania odtwarzające arkusze (np. „Gra w kości” z czerwca 2024),
- arkusz próbny,
- komentarze dokumentujące według wzoru CKE.

## Co jest w środku

- **17 działów, ok. 30–60 zadań w każdym**, na trzech poziomach trudności:
  1. Android Studio i architektura Androida
  2. Szkielet aplikacji i podstawy języka
  3. Pierwsza aplikacja i Toast, w tym lekcja arkuszowa INF.04
  4. Budowa interfejsu w XML
  5. Kontrolki w kodzie i okna dialogowe
  6. Listy (ListView, Spinner, RecyclerView)
  7. Przechowywanie stanu (cykl życia, Bundle, ViewModel, SharedPreferences)
  8. Lokalna baza danych SQLite
  9. Zasoby aplikacji i gra w kości (arkusz INF.04)
  10. Kwalifikatory zasobów (orientacja, tablet, tryb ciemny)
  11. Czujniki i GPS
  12. Lokalizowanie
  13. Multimedia
  14. Komunikacja z Internetem (wątki, HTTP, JSON)
  15. Platforma: wiele ekranów, intencje, powiadomienia, data i czas
  16. Projekt KapiZoo i arkusz próbny INF.04
  17. Publikacja w Google Play
- **Typy zadań:**
  - quiz,
  - „co pokaże aplikacja” (odpowiedź z prawdziwego uruchomienia w emulatorze),
  - uzupełnianie luk,
  - wskazywanie błędnej linii,
  - pisanie kodu,
  - budowa układu XML.

  Każde rozwiązanie jest sprawdzane przez uruchomienie aplikacji w emulatorze i wykonanie kroków testu: kliknięć, wpisywania, obrotu ekranu, czujników, zmiany języka itd.
- **Emulator** z CappyCoder Android uruchamia kod Kotlin. Kod Java jest przekładany na Kotlin, z komunikatami błędów w stylu javac. Emulator obsługuje:
  - SQLite,
  - symulowany serwer HTTP (`https://api.kapipasta.pl`),
  - MediaPlayer, VideoView i wibracje,
  - czujniki i GPS,
  - powiadomienia, Calendar oraz okna wyboru daty i godziny,
  - SharedPreferences, ViewModel, kwalifikatory zasobów i BuildConfig.
- **Projektant ekranów CappyCoder Android** (przycisk 🎨): przykład albo zadanie otwiera się w projektancie, a gotowy kod wraca do zadania („Wstaw do zadania”) lub na plac zabaw.
- **Trzy przygody:** Robot, Mechanik, Profesor. Do tego postęp, odznaki, panel nauczyciela z efektami kształcenia (1.1–2.12), oceny, odblokowywanie działów i plik postępu ucznia z weryfikacją rozwiązań.

## Uruchomienie

Aplikacja jest statyczna. Wystarczy dowolny serwer HTTP w katalogu repozytorium:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Jest też wersja w jednym pliku: `node tools/bundle.js` tworzy `dist/kapipasta-android.html`. Projektant 🎨 potrzebuje obok niego folderu `studio/`.

## Budowanie treści

Treść jest w `content/NN_*.js` (pomocniki w `content/_common.js`). Build składa 4 warianty (Kotlin/Java × PL/EN) i uruchamia każdy przykład, rozwiązanie i odpowiedź w Chrome przez Playwright:

```bash
pip install playwright && python -m playwright install chromium   # albo CHROME=/ścieżka/do/chrome
node tools/build.js            # pełny build + weryfikacja → js/data/course.js
node tools/build.js --only=09  # jeden dział
node tools/build.js --fast     # tylko PL (szybciej)
node tools/build.js --check    # tylko sprawdzenie, bez zapisu
```

Build nie zapisze kursu, gdy:
- przykład albo rozwiązanie nie przechodzi testu,
- kod startowy przechodzi test,
- odpowiedzi w Kotlinie i Javie się różnią,
- dział ma mniej niż 30 zadań.

## Struktura

| Ścieżka | Co zawiera |
|---|---|
| `index.html`, `js/app.js`, `js/androidui.js`, `js/teacher.js`, `js/i18n.js`, `js/scenes.js`, `css/` | aplikacja kursu |
| `js/droid/` | silnik KapiDroid: `droid.js` (uruchamianie i sprawdzanie), `j2k.js` (Java → Kotlin), `kfix.js`, `kext.js`, `ksql.js` (SQLite), `kmedia.js`, `knet.js` (sieć), `ksys.js` (powiadomienia, czas, intencje) |
| `studio/` | CappyCoder Android (projektant i emulator), bez zmian |
| `content/` | treść działów |
| `tools/` | build, weryfikacja w przeglądarce, bundle |

## Licencja

MIT – zob. [LICENSE](LICENSE). © 2026 CappySoft.pl
