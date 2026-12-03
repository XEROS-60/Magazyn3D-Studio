# 🖨️ Magazyn 3D Studio

### Inteligentne zarządzanie filamentami, automatyzacja rozliczania wydruków i pełna kontrola nad magazynem druku 3D.

![Version](https://img.shields.io/badge/Version-10.5.1-blue)
![Platform](https://img.shields.io/badge/Platform-Windows%20x64-0078D6)
![Printer](https://img.shields.io/badge/Printer-Creality%20K1C-orange)
![Security](https://img.shields.io/badge/Security-Ed25519-green)
![Storage](https://img.shields.io/badge/Storage-Google%20Sheets-34A853)
![Updates](https://img.shields.io/badge/Updates-Automatic-brightgreen)
![Root](https://img.shields.io/badge/Root-Not%20required-green)

---

## 📖 O projekcie

**Magazyn 3D Studio** to aplikacja przeznaczona do kompleksowego zarządzania magazynem filamentów wykorzystywanych w druku 3D.

Projekt powstał w celu ograniczenia konieczności ręcznego kontrolowania ilości materiałów, prowadzenia osobnych notatek, obliczania kosztów wydruków oraz sprawdzania dostępności filamentów.

Program łączy aplikację komputerową Windows, arkusz Google Sheets, Google Apps Script oraz komunikację z drukarką 3D w sieci lokalnej.

Każdy użytkownik posiada własny, niezależny magazyn zapisany na swoim koncie Google. Dane nie są przechowywane w centralnej bazie danych autora programu.

Magazynem można zarządzać zarówno z aplikacji komputerowej, jak i z poziomu przeglądarki internetowej na komputerze lub telefonie.

Projekt jest rozwijany z naciskiem na:

- Automatyzację codziennych czynności.
- Dokładne rozliczanie zużycia materiałów.
- Bezpieczeństwo danych.
- Prostotę obsługi.
- Niezawodność synchronizacji.
- Ograniczenie ryzyka utraty danych.
- Niskie obciążenie komputera.
- Niezależność magazynu każdego użytkownika.
- Współpracę z fabrycznym oprogramowaniem drukarek 3D.

---

## 📥 Pobieranie

| Plik | Przeznaczenie | Odnośnik |
|---|---|---|
| Kreator pierwszej instalacji | Dla nowych użytkowników | [Pobierz kreator](https://github.com/XEROS-60/Magazyn3D-Studio/releases/download/v10.4.7/Magazyn3D_Dla_Uzytkownika_v10_4_7.zip) |
| Najnowsza wersja Studio | Aktualizacja istniejącej instalacji | [Pobierz Studio](https://github.com/XEROS-60/Magazyn3D-Studio/releases/latest) |
| Skrypt pierwszej konfiguracji do AppsScript | Przygotowanie nowego magazynu | [Pobierz AppsScript](https://github.com/XEROS-60/Magazyn3D-Studio/releases/download/v10.5.0/Magazyn3D_AppsScript_uniwersalny_10_5_0.gs) |
| Historia aktualizacji | Lista wszystkich wydań | [GitHub Releases](https://github.com/XEROS-60/Magazyn3D-Studio/releases) |

> **Instalujesz program po raz pierwszy?** Pobierz kompletny kreator pierwszej instalacji. Zawiera on pliki niezbędne do przygotowania własnego magazynu. Nie musisz samodzielnie pobierać wszystkich pozostałych elementów.

---

# ✨ Najważniejsze funkcje programu

## 📦 Zarządzanie magazynem filamentów

- Dodawanie nowych filamentów.
- Indywidualne identyfikatory materiałów.
- Rejestrowanie producenta filamentu.
- Rejestrowanie rodzaju materiału, np. PLA, PETG, ABS, ASA, TPU.
- Rejestrowanie koloru.
- Dodawanie zdjęć filamentów.
- Zapisywanie odnośników do produktów.
- Dodawanie własnych notatek.
- Kontrolowanie dostępnej masy materiału.
- Kontrolowanie liczby dostępnych szpul.
- Obsługa wielu szpul tego samego filamentu.
- Rejestrowanie dostaw materiałów.
- Rejestrowanie ręcznego zużycia.
- Inwentaryzacja magazynu.
- Korekty stanów magazynowych.
- Wycofywanie pustych szpul.
- Cofanie błędnych operacji magazynowych.
- Historia wszystkich zarejestrowanych operacji.
- Automatyczne przeliczanie stanów magazynowych.
- Wizualna prezentacja poziomu zapasu.
- Ostrzeżenia o niskim stanie materiału.

## 🧵 Wirtualny magazyn szpul

Program umożliwia kontrolowanie zapasu filamentu z uwzględnieniem liczby szpul oraz ilości materiału.

- Kontrola całkowitej masy dostępnego filamentu.
- Informacje o liczbie szpul.
- Rejestrowanie masy pustej szpuli.
- Kalibracja i inwentaryzacja materiałów.
- Możliwość ustalenia ilości pozostałego filamentu na podstawie ważenia.
- Kontrola dostępności materiału przed rozliczeniem wydruku.
- Ograniczenie ryzyka przekroczenia dostępnego zapasu.

## 🖨️ Integracja z drukarką 3D

Magazyn 3D Studio komunikuje się z kompatybilną drukarką przez sieć lokalną LAN.

- Pobieranie historii wydruków.
- Automatyczne wykrywanie nowych zadań.
- Wykrywanie aktywnego wydruku.
- Wykrywanie przygotowania i kalibracji drukarki.
- Odczytywanie nazwy pliku G-code.
- Odczytywanie identyfikatora zadania.
- Odczytywanie czasu drukowania.
- Odczytywanie planowanego zużycia materiału.
- Odczytywanie długości zużytego filamentu.
- Pobieranie dostępnych metadanych wydruku.
- Odczytywanie informacji o profilu filamentu z G-code.
- Odczytywanie dostępnych parametrów materiału.
- Przypisywanie filamentu przed zakończeniem wydruku.
- Możliwość zmiany przypisania podczas aktywnego zadania.
- Automatyczne wykrywanie zakończenia wydruku.
- Automatyczne dodawanie zakończonych zadań do kolejki rozliczeń.
- Diagnostyka połączenia na podstawie adresu IP drukarki.

Komunikacja wykorzystywana przez Studio służy do odczytu danych. Program nie wymaga modyfikowania oprogramowania drukarki ani uzyskiwania dostępu root.

## ⚡ Szybkie wykrywanie aktywnych wydruków

- Odczyt aktywnego zadania co 2 sekundy przy otwartym Studio.
- Odczyt aktywnego zadania co 10 sekund podczas pracy w zasobniku.
- Standardowe sprawdzanie historii co 10 sekund przy otwartym Studio.
- Przyspieszone sprawdzanie historii co 3 sekundy po wykryciu zakończenia wydruku.
- Niezależne odczytywanie danych drukarki bez oczekiwania na odpowiedź Google.
- Automatyczne odświeżanie kolejki oczekujących rozliczeń.

Rzeczywisty czas pojawienia się danych zależy od odpowiedzi drukarki, połączenia sieciowego oraz usług Google.

## 📋 Kolejka nierozliczonych wydruków

Nie musisz rozliczać każdego wydruku bezpośrednio po jego zakończeniu.

- Przechowywanie nierozliczonych zadań.
- Możliwość późniejszego przypisania filamentu.
- Możliwość rozliczenia wielu wydruków po zakończeniu pracy.
- Zachowanie zapisanej kolejki po ponownym uruchomieniu programu.
- Zachowanie kolejki podczas aktualizacji.
- Zapamiętywanie wcześniej przypisanych filamentów.
- Indywidualna identyfikacja każdego wydruku.
- Zabezpieczenie przed podwójnym rozliczeniem.
- Brak limitu 50 zadań dla zapisanych, nierozliczonych wydruków.

Samo przypisanie filamentu do aktywnego wydruku nie powoduje zmniejszenia zapasu magazynowego.

## 📊 Inteligentne rozliczanie zużycia

Program umożliwia porównanie dostępnych danych dotyczących zużycia materiału.

- Planowane zużycie według slicera.
- Planowana długość filamentu.
- Długość filamentu zgłoszona przez drukarkę.
- Obliczona masa materiału.
- Uwzględnianie średnicy filamentu.
- Uwzględnianie gęstości materiału.
- Różnica zużycia w gramach.
- Różnica zużycia w procentach.
- Ręczna korekta masy przed rozliczeniem.
- Zachowanie pierwotnych wartości odczytu.
- Rejestrowanie ostatecznej masy odjętej z magazynu.

### Przykład rozliczenia

| Parametr | Wartość |
|---|---:|
| Planowane zużycie według slicera | 21,80 g |
| Zużycie przeliczone z danych drukarki | 21,93 g |
| Różnica względem planu | +0,13 g |
| Różnica procentowa | +0,60% |
| Ręczna korekta użytkownika | +0,07 g |
| Ostateczna masa rozliczenia | 22,00 g |

Zużycie materiału przeliczone z danych drukarki jest wartością obliczeniową. Nie zastępuje fizycznego pomiaru materiału za pomocą wagi.

## 📈 Statystyki i historia zużycia

- Historia zużycia filamentów.
- Historia dostaw.
- Historia rozliczonych wydruków.
- Historia zmian cen.
- Historia korekt zużycia.
- Porównywanie planowanego i obliczonego zużycia materiału.
- Analiza wartości magazynu.
- Statystyki zużytych materiałów.
- Analiza kosztów filamentów.
- Informacje o odpadach materiałowych.
- Podsumowania stanów magazynowych.

## 💰 Ceny i koszty

- Rejestrowanie cen zakupu filamentów.
- Przeliczanie ceny materiału na kilogram.
- Obliczanie wartości dostępnego zapasu.
- Obliczanie kosztu zużytego materiału.
- Historia zmian cen.
- Zachowanie cen przypisanych do operacji.
- Kalkulator kosztów materiałowych wydruku.

## 🛒 Lista zakupów

- Informacje o filamentach wymagających uzupełnienia.
- Kontrola niskich stanów magazynowych.
- Identyfikacja materiałów z małym zapasem.
- Odnośniki do produktów.
- Możliwość planowania kolejnych zakupów.

Program nie składa automatycznie zamówień w sklepach internetowych.

## 📱 Kody QR

Każdy filament może posiadać indywidualny adres swojej karty magazynowej.

- Identyfikacja filamentu za pomocą kodu QR.
- Szybkie otwieranie karty materiału na telefonie.
- Możliwość przygotowania etykiet na szpule.
- Dostęp do formularzy magazynowych z przeglądarki.
- Rejestrowanie operacji bez konieczności uruchamiania komputera.

## 🔧 Przypomnienia konserwacyjne

- Rejestrowanie czynności konserwacyjnych.
- Przypomnienia o przeglądach drukarki.
- Kontrola zaplanowanych czynności serwisowych.
- Powiadomienia systemowe Windows.

---

# 🔄 Synchronizacja i ochrona danych offline

## Inteligentna synchronizacja FIFO

Program wykorzystuje uporządkowane kolejki FIFO – First In, First Out.

Oznacza to, że oczekujące wydruki są przetwarzane od najstarszego do najnowszego, natomiast zależne polecenia rozliczania i przypisywania filamentów są wykonywane w odpowiedniej kolejności.

### Przebieg synchronizacji

1. Pobranie informacji z drukarki.
2. Zapis danych na lokalnym dysku.
3. Wybranie najstarszego oczekującego wydruku.
4. Sprawdzenie, czy zadanie znajduje się już w Google Sheets.
5. Wysłanie pojedynczego zadania.
6. Oczekiwanie na odpowiedź serwera.
7. Ponowne odczytanie danych z magazynu.
8. Potwierdzenie prawidłowego zapisu.
9. Usunięcie potwierdzonego wpisu z lokalnej kolejki.
10. Przejście do następnego zadania.

W przypadku nieprawidłowego zapisu lub braku potwierdzenia program zatrzymuje przetwarzanie danej kolejki zamiast pomijać operację.

## 📴 Praca podczas braku internetu

W przypadku utraty połączenia z Google program przechowuje obsługiwane operacje synchronizatora lokalnie.

- Trwały zapis oczekujących wydruków.
- Trwały zapis oczekujących rozliczeń.
- Lokalne zapamiętywanie przypisań filamentów.
- Automatyczne ponawianie synchronizacji.
- Kontrola duplikatów po odzyskaniu połączenia.
- Zachowanie kolejki po restarcie komputera.
- Zachowanie ostatniego znanego stanu magazynowego.
- Podgląd kolejki offline w ustawieniach.
- Wyświetlanie ostatniego błędu synchronizacji.

Jeżeli komputer był wyłączony, program może uzupełnić brakujące zadania po ponownym uruchomieniu, o ile drukarka nadal przechowuje ich historię.

**Uwaga:** funkcje offline dotyczą obsługiwanych operacji aplikacji komputerowej. Formularze internetowe Google wymagają połączenia z internetem.

## 🔃 Automatyczne odświeżanie magazynu

Dane magazynowe są automatycznie odświeżane między innymi po:

- Rejestracji zużycia.
- Dodaniu dostawy.
- Dodaniu nowego filamentu.
- Zmianie ceny.
- Zmianie zdjęcia.
- Inwentaryzacji.
- Kalibracji szpuli.
- Wycofaniu pustej szpuli.
- Cofnięciu operacji.
- Rozliczeniu wydruku.
- Powrocie z formularza do głównego okna programu.
- Zakończeniu aktywnego wydruku.

Program informuje o trwającym odświeżaniu i nie wymaga ciągłego ręcznego przeładowywania interfejsu.

---

# 🖥️ Aplikacja komputerowa

Magazyn 3D Studio posiada własny interfejs graficzny przeznaczony dla systemu Windows.

- Nowoczesny interfejs wykorzystujący WebView2.
- Jasny i ciemny motyw.
- Ekran główny z podsumowaniem magazynu.
- Lista dostępnych filamentów.
- Sekcja wydruków i rozliczeń.
- Statystyki.
- Ustawienia programu.
- Diagnostyka połączenia.
- Podgląd kolejki offline.
- Powiadomienia systemowe.
- Praca w zasobniku Windows.
- Automatyczne uruchamianie synchronizatora.
- Możliwość działania bez otwartego głównego okna.
- Ograniczone wykorzystanie zasobów podczas pracy w tle.

Zamknięcie głównego okna nie musi oznaczać zatrzymania synchronizacji. Program może nadal działać w zasobniku systemowym.

---

# 🔐 Bezpieczeństwo

Bezpieczeństwo programu i danych użytkowników stanowi jeden z głównych elementów projektu.

## Bezpieczeństwo aktualizacji

- Podpisy cyfrowe Ed25519.
- Kontrola integralności plików SHA-256.
- Weryfikacja pobranych pakietów przed instalacją.
- Weryfikacja podpisu zaufanym kluczem publicznym wydawcy.
- Blokowanie nieprawidłowo podpisanych aktualizacji.
- Kontrola wersji aktualizacji.
- Zabezpieczenie przed automatyczną instalacją starszych wydań.
- Możliwość przywrócenia poprzedniej podpisanej wersji.
- Rejestr zdarzeń bezpieczeństwa.

Klucz prywatny służący do podpisywania aktualizacji nie jest dołączany do programu użytkowego.

## Bezpieczeństwo lokalnych danych

- Przechowywanie tokenu synchronizatora przy użyciu Windows DPAPI.
- Kontrola integralności zainstalowanych plików.
- Ochrona konfiguracji podczas aktualizacji.
- Zachowanie kolejki offline podczas wymiany wersji.
- Ograniczenie niepotrzebnych uprawnień interfejsu.
- Zabezpieczenia przed niepożądanym wykonywaniem kodu w interfejsie.
- Zabezpieczenia przed wprowadzaniem niebezpiecznych formuł do arkusza.

## Indywidualny dostęp do magazynu

Każdy użytkownik posiada:

- Własne konto Google.
- Własny arkusz magazynowy.
- Własny projekt Apps Script.
- Własny adres aplikacji internetowej.
- Indywidualny kod logowania do magazynu.
- Indywidualny token synchronizatora.
- Własne dane magazynowe.
- Własne kopie zapasowe.

Hasło do konta Google nie jest wymagane przez aplikację Studio. Logowanie do Google odbywa się bezpośrednio na stronach Google.

---

# 🔔 Automatyczne aktualizacje

Program korzysta z publicznych wydań dostępnych w repozytorium GitHub:

https://github.com/XEROS-60/Magazyn3D-Studio

Użytkownik nie musi posiadać konta GitHub ani generować tokenu dostępu.

### Proces aktualizacji

1. Program sprawdza dostępność najnowszego wydania.
2. Porównuje numer wersji z zainstalowanym programem.
3. Pobiera archiwum aktualizacji.
4. Pobiera odpowiadający mu podpis cyfrowy.
5. Weryfikuje podpis Ed25519.
6. Sprawdza integralność pakietu.
7. Wyświetla użytkownikowi potwierdzenie instalacji.
8. Po uzyskaniu zgody zamyka procesy Studio.
9. Instaluje nową wersję.
10. Zachowuje ustawienia i dane użytkownika.
11. Usuwa zbędne pliki poprzedniej wersji.
12. Zachowuje jedną kopię awaryjną.
13. Ponownie uruchamia program.

Automatyczne sprawdzanie dostępności aktualizacji odbywa się co 6 godzin.

Aktualizację można również sprawdzić ręcznie w ustawieniach Studio.

**Ważne:** aktualizacje Apps Script wykonywane są osobno. Jeżeli nowe wydanie wymaga zmiany skryptu Google, informacja o tym znajduje się w opisie wydania.

---

# ☁️ Integracja z Google Sheets

Google Sheets pełni funkcję indywidualnej bazy danych magazynu.

Dzięki temu użytkownik może uzyskać dostęp do swoich danych również bez aplikacji komputerowej.

Kreator pierwszej instalacji oraz skrypt inicjalizacyjny pomagają przygotować potrzebną strukturę arkusza.

| Zakładka | Przeznaczenie |
|---|---|
| Podsumowanie | Ogólny stan magazynu |
| Magazyn | Lista filamentów i dostępne zapasy |
| Zużycie | Historia operacji magazynowych |
| Kody QR | Indywidualne adresy kart filamentów |
| Ustawienia | Konfiguracja magazynu |
| Lista zakupów | Materiały wymagające uzupełnienia |
| Historia cen | Rejestr zmian cen |
| Statystyki | Podsumowania zużycia i kosztów |
| Kalkulator wydruku | Obliczenia kosztów materiałowych |
| Wydruki K1C | Historia wydruków i rozliczeń |
| Wydruki testowe | Oddzielna historia testowa |
| Środowisko testowe | Izolowane środowisko testowe |
| Bezpieczeństwo | Rejestr zdarzeń bezpieczeństwa |

Nie trzeba samodzielnie tworzyć wszystkich zakładek ani wprowadzać formuł. Przygotowuje je skrypt pierwszej konfiguracji.

---

# 🖨️ Kompatybilność drukarek

| Drukarka / producent | Status |
|---|---|
| Creality K1C 2025 | Główna drukarka wykorzystywana podczas rozwoju projektu |
| Pozostałe modele Creality K1C | Wymagają potwierdzenia zgodności API |
| Creality K1 | Do weryfikacji |
| Creality K1 Max | Do weryfikacji |
| Inne drukarki Creality | Planowana diagnostyka kompatybilności |
| Bambu Lab | Brak dedykowanej integracji |
| Prusa | Brak dedykowanej integracji |
| Anycubic | Brak dedykowanej integracji |
| Elegoo | Brak dedykowanej integracji |
| Sovol | Brak dedykowanej integracji |

Docelowym kierunkiem rozwoju jest współpraca z drukarkami korzystającymi z oryginalnego oprogramowania producenta.

Projekt nie zakłada konieczności rootowania urządzenia ani instalowania zmodyfikowanego firmware.

Możliwość integracji zależy od zakresu danych udostępnianych przez drukarkę w sieci lokalnej.

Obecna wersja obsługuje jedną skonfigurowaną drukarkę.

---

# 💻 Wymagania systemowe

Do korzystania z programu potrzebne są:

- System Windows 10 lub Windows 11 w wersji 64-bitowej.
- Microsoft Edge WebView2 Runtime.
- Windows PowerShell.
- Dostęp do internetu.
- Konto Google.
- Dostęp do Google Sheets.
- Dostęp do Google Apps Script.
- Kompatybilna drukarka 3D w sieci lokalnej, jeżeli użytkownik chce korzystać z automatycznego importu wydruków.
- Adres IP drukarki.

Do prowadzenia magazynu nie jest wymagany zakup pakietu Microsoft Office ani instalacja programu Microsoft Excel.

Nie jest również wymagane konto GitHub.

---

# 🚀 Instalacja od podstaw – poradnik krok po kroku

Poniższy poradnik przeznaczony jest dla osób, które nigdy wcześniej nie korzystały z Google Sheets ani Google Apps Script.

Nie jest wymagana znajomość programowania.

## Krok 1. Pobranie kreatora instalacji

1. Pobierz [Kreator pierwszej instalacji](LINK_DO_KREATORA).
2. Zapisz pobrany plik ZIP na komputerze.
3. Kliknij archiwum prawym przyciskiem myszy.
4. Wybierz „Wyodrębnij wszystkie”.
5. Wskaż folder, do którego chcesz wypakować pliki.
6. Otwórz wypakowany folder.
7. Uruchom plik `START.vbs`.
8. Poczekaj na otwarcie graficznego kreatora.
9. Postępuj zgodnie z instrukcjami wyświetlanymi na ekranie.

Nie uruchamiaj kreatora bezpośrednio z wnętrza archiwum ZIP.

Kreator sprawdzi przygotowany pakiet instalacyjny oraz jego podpis cyfrowy.

## Krok 2. Utworzenie konta Google

Jeżeli posiadasz już konto Gmail, możesz wykorzystać dotychczasowe konto.

Jeżeli nie masz konta Google:

1. Otwórz stronę https://accounts.google.com/signup
2. Wybierz utworzenie konta osobistego.
3. Wprowadź wymagane dane.
4. Wybierz nazwę użytkownika.
5. Ustaw bezpieczne hasło.
6. Wykonaj wymagane czynności weryfikacyjne.
7. Zaakceptuj warunki Google.
8. Zaloguj się na utworzone konto.

Zalecane jest włączenie weryfikacji dwuetapowej.

Możesz również utworzyć osobne konto Google przeznaczone wyłącznie do prowadzenia magazynu filamentów.

Zapamiętaj, z którego konta korzystasz podczas konfiguracji. Wszystkie kolejne czynności wykonuj na tym samym koncie.

## Krok 3. Utworzenie arkusza magazynowego

1. Otwórz stronę https://sheets.google.com
2. Zaloguj się na swoje konto Google.
3. Kliknij „Pusty arkusz kalkulacyjny”.
4. Kliknij nazwę dokumentu w lewym górnym rogu.
5. Zmień nazwę na:

   `MAGAZYN FILAMENTÓW 3D`

6. Pozostaw arkusz otwarty.
7. W menu wybierz „Plik”, a następnie „Ustawienia”.
8. Dla polskiej konfiguracji ustaw lokalizację na Polskę.
9. Ustaw odpowiednią strefę czasową, np. Warszawa.
10. Zapisz ustawienia.

Nie musisz wpisywać danych ani tworzyć dodatkowych zakładek. Zostaną przygotowane automatycznie.

## Krok 4. Przygotowanie Google Apps Script

Apps Script to usługa Google odpowiedzialna za komunikację pomiędzy magazynem, formularzami internetowymi i aplikacją Studio.

1. W utworzonym arkuszu kliknij „Rozszerzenia”.
2. Wybierz „Apps Script”.
3. Poczekaj na otwarcie edytora w nowej karcie przeglądarki.
4. Zmień nazwę projektu na `Magazyn 3D Studio`.
5. Otwórz domyślny plik skryptu, zwykle nazwany `Kod.gs` lub `Code.gs`.
6. Usuń przykładową zawartość.
7. Wróć do kreatora instalacji.
8. Użyj przycisku kopiowania głównego kodu Apps Script.
9. Wróć do edytora Google.
10. Wklej skopiowany kod.
11. Zapisz projekt.

Jeżeli konfigurujesz magazyn ręcznie, użyj pliku:

[Uniwersalny Apps Script](LINK_DO_APPS_SCRIPT)

Nie korzystaj z kodu zawierającego identyfikator arkusza innego użytkownika.

## Krok 5. Dodanie skryptu pierwszej konfiguracji

1. W edytorze Apps Script kliknij symbol „+” obok listy plików.
2. Wybierz „Skrypt”.
3. Nazwij nowy plik `Start`.
4. Otwórz utworzony plik `Start.gs`.
5. Skopiuj kod instalacyjny z kreatora.
6. Wklej kod do pliku.
7. Zapisz projekt.
8. W górnej części edytora rozwiń listę dostępnych funkcji.
9. Wybierz funkcję instalacyjną wskazaną przez kreator.
10. Kliknij „Uruchom”.

Alternatywnie kod pierwszej konfiguracji można pobrać tutaj:

[Skrypt Start.gs](LINK_DO_START_GS)

## Krok 6. Autoryzacja uprawnień Google

Podczas pierwszego uruchomienia skryptu Google może poprosić o przyznanie uprawnień.

1. Kliknij przycisk umożliwiający sprawdzenie uprawnień.
2. Wybierz konto Google, na którym tworzysz magazyn.
3. Zapoznaj się z wymaganymi uprawnieniami.
4. Jeżeli pojawi się informacja o niezweryfikowanej aplikacji, upewnij się, że jest to projekt utworzony przez Ciebie z zaufanego kodu.
5. W razie potrzeby wybierz „Zaawansowane”.
6. Przejdź do własnego projektu Apps Script.
7. Zaakceptuj wymagane uprawnienia, jeżeli rozumiesz ich zakres.
8. Wróć do edytora.
9. Jeżeli będzie to konieczne, ponownie uruchom funkcję instalacyjną.

Skrypt potrzebuje odpowiednich uprawnień do przygotowania arkusza, zapisywania danych i tworzenia kopii zapasowych.

Nie zatwierdzaj uprawnień dla przypadkowych lub nieznanych projektów.

## Krok 7. Automatyczne przygotowanie magazynu

Po wykonaniu skryptu instalacyjnego zostaną przygotowane elementy magazynu, między innymi:

- Zakładki arkusza.
- Nagłówki tabel.
- Formuły.
- Ustawienia magazynu.
- Indywidualna konfiguracja.
- Klucze dostępu.
- Elementy odpowiedzialne za bezpieczeństwo.

Po zakończeniu instalacji sprawdź swój arkusz Google. Powinny pojawić się w nim nowe zakładki.

Nie uruchamiaj ponownie pierwszej konfiguracji działającego magazynu bez wyraźnej potrzeby.

## Krok 8. Zapisanie indywidualnych kluczy

Podczas pierwszej konfiguracji zostaną wygenerowane dwa ważne klucze.

| Klucz | Przeznaczenie |
|---|---|
| Kod dostępu do magazynu | Logowanie do formularzy i aplikacji internetowej |
| Token synchronizatora | Komunikacja aplikacji Windows z magazynem Google |

1. Skopiuj kod dostępu do magazynu.
2. Zapisz go w bezpiecznym miejscu.
3. Skopiuj token synchronizatora.
4. Zapisz go w bezpiecznym miejscu.
5. Nie udostępniaj żadnego z tych kluczy innym osobom.

Najlepiej wykorzystać menedżer haseł.

### ⚠️ Co zrobić, jeżeli okno z kluczami zniknęło?

Google może przełączyć Cię do arkusza lub innej karty przeglądarki. Możesz również przypadkowo zamknąć okno zawierające wygenerowane klucze.

W takim przypadku:

1. Otwórz ponownie swój arkusz Google.
2. Kliknij „Rozszerzenia”.
3. Wybierz „Apps Script”.
4. Rozwiń listę funkcji w górnej części edytora.
5. Wybierz funkcję `odzyskajKlucze`.
6. Kliknij „Uruchom”.
7. Odczytaj nowo wygenerowane klucze.
8. Zapisz oba klucze w bezpiecznym miejscu.

Funkcja odzyskiwania podczas pierwszej konfiguracji generuje nowe klucze i unieważnia poprzednie.

**Nie usuwaj pliku Start.gs, dopóki nie zapiszesz obu kluczy.**

## Krok 9. Usunięcie tymczasowego skryptu instalacyjnego

Po zapisaniu kluczy:

1. Wróć do edytora Apps Script.
2. Znajdź plik `Start.gs`.
3. Kliknij menu znajdujące się obok jego nazwy.
4. Wybierz „Usuń”.
5. Potwierdź usunięcie pliku.
6. Zapisz projekt.

Nie usuwaj głównego skryptu magazynu.

Usunięcie tymczasowego skryptu instalacyjnego jest ważne ze względów bezpieczeństwa. Funkcje pierwszej konfiguracji nie powinny być dostępne w publicznie wdrożonej aplikacji internetowej.

## Krok 10. Wdrożenie aplikacji internetowej

1. W edytorze Apps Script kliknij przycisk „Wdróż”.
2. Wybierz „Nowe wdrożenie”.
3. Otwórz wybór typu wdrożenia.
4. Wybierz „Aplikacja internetowa”.
5. W polu opisu wpisz `Magazyn 3D Studio`.
6. W ustawieniu wykonywania aplikacji wybierz swoje konto – „Ja”.
7. W ustawieniu dostępu wybierz „Każdy”, jeżeli wymaga tego konfiguracja synchronizatora wskazana przez kreator.
8. Kliknij „Wdróż”.
9. W razie potrzeby zatwierdź uprawnienia.
10. Skopiuj adres URL aplikacji internetowej.

Adres będzie miał postać zbliżoną do:

`https://script.google.com/macros/s/TWOJ_INDYWIDUALNY_IDENTYFIKATOR/exec`

Każdy użytkownik otrzyma inny adres.

Do konfiguracji Studio użyj adresu kończącego się na `/exec`, a nie adresu edytora Apps Script ani adresu testowego `/dev`.

**Ważne:** ustawienie dostępu „Każdy” umożliwia wywołanie aplikacji internetowej przez osoby posiadające adres. Dlatego należy używać wyłącznie skryptu z działającą kontrolą dostępu, indywidualnymi kluczami i zabezpieczonymi funkcjami. Nie oznacza to konieczności publicznego udostępniania samego arkusza Google.

## Krok 11. Sprawdzenie aplikacji internetowej

1. Otwórz nową kartę przeglądarki.
2. Wklej skopiowany adres aplikacji internetowej.
3. Sprawdź, czy pojawił się ekran logowania.
4. Wprowadź swój indywidualny kod dostępu.
5. Sprawdź, czy możesz otworzyć menu magazynu.
6. Otwórz dodatkowo okno incognito.
7. Ponownie wklej adres magazynu.
8. Sprawdź, czy dostęp do danych wymaga podania kodu.

Jeżeli magazyn pokazuje dane bez logowania w nowej sesji, nie kontynuuj konfiguracji, dopóki nie sprawdzisz zabezpieczeń.

## Krok 12. Połączenie kreatora z magazynem

1. Wróć do graficznego kreatora.
2. Wklej indywidualny adres aplikacji internetowej.
3. Wprowadź token synchronizatora.
4. Uruchom sprawdzanie połączenia.
5. Poczekaj na odpowiedź Google.
6. Upewnij się, że połączenie zostało potwierdzone.

Kreator sprawdzi komunikację z magazynem przy wykorzystaniu rzeczywistego adresu oraz tokenu.

Nie wpisuj tutaj hasła do Gmaila ani kodu logowania do formularzy, jeżeli kreator prosi o token synchronizatora.

## Krok 13. Ustalenie adresu IP drukarki

Drukarka i komputer powinny znajdować się w tej samej dostępnej sieci lokalnej.

1. Włącz drukarkę.
2. Otwórz ustawienia sieciowe na ekranie drukarki.
3. Znajdź jej aktualny adres IP.
4. Zapisz adres.

Przykładowy adres:

`192.168.1.100`

Adres IP Twojej drukarki może być inny.

W razie potrzeby można również sprawdzić listę urządzeń połączonych z routerem.

Zalecane jest ustawienie rezerwacji adresu IP drukarki w routerze, aby po ponownym uruchomieniu urządzenia jego adres nie zmieniał się.

## Krok 14. Konfiguracja drukarki

1. Wróć do kreatora.
2. Wprowadź adres IP drukarki.
3. Uruchom sprawdzanie połączenia.
4. Poczekaj na próbę odczytu danych urządzenia.
5. Sprawdź dostępność historii wydruków.
6. Jeżeli drukarka jest zgodna, przejdź dalej.

W przypadku problemów sprawdź:

- Czy drukarka jest włączona.
- Czy adres IP jest prawidłowy.
- Czy komputer i drukarka znajdują się w tej samej sieci.
- Czy router nie izoluje urządzeń.
- Czy fabryczne oprogramowanie drukarki udostępnia wymagane dane.

Nie przekierowuj portów drukarki do internetu i nie wyłączaj zabezpieczeń urządzenia tylko po to, aby uzyskać połączenie.

## Krok 15. Instalacja Magazyn 3D Studio

1. Przejdź do etapu instalacji w kreatorze.
2. Potwierdź przygotowaną konfigurację.
3. Zezwól na instalację potrzebnych składników, jeżeli pojawi się odpowiedni komunikat.
4. Poczekaj na sprawdzenie podpisu pakietu.
5. Poczekaj na zakończenie instalacji.
6. Uruchom Magazyn 3D Studio.

Kreator przygotuje lokalną konfigurację, pliki programu, wymagane składniki oraz skróty umożliwiające jego uruchamianie.

Jeżeli na komputerze brakuje WebView2, może być konieczna instalacja oficjalnego środowiska Microsoft:

https://developer.microsoft.com/microsoft-edge/webview2/

## Krok 16. Dodanie pierwszego filamentu

1. Uruchom Studio.
2. Otwórz funkcję dodawania nowego filamentu.
3. Wprowadź nazwę materiału.
4. Wybierz lub wpisz jego rodzaj.
5. Podaj producenta.
6. Wprowadź kolor.
7. Podaj ilość dostępnego materiału.
8. Wprowadź liczbę szpul zgodnie z formularzem.
9. Uzupełnij cenę zakupu, jeżeli ją znasz.
10. Opcjonalnie dodaj zdjęcie, odnośnik do produktu i notatki.
11. Zapisz filament.
12. Wróć do głównego okna Studio.
13. Sprawdź, czy nowy materiał pojawił się w magazynie.

Nie wpisuj masy opakowania lub pustej szpuli jako masy dostępnego filamentu.

## Krok 17. Pierwszy wydruk i rozliczenie materiału

1. Przygotuj wydruk w swoim slicerze.
2. Wyślij zadanie do drukarki.
3. Uruchom drukowanie.
4. Otwórz Magazyn 3D Studio.
5. Poczekaj na wykrycie aktywnego zadania.
6. Wybierz filament używany podczas wydruku.
7. Zapisz przypisanie.
8. Poczekaj na zakończenie drukowania.
9. Otwórz sekcję „Wydruki / rozliczenia”.
10. Wybierz zakończony wydruk.
11. Sprawdź planowane zużycie materiału.
12. Sprawdź zużycie przeliczone z danych drukarki.
13. W razie potrzeby wprowadź ręczną korektę.
14. Potwierdź rozliczenie.
15. Sprawdź zaktualizowany stan magazynowy.

Jeżeli nie przypiszesz filamentu podczas drukowania, możesz wykonać tę czynność później w kolejce nierozliczonych zadań.

## Krok 18. Zakończenie konfiguracji

Gratulacje! Twój indywidualny magazyn filamentów jest gotowy do pracy.

Od tej chwili możesz:

- Dodawać nowe materiały.
- Rejestrować dostawy.
- Rozliczać wydruki.
- Kontrolować zapas filamentów.
- Analizować koszty.
- Korzystać z magazynu przez telefon.
- Korzystać z powiadomień Windows.
- Pobierać podpisane aktualizacje programu.

---

# 🔑 Odzyskiwanie kodu logowania

Jeżeli zapomnisz kodu dostępu do aplikacji internetowej, nie musisz tworzyć magazynu od początku.

W aplikacji Studio dostępna jest instrukcja odzyskiwania kodu.

1. Uruchom Studio.
2. Otwórz ustawienia bezpieczeństwa.
3. Wybierz opcję „Odzyskaj kod”.
4. Postępuj zgodnie z wyświetloną instrukcją.
5. Otwórz własny arkusz Google.
6. Przejdź do „Rozszerzenia → Apps Script”.
7. Dodaj tymczasowy skrypt odzyskiwania.
8. Wklej kod wskazany przez program.
9. Zapisz projekt.
10. Uruchom funkcję odzyskiwania.
11. Zapisz nowo wygenerowany kod.
12. Usuń tymczasowy skrypt odzyskiwania.
13. Ponownie zapisz projekt.

Nie wdrażaj tymczasowego skryptu odzyskiwania jako publicznej aplikacji internetowej.

Procedura powoduje wygenerowanie nowego kodu dostępu oraz unieważnienie poprzedniego kodu i sesji logowania.

Token synchronizatora pozostaje bez zmian podczas standardowej procedury odzyskiwania samego kodu logowania.

Dodatkowe materiały:

[Instrukcja odzyskiwania kodu](LINK_DO_ODZYSKIWANIA)

---

# 🔄 Aktualizacja Apps Script

Niektóre wydania Studio wymagają również aktualizacji kodu Google Apps Script.

Informacja o wymaganej aktualizacji zawsze powinna znajdować się w opisie konkretnego wydania.

### Jak zaktualizować Apps Script?

1. Otwórz swój arkusz magazynowy.
2. Kliknij „Rozszerzenia”.
3. Wybierz „Apps Script”.
4. Wykonaj kopię zapasową obecnego kodu.
5. Pobierz odpowiednią wersję Apps Script.
6. Otwórz główny plik skryptu.
7. Zastąp jego zawartość nowym kodem, zachowując indywidualną konfigurację magazynu zgodnie z instrukcją wydania.
8. Zapisz projekt.
9. Kliknij „Wdróż”.
10. Wybierz „Zarządzaj wdrożeniami”.
11. Wybierz aktualnie używane wdrożenie.
12. Kliknij ikonę edycji.
13. W polu wersji wybierz „Nowa wersja”.
14. Kliknij „Wdróż”.
15. Sprawdź działanie dotychczasowego adresu aplikacji internetowej.
16. Sprawdź logowanie i synchronizację w Studio.

Nie twórz nowego magazynu i nie uruchamiaj ponownie skryptu pierwszej konfiguracji.

Aktualizacja istniejącego wdrożenia pozwala zachować dotychczasowy adres aplikacji internetowej.

**Aktualny Apps Script:** 10.5.0

[Pobierz Apps Script](LINK_DO_APPS_SCRIPT)

---

# 🛠️ Menu serwisowe

Program zawiera jeden zbiorczy plik `SERWIS.cmd`.

Umożliwia on wykonywanie czynności technicznych bez konieczności korzystania z wielu osobnych plików.

Dostępne funkcje:

1. Instalacja lub aktualizacja z podpisanego ZIP.
2. Uruchomienie Studio.
3. Ręczne sprawdzenie aktualizacji GitHub.
4. Sprawdzenie statusu aktualizacji i integralności.
5. Diagnostyka głównego okna.
6. Otwarcie folderu logów i danych.
7. Zmiana tokenu synchronizatora.
8. Przywrócenie poprzedniej podpisanej wersji.
9. Odinstalowanie programu z zachowaniem danych.
10. Odinstalowanie programu wraz ze wszystkimi lokalnymi danymi.
11. Instrukcja usunięcia magazynu Google.

Głównym plikiem uruchamiającym aplikację jest `Magazyn3D.exe`.

Pozostałe pliki techniczne umieszczone są w podfolderze `system`.

---

# 🗑️ Odinstalowanie programu

## Odinstalowanie z zachowaniem danych

1. Otwórz `SERWIS.cmd`.
2. Wybierz opcję odinstalowania z zachowaniem danych.
3. Potwierdź operację.

Program usunie składniki aplikacji, pozostawiając dane przeznaczone do ewentualnej ponownej instalacji.

## Całkowite odinstalowanie

1. Otwórz `SERWIS.cmd`.
2. Wybierz opcję usunięcia programu i wszystkich lokalnych danych.
3. Przeczytaj ostrzeżenie.
4. Wpisz wymagane potwierdzenie.
5. Potwierdź operację w dodatkowym oknie Windows.

Usuwane są między innymi:

- Zainstalowane pliki programu.
- Lokalne ustawienia.
- Lokalne tokeny.
- Sesje logowania.
- Kolejki synchronizacji.
- Pamięć podręczna.
- Logi.
- Kopie poprzednich wersji.
- Skróty utworzone przez program.
- Mechanizmy automatycznego uruchamiania.

Operacja nie usuwa automatycznie dokumentów zapisanych ręcznie poza katalogiem aplikacji ani współdzielonych bibliotek systemowych.

Przed usunięciem danych upewnij się, że kolejka offline jest pusta.

## Usunięcie magazynu z konta Google

Jeżeli chcesz również usunąć swój magazyn internetowy:

1. Wykonaj kopię danych, jeżeli chcesz je zachować.
2. Otwórz arkusz Google.
3. Przejdź do Apps Script.
4. Usuń wyzwalacze utworzone na potrzeby magazynu.
5. Zarchiwizuj aktywne wdrożenia aplikacji internetowej.
6. Usuń projekt Apps Script zgodnie z instrukcją serwisową.
7. Usuń arkusz magazynowy.
8. Usuń powiązany folder kopii zapasowych.
9. W razie potrzeby usuń uprawnienia aplikacji na koncie Google.
10. Jeżeli chcesz trwale usunąć pliki, usuń odpowiednie elementy z kosza Google Drive.
11. Usuń ręcznie pobrane instalatory, archiwa i zapisane eksporty.

Nie usuwaj innych dokumentów ani całego konta Google, jeżeli wykorzystujesz je również do innych celów.

---

# ❓ Najczęściej zadawane pytania – FAQ

### Czy muszę znać się na programowaniu?

Nie. Kreator prowadzi użytkownika przez proces konfiguracji, wyjaśniając poszczególne czynności.

### Czy potrzebuję Microsoft Excel?

Nie. Magazyn wykorzystuje Google Sheets.

### Czy muszę założyć nowe konto Gmail?

Nie. Możesz użyć istniejącego konta Google lub utworzyć osobne konto przeznaczone do magazynu.

### Czy muszę mieć konto GitHub?

Nie. Aktualizacje programu pobierane są z publicznego repozytorium.

### Czy muszę rootować drukarkę?

Nie. Projekt zakłada korzystanie z danych udostępnianych przez fabryczne oprogramowanie kompatybilnych drukarek.

### Czy program obsługuje wszystkie drukarki 3D?

Nie. Obecnie główną platformą rozwojową jest Creality K1C 2025. Obsługa innych modeli wymaga sprawdzenia dostępnych interfejsów komunikacyjnych.

### Czy program musi być cały czas otwarty?

Nie. Może działać w zasobniku systemowym Windows.

### Czy mogę wyłączyć komputer podczas drukowania?

Tak. Po ponownym uruchomieniu Studio może pobrać brakujące wydruki z historii drukarki, o ile nadal są w niej dostępne.

### Co się stanie, gdy zabraknie internetu?

Obsługiwane operacje synchronizatora zostaną zapisane lokalnie i przesłane po odzyskaniu połączenia.

### Czy mogę rozliczyć kilkanaście wydruków jednocześnie w późniejszym terminie?

Tak. Zapisane nierozliczone wydruki pozostają w kolejce do czasu ich rozliczenia.

### Czy przypisanie filamentu zmniejsza stan magazynowy?

Nie. Stan magazynowy zmniejszany jest po potwierdzonym rozliczeniu wydruku.

### Czy mogę zmienić obliczone zużycie materiału?

Tak. Program umożliwia ręczną korektę masy przed rozliczeniem.

### Czy aktualizacja usunie moje dane?

Standardowa aktualizacja została zaprojektowana tak, aby zachowywać konfigurację, tokeny, kolejki i dane użytkownika.

### Czy autor programu widzi mój magazyn?

Program nie korzysta z centralnej bazy danych autora. Magazyn znajduje się na indywidualnym koncie Google użytkownika. Nie udostępniaj swojego arkusza ani kluczy osobom, które nie powinny posiadać dostępu.

### Czy można odzyskać zapomniany kod logowania?

Tak. Właściciel magazynu może wygenerować nowy kod dostępu za pomocą odpowiedniej procedury w Apps Script.

### Czy aktualizacje są podpisywane cyfrowo?

Tak. Program wykorzystuje podpisy Ed25519 oraz kontrolę integralności SHA-256. Podpis aktualizacji nie jest jednak tym samym co podpis Authenticode pliku EXE rozpoznawany przez Windows.

---

# 🔧 Rozwiązywanie problemów

| Problem | Zalecane rozwiązanie |
|---|---|
| Brak połączenia z drukarką | Sprawdź adres IP i dostępność drukarki w LAN |
| Brak aktywnego wydruku | Sprawdź komunikację z drukarką oraz odśwież dane |
| Wydruk nie pojawia się w kolejce | Sprawdź historię drukarki, kolejkę offline i status Google |
| Nieprawidłowy token | Sprawdź token synchronizatora w konfiguracji |
| Błąd komunikacji z Google | Sprawdź internet i adres wdrożenia Apps Script |
| Brak aktualizacji magazynu | Sprawdź kolejkę offline i ostatni błąd synchronizacji |
| Problem z otwieraniem programu | Uruchom diagnostykę okna przez SERWIS.cmd |
| Brak WebView2 | Zainstaluj oficjalny Microsoft Edge WebView2 Runtime |
| Nieprawidłowy podpis aktualizacji | Nie instaluj paczki. Pobierz oficjalne wydanie |
| Zapomniany kod dostępu | Skorzystaj z procedury odzyskiwania kodu |
| Błąd po aktualizacji | Sprawdź logi i w razie potrzeby przywróć poprzednią podpisaną wersję |

---

# 🏗️ Architektura projektu

Projekt wykorzystuje następujące technologie:

| Technologia | Zastosowanie |
|---|---|
| Go | Główna logika, aktualizator, komunikacja i zabezpieczenia |
| PowerShell | Wybrane funkcje Windows i synchronizatora |
| HTML | Struktura interfejsu |
| CSS | Wygląd aplikacji |
| JavaScript | Interaktywność interfejsu |
| Microsoft WebView2 | Wyświetlanie interfejsu desktopowego |
| Google Apps Script | Obsługa magazynu i aplikacji internetowej |
| Google Sheets | Indywidualna baza danych |
| JSON | Wymiana danych i kolejki lokalne |
| Ed25519 | Podpisy cyfrowe aktualizacji |
| SHA-256 | Weryfikacja integralności plików |
| Windows DPAPI | Ochrona lokalnie przechowywanych tokenów |
| GitHub Releases | Dystrybucja aktualizacji |

### Schemat komunikacji

Drukarka 3D → Sieć lokalna LAN → Magazyn 3D Studio → Lokalna kolejka FIFO → Google Apps Script → Google Sheets

Telefon lub przeglądarka → Aplikacja internetowa → Google Apps Script → Google Sheets

GitHub Releases → Weryfikacja podpisu → Aktualizator Studio → Instalacja nowej wersji

---

# 🗺️ Plan dalszego rozwoju

Projekt jest stale rozwijany.

Planowane kierunki rozwoju obejmują:

- Rozszerzenie kompatybilności z fabrycznym oprogramowaniem drukarek.
- Identyfikację drukarek na podstawie adresu IP.
- Automatyczne wyszukiwanie kompatybilnych urządzeń w sieci lokalnej.
- Rozbudowę diagnostyki połączenia.
- Dalsze usprawnienia synchronizacji.
- Rozbudowę obsługi konfliktów kolejki offline.
- Dodatkowe statystyki materiałowe.
- Optymalizację wydajności aplikacji.
- Dalsze przenoszenie logiki do skompilowanego pliku EXE.
- Udoskonalanie graficznego kreatora.
- Rozbudowę zabezpieczeń.
- Poprawki zgłaszane przez użytkowników.

Funkcje planowane nie stanowią deklaracji ich dostępności w obecnej wersji.

---

# 🐛 Zgłaszanie błędów i propozycji

Jeżeli zauważysz błąd lub masz pomysł na nową funkcję, możesz zgłosić go w repozytorium projektu:

[GitHub Issues – zgłoszenia i propozycje](https://github.com/XEROS-60/Magazyn3D-Studio/issues)

Podczas zgłaszania problemu podaj:

- Wersję Magazyn 3D Studio.
- Wersję Apps Script.
- Wersję systemu Windows.
- Model drukarki.
- Wersję oprogramowania drukarki.
- Opis problemu.
- Kolejność czynności prowadzących do błędu.
- Oczekiwane zachowanie programu.
- Zrzut ekranu, jeżeli jest pomocny.
- Odpowiedni fragment logu po usunięciu prywatnych danych.

**Nigdy nie publikuj tokenów synchronizatora, kodów logowania, haseł, kluczy prywatnych ani innych poufnych informacji.**

---

# 📌 Aktualne informacje o projekcie

| Informacja | Wartość |
|---|---|
| Nazwa | Magazyn 3D Studio |
| Aktualna wersja Studio | 10.5.1 |
| Aktualna wersja Apps Script | 10.5.0 |
| Platforma | Windows x64 |
| Język interfejsu | Polski |
| Główna obsługiwana drukarka | Creality K1C 2025 |
| Baza danych | Google Sheets |
| Aktualizacje | GitHub Releases |
| Podpis aktualizacji | Ed25519 |
| Integralność plików | SHA-256 |
| Synchronizacja offline | Tak |
| Kolejki FIFO | Tak |
| Automatyczne wykrywanie wydruków | Tak |
| Rootowanie drukarki | Niewymagane |
| Konto GitHub użytkownika | Niewymagane |
| Konto Google | Wymagane |
| Status projektu | Aktywnie rozwijany |

---

# ⚠️ Informacje końcowe

Magazyn 3D Studio jest niezależnym projektem i nie jest oficjalnym oprogramowaniem firm Creality, Google ani Microsoft.

Program jest aktywnie rozwijany. Niektóre funkcje mogą wymagać dodatkowych testów w rzeczywistych środowiskach użytkowników.

Dokładność rozliczeń materiałowych zależy między innymi od danych udostępnianych przez drukarkę, poprawności profilu filamentu oraz wartości jego średnicy i gęstości.

Zalecane jest regularne wykonywanie kopii zapasowych magazynu oraz sprawdzanie poprawności stanów materiałowych.

Warunki licencji i dystrybucji określa autor projektu.

---

# ❤️ Magazyn 3D Studio

**Twój filament. Twoje wydruki. Twój magazyn. Pełna kontrola.**

Mniej ręcznych obliczeń.  
Mniej pilnowania stanów magazynowych.  
Więcej automatyzacji.  
Więcej czasu na drukowanie.

### ⭐ Jeżeli projekt jest dla Ciebie przydatny, zostaw gwiazdkę na GitHubie!

**Autor projektu: XEROS-60**
**Autor wykonuje "vibe coding", jeżeli widzisz jakieś zastrzeżenia, kieruj się do [Zgłaszanie błędów](https://github.com/XEROS-60/Magazyn3D-Studio/issues).**

[Strona projektu](https://github.com/XEROS-60/Magazyn3D-Studio) | [Pobieranie](https://github.com/XEROS-60/Magazyn3D-Studio/releases) | [Zgłaszanie błędów](https://github.com/XEROS-60/Magazyn3D-Studio/issues)
