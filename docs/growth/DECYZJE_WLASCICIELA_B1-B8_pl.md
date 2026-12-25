# The Medical Speaking Academy — decyzje właściciela B-1 do B-8

**Stan:** decyzja właściciela z 25 grudnia 2026: **przyjęte rekomendacje** B-1 a, B-2 a, B-3 a, B-4 b, B-5 b, B-6 b, B-7 A, B-8 b. Zapis: `DECISIONS_LOG.md`.

**Uwaga do B-3 (znaleziona po decyzji):** Doctor Speaker Lab ma 14 poradników zatwierdzonych 22 grudnia na te same tematy, które podział z B-3 (a) przypisał Akademii. Podział trzeba było poprawić. **Rozstrzygnięcie tego samego dnia (decyzja właściciela): podział według tematów.** Akademia pisze tylko o tematach, których nie ma w poradnikach Doctor Speaker Lab. Tego samego dnia właściciel zatwierdził też dodatkowe tematy P1–P3. Szczegóły i lista tematów: `DECISIONS_LOG.md`.

**Jak odpowiedzieć:** wystarczy krótko, np. „B-1: a, B-2: a, B-3: a, B-8: tak”. Każda decyzja zostanie zapisana z datą, a dopiero potem ruszą prace, które od niej zależą.

**Skąd fakty:** z repozytorium (stan `8817f5d`), z zapisanych decyzji (25 listopada – 16 grudnia 2026) oraz z oficjalnych stron Google i OpenAI odczytanych 25 grudnia 2026. Szczegóły i źródła są w `00_BASELINE_AUDIT.md`.

---

## Kolejność

1. **B-8** (zgoda na gałąź w repozytorium) — od razu odblokowuje gotową, przetestowaną łatkę techniczną, niezależną od reszty.
2. **B-1, B-2, B-3** — od nich zależą wszystkie teksty strony (G-01), treści i reklamy.
3. **B-4, B-5, B-7** — narzędzia i zasady; potrzebne przed uruchomieniem strony.
4. **B-6** — może poczekać.

---

## B-8 · Zgoda na pracę w gałęzi repozytorium

**Pytanie:** czy wolno mi utworzyć w repozytorium Akademii osobną gałąź (np. `growth/technical-fixes`) i wprowadzić w niej wyłącznie wskazane zmiany?

**Stan dziś:** brief Doctor Speaker Lab z 16 grudnia mówi, żeby nie ruszać repozytoriów Akademii, a bramki OG-0 i OG-IMPL nie są zatwierdzone. Dlatego wszystko leży poza repozytorium.

**Co jest gotowe:** łatka techniczna (G-03, G-04, część G-13 i G-14) jest przetestowana na kopii roboczej. Sprawdzone: typy, lint, build, przegląd 24 stron, dostępność, wygląd i próbne nałożenie na prawdziwe repozytorium. Opis: `patches/README.md`.

| Opcja | Skutek |
|---|---|
| **a) Tak, tylko łatka techniczna** | Gałąź z 7 plikami; nic nie trafia do `main` bez osobnej zgody |
| b) Tak, łatka i folder `docs/growth/` | Jak (a), plus dokumenty wzrostu w repozytorium |
| c) Tak, łatka, folder i G-01 / G-08 po decyzjach B-1–B-3 | Pełny etap „Prawda” z planu 90 dni |
| d) Nie teraz | Łatka i dokumenty zostają poza repozytorium |

**Rekomendacja: (b).** Łatka nie zmienia tekstów i nie zależy od pozycjonowania; dokumenty w repozytorium nie wpływają na stronę. Zgodę na G-01 i G-08 warto dać osobno, po B-1–B-3.

**Nie obejmuje:** scalenia z `main`, wdrożenia, domeny, kont ani publikacji.

---

## B-1 · Hasło i nazwa programu

| | Na stronie | W briefie |
|---|---|---|
| Hasło | „Your Expertise Deserves to Be Heard.” | „Speak with Authority. Communicate with Empathy. Lead with Confidence.” |
| Nazwa programu | „Medical Public Speaking Professional Programme” | „The Art of Medical Public Speaking & Communication” |

| Opcja | Skutek |
|---|---|
| **a) Zostawić obecne** | Bez zmian w obrazku do udostępniania, danych strukturalnych i nawigacji |
| b) Przyjąć z briefu | „Empathy” i „Communication” sugerują komunikację z pacjentem, czyli zakres z B-2 (b), którego kurs dziś nie obejmuje |
| c) Nowe sformułowanie | Dodatkowa runda tekstów; mogę przygotować 3 warianty |

**Rekomendacja: (a).** Obecne hasło pasuje do decyzji „program praktycznych wystąpień, nie kurs medycznego angielskiego” i jest już w materiałach. Hasło z briefu obiecuje więcej, niż kurs dziś daje.

**Uwaga do nazwy:** słowo „Professional” w nazwie może sugerować kwalifikację zawodową. To niewielkie ryzyko. Wariant do rozważenia: „Medical Public Speaking Programme”.

---

## B-2 · Zakres oferty

| Opcja | Zgodność z decyzjami | Co trzeba by zrobić |
|---|---|---|
| **a) Tylko wystąpienia publiczne** (stan z 28 listopada) | Zgodna | Nic ponad dokończenie 36/36 |
| b) Dodać komunikację kliniczną i z pacjentem | Odwraca „to nie kurs medycznego angielskiego” | Nowe lekcje, recenzja kliniczna, nowe ryzyka prawne i reklamowe (zdrowie to kategoria wrażliwa w reklamach) |
| c) Dodać warsztaty na żywo dla instytucji | Odwraca model samoobsługowy (bez instruktorów i sesji na żywo) | Prowadzący, umowy, logistyka |
| d) Dodać symulacje AI | Sprzeczna z preferencją „bez AI na start” | Dostawca, ochrona danych, testy; żadnych deklaracji AI przed konfiguracją i testem |

**Rekomendacja: (a)** do czasu otwarcia sprzedaży (36/36). Opcje (b)–(d) to osobne decyzje na później. Po (a) usuwam z dokumentów wzrostu frazy kliniczne i AI, a w G-01 przygotowuję teksty bez AI, instruktorów i sesji na żywo.

---

## B-3 · Akademia a Doctor Speaker Lab

**Fakt:** oba produkty mają tego samego właściciela i tę samą grupę docelową (lekarzy mówiących po angielsku jako drugim języku) i celowałyby w te same frazy w wyszukiwarce. Doctor Speaker Lab jest bliżej sprzedaży: ma gotowy kurs, cenę i przygotowane płatności. Akademia ma 7 z 36 zatwierdzonych elementów (stan z 1 grudnia).

| Opcja | Skutek |
|---|---|
| **a) Różne grupy i frazy** | Wyraźny podział (propozycja niżej); obie marki mogą rosnąć bez konkurowania ze sobą |
| b) Jedna marka | Mniej pracy przy budowie rozpoznawalności; trzeba zdecydować, która nazwa zostaje, i połączyć ofertę |
| c) Wstrzymać rozwój jednej | Akademia: tylko poprawki techniczne i prawdziwe fakty, bez działań wzrostowych do 36/36; cały wysiłek idzie w Doctor Speaker Lab |

**Proponowany podział dla (a):**

| | Doctor Speaker Lab | The Medical Speaking Academy |
|---|---|---|
| Kto kupuje | Osoba indywidualna | Osoba przygotowująca wystąpienie konferencyjne, a z czasem instytucje (szpitale, uczelnie, towarzystwa) |
| Temat | Wymowa, zrozumiałość, codzienna praktyka mówienia | Prezentacje na międzynarodowych kongresach, sesje pytań i odpowiedzi, plakaty i abstrakty |
| Przykładowe frazy | „medical English pronunciation”, „speaking practice for doctors” | „presenting at an international medical conference”, „Q&A in English for doctors”, „presentation skills training for hospitals” |

**Rekomendacja: (a) z tym podziałem**, bo brief Akademii celuje w ofertę premium i instytucje, a Doctor Speaker Lab w osobę indywidualną. Jeśli priorytetem ma być jak najszybsza sprzedaż, rozsądniejsze jest (c).

---

## B-4 · Pomiar

| Opcja | Plusy | Minusy |
|---|---|---|
| a) Google Analytics 4 z trybem zgody | Połączenie z Google Ads, gdy ruszą reklamy | Wymaga zgody na cookies; dane trafiają do Google |
| **b) Narzędzie analityczne z UE, bez cookies** | Prostszy baner; mniej danych osobowych | Słabsze połączenie z reklamami |
| c) Oba | Pełny obraz | Dwa narzędzia i dwóch podmiotów przetwarzających |

We wszystkich opcjach: Google Search Console i Bing Webmaster Tools (bezpłatne).

**Rekomendacja: (b) na start, GA4 dopiero przed pierwszą kampanią.** Czy narzędzie bez cookies może działać bez zgody, rozstrzyga doradca (PC-02), nie ja. Koszty sprawdzę przy wyborze konkretnego narzędzia; nie podaję ich z pamięci.

---

## B-5 · Lista oczekujących i e-mail

| Opcja | Plusy | Minusy |
|---|---|---|
| a) Zapis w Supabase i usługa e-maili transakcyjnych | Bez nowego narzędzia marketingowego; dane w jednym miejscu | Podwójne potwierdzenie, wypisy i rejestr zgód trzeba zbudować i przetestować samemu |
| **b) Platforma e-mail marketingu** | Podwójne potwierdzenie, wypis i historia zgód w standardzie; sekwencje powitalne bez programowania | Nowy podmiot przetwarzający; miesięczna opłata zależna od liczby kontaktów |

**Rekomendacja: (b)**, z przechowywaniem danych w UE, wybrana po uwagach doradcy (PC-03, PC-04). Lista zbiera tylko e-mail, kraj, rolę i najbliższe wystąpienie. Zgoda na marketing jest osobnym, nieobowiązkowym polem.

---

## B-6 · Oferta dla instytucji

| Opcja | Skutek |
|---|---|
| a) Teraz: strona z formularzem zapytania, bez cen i obietnic | Pierwsze sygnały popytu; ryzyko pytań, na które nie ma jeszcze odpowiedzi |
| **b) Później: po 36/36 i po wzorze umowy powierzenia danych** | Mniej ryzyka obietnic bez pokrycia |

**Rekomendacja: (b).** Do tego czasu wystarczy jedno zdanie na stronie kontaktu: “Institutions: please contact us.”

---

## B-7 · Roboty AI

| Opcja | Roboty wyszukiwarek i wyszukiwania AI | Roboty uczące modele | Skutek |
|---|---|---|---|
| **A) Otwarta** | Wpuszczone | Wpuszczone | Największa szansa, że marka będzie znana i cytowana |
| B) Tylko wyszukiwanie | Wpuszczone | Zablokowane | Cytowanie w wyszukiwaniu AI, bez użycia treści do trenowania |
| C) Zamknięta | Zablokowane | Zablokowane | Niewidoczność w wyszukiwaniu AI; odradzam |

**Rekomendacja: A** dla nowej marki. W każdej opcji panel kursu, lekcje i obszary prywatne pozostają zablokowane i nieindeksowane. Przy A i B w Search Console zostaje włączone (domyślne) ustawienie dla funkcji AI w wyszukiwarce. Zablokowanie Google-Extended nie wpływa na zwykłe wyniki Google.

---

## Załącznik A · G-01: nieaktualne fakty na stronie

**Skala:** w plikach strony i aplikacji jest około 50 plików z nieaktualnymi sformułowaniami (instruktor, asesor, „Competent”, weryfikacja online, sesje na żywo, kohorty, nauczyciele AI, „Speaking Studio”, rekrutacja, cena 1490 zł, 10 tygodni). Liczba jest przybliżona: część trafień to nazwy w kodzie albo ekrany po zalogowaniu.

**Poniżej:** najbardziej widoczne miejsca, czyli opis strony, nawigacja i FAQ. Proponowane teksty są po angielsku, bo taka jest strona. Zakładają **B-2 (a)** i model samoobsługowy z 28 listopada. Miejsca `[[OWNER: …]]` wymagają danych, których nie mam; nic nie zostało zgadnięte.

### Opis i dane strony

| Gdzie | Dziś | Propozycja |
|---|---|---|
| Opis strony (`site.description`) | “An independent international academy teaching medical public speaking and professional English communication to doctors and medical professionals whose first language is not English.” | “An independent online academy that teaches doctors and medical professionals who speak English as a second language to present, speak and answer questions with confidence at international meetings.” |
| Cena (`priceAmount: 1490`) i `Offer` w danych strukturalnych | 1490 PLN | Usunąć do czasu zatwierdzenia ceny |
| Opis kursu w danych strukturalnych | “A ten-week online programme … AI-assisted speaking practice and human-reviewed final assessment.” | “A self-paced online programme in medical public speaking for doctors and medical professionals who speak English as a second language: 12 modules, 30 lessons and 6 workshops.” |

### Nawigacja

| Dziś | Propozycja | Dlaczego |
|---|---|---|
| “AI Faculty” (`/ai-teachers`) | Ukryć | Brak AI na start (preferencja) |
| “Speaking Studio” (`/speaking-studio`) | Ukryć | Brak wbudowanego nagrywania na start (OD-W1-03) |
| “Faculty” (`/instructors`) | Ukryć | Brak instruktorów |
| “Founder” (`/founder`) | Ukryć do czasu zweryfikowanego opisu | Profil ma dziś tylko treści zastępcze |
| “Admissions”, “Apply to the Academy” | “Programme”, “Join the waitlist” | Samoobsługa: nie ma rekrutacji; zapis zależy od B-5 |

### FAQ

| Pytanie | Co jest dziś nieaktualne | Propozycja odpowiedzi |
|---|---|---|
| What level of English do I need? | “The initial diagnostic assessment helps us tailor your learning path” sugeruje pracę zespołu | Zostawić resztę; zdanie o diagnozie usunąć albo zastąpić, jeśli istnieje samodzielny test: `[[OWNER: is there a self-check at the start?]]` |
| How long does the programme take…? | Dziesięć tygodni, sesja grupowa na żywo | “The programme is self-paced: there are no cohorts or live sessions, so you start when you enrol and study around your clinical schedule. Expected total study time: [[OWNER: hours]].” |
| What exactly are the AI teachers? | Sześciu partnerów AI | Usunąć pytanie (przy B-2 a) |
| What human feedback is included? | Sesja z instruktorem, asesor | “The programme is fully self-guided. It does not include sessions with an instructor or an assessment by a person. Each task comes with published criteria so that you can check your own work.” |
| How am I assessed? | Trzy etapy oceny, ocena końcowa | “There is no graded assessment. You check each task against its published criteria. Your self-check is never presented as an assessment.” |
| What certificate will I receive? | Weryfikacja online, status „Competent”, instruktor | “Participants who complete [[OWNER: completion requirements]] receive a Certificate of Completion issued by The Medical Speaking Academy. It confirms that you completed the programme; it does not certify a level of competence. It is not a university qualification and carries no external accreditation or CME/CPD credit.” |
| How long will I have access…? | „Ten-week duration of your cohort” | “You have access for [[OWNER: access period]] from enrolment. The exact period is stated in the Terms and Conditions before you pay.” |
| Should I use real patient cases…? | Zasadniczo aktualne | “No. Never include identifiable patient information, images or confidential clinical data in your slides, notes or recordings. Use composite or fully anonymised cases and material you are permitted to share.” (Odwołanie do lekcji o studiach przypadku po jej zatwierdzeniu.) |
| Is my voice recording private? | Nagrania przechowywane przez Akademię i oglądane przez pracowników | “The programme does not record or upload your voice. You practise with your own device, and any recordings you make stay on it.” |

**Po zatwierdzeniu tekstów:** pełny przegląd pozostałych stron (strona główna, program, warsztaty, regulaminy), skan wyrenderowanych stron pod kątem starych sformułowań i dopiero potem zmiana w gałęzi (B-8 c).
