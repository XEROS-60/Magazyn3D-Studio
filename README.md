# 🖨️ Magazyn 3D Studio

### Inteligentne zarządzanie filamentami, automatyzacja rozliczania wydruków i pełna kontrola nad magazynem druku 3D.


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

## 📥 Pliki wydania 10.5.19

W plikach danego wydania znajdziesz podpisaną paczkę Studio, jej podpis `.sig`, publiczny klucz wydawcy oraz uniwersalny skrypt Apps Script 10.5.1. Nazwy i role plików oraz pełną pierwszą instalację opisano niżej. Nowym użytkownikom nie jest potrzebny osobny kreator. Wersja 10.5.19 ma status testowy.

**Ważne:** paczka 10.5.10 miała błąd kodowania skryptów i nie uruchamiała się w Windows PowerShell 5.1. Nie używaj jej do aktualizacji. Błąd poprawiono w późniejszych wydaniach.

## Ważna poprawka po 10.5.13

Wersja 10.5.13 nie uruchamiała się po aktualizacji w Windows PowerShell 5.1: dwa skrypty nie miały wymaganego oznaczenia kodowania UTF-8. Wersja 10.5.14 naprawiła start programu; 10.5.15 rozwija działanie w zasobniku. Funkcje Anycubic i rozliczanie wielu filamentów pozostają takie jak w 10.5.13. Jeśli wgrałeś już Apps Script 10.5.1, nie musisz go ponownie zmieniać.

Jeżeli okno Studio nie działa, otwórz `SERWIS.cmd` w folderze zainstalowanego programu. Opcja 3 sprawdza aktualizację z GitHub bez uruchamiania okna; opcja 4 pokazuje wynik. Jeśli wydanie nie jest jeszcze opublikowane na GitHub, wybierz opcję 1 i wskaż podpisany ZIP 10.5.19 (plik `.zip.sig` powinien leżeć obok). Dane i token pozostają w swoim katalogu. Nie podmieniaj ręcznie plików w folderze `program`.

## Nowości 10.5.19

- Ustawienia mają jedną kartę **Informacje o drukarce** dla K1C i Anycubic Kobra S1 Max. Są w niej marka, model, adres IP, wersje i ostatni odczyt właściwego protokołu. Rok 2025 pojawia się przy potwierdzonym profilu nowszej K1C albo gdy poda go sama drukarka.
- Lupa po prawej stronie nagłówka otwiera wysuwany panel z wyjaśnieniami stanu połączenia i rozpoznawania drukarki. Przyciski są pod danymi drukarek. Kolejka offline FIFO znajduje się na końcu Ustawień.
- Przycisk aktualizatora ma nazwę **Sprawdź aktualizacje**. W sekcji pierwszego uruchomienia zwiększono odstęp przed przyciskiem **Instrukcja**. Pulpit pokazuje **Niski zapas**.
- Jednokolorowe ikony szpul są jednolite, także bez połysku imitującego gradient. Gradient pozostaje dla opisów UNIWERSALNY i wielokolorowych.
- Apps Script 10.5.1 pozostaje bez zmian. Obsługa Anycubic nadal wymaga testu na fizycznej drukarce i prawdziwym pliku 3MF z Anycubic Slicer Next.

## Zmiany wprowadzone w 10.5.18

- Po ręcznym sprawdzeniu GitHub Studio pokazuje wynik: brak nowszej wersji, znalezioną aktualizację albo błąd połączenia. Powiadomienie pojawia się również w zasobniku.
- Ustawienia pokazują tag ostatniego opublikowanego wydania, nawet gdy zainstalowana wersja jest już aktualna.
- Kliknięcie podczas trwającego sprawdzania zostaje zapamiętane; ręczna próba rozpocznie się po zakończeniu bieżącej.
- Aktualizator nadal wymaga podpisanego ZIP i `.sig`. Wydania przygotowane lokalnie nie są widoczne na GitHub przed publikacją. Apps Script 10.5.1 pozostaje bez zmian.

## Zmiany wprowadzone w 10.5.17

- `Magazyn3D.exe` zawiera teraz wbudowane logo w rozmiarach 16–256 px. Ikona jest widoczna przy pliku EXE w Eksploratorze Windows.
- Okno Studio wyświetla logo na pasku zadań. Proces PowerShell obsługujący interfejs uruchamia się z ukrytą konsolą, dzięki czemu nie zajmuje osobnego miejsca na pasku. Samo okno programu pozostaje widoczne.
- `SERWIS.cmd` nadal celowo otwiera okno konsoli do obsługi menu serwisowego.
- Zachowano poprawkę odczytu `status.json` z 10.5.16 oraz pracę w zasobniku z 10.5.15. Apps Script 10.5.1 pozostaje bez zmian.

## Zmiany wprowadzone w 10.5.16

- Naprawiono sporadyczny błąd „Cannot find path ... status.json”, który pojawiał się, gdy okno próbowało odczytać status podczas chwilowej zmiany pliku. Okno przez kilka sekund zachowuje ostatni poprawny stan i ponawia odczyt.
- Pojedynczy błąd odświeżania działającego okna nie zamyka już całego Studio. Powtarzające się błędy są zapisywane w logu, a użytkownik dostaje komunikat bez zatrzymywania okna.
- Synchronizacja Google, monitor drukarki i ograniczone zużycie zasobów w zasobniku działają tak jak w 10.5.15. Apps Script 10.5.1 pozostaje bez zmian.

## Zmiany wprowadzone w 10.5.15

- Schowane Studio pobiera pełny stan magazynu Google co około 5 minut i odświeża lokalną kopię także po wysłaniu oczekujących operacji. Po ponownym otwarciu widok pobiera aktualne dane. Problemy z połączeniem są ponawiane z opóźnieniem.
- W zasobniku nadal działa wykrywanie zakończonych wydruków i synchronizacja kolejki. Przy braku aktywnego zadania odczyt bieżącego stanu drukarki odbywa się co około 30 sekund, historia co około minutę, a wykrywanie Creality Print co około 30 sekund. Podczas wydruku odczyty są częstsze. Okno i WebView2 są zamknięte.
- `SERWIS.cmd` ma wyraźną opcję aktualizacji z GitHub bez otwierania Studio. Aktualizacja wymaga opublikowanego wydania z podpisanym ZIP i plikiem `.sig`; weryfikacja podpisu pozostaje obowiązkowa.
- Funkcje drukowania i rozliczania z 10.5.14 pozostają dostępne.

### Zachowane funkcje z 10.5.14

- Kobra S1 Max można dodać w Ustawieniach po włączeniu fabrycznego trybu LAN. Studio odczytuje stan drukarki i rejestruje wydruki, które obserwuje od początku. Nie pobiera pełnej historii starszych zadań.
- Rozliczenie jednego wydruku może obejmować kilka kart filamentu. Każdy materiał ma osobną masę i osobne odjęcie w arkuszu. Operacje można bezpiecznie wznowić po utracie połączenia bez podwójnego pomniejszenia zapasu.
- Plik 3MF zapisany po krojeniu w Anycubic Slicer Next dostarcza szacowane gramy i metry dla każdego filamentu. Użytkownik wybiera właściwą płytę, przypisuje karty magazynowe i może skorygować masy. Podział można też wpisać ręcznie.
- Górne wskaźniki pokazują krótkie nazwy Google, K1C albo K1C 2025 oraz po dodaniu drukarki Kobra S1 Max. Dolna kropka K1C wynika z połączenia z drukarką. Błędy są opisane w Ustawieniach.
- Logo używa osobnego fioletowego blasku podczas odświeżania magazynu. Ikona szpuli ma jednolity kolor przy zwykłej nazwie jednobarwnej, a przy UNIWERSALNY i opisach wielokolorowych gradient.

**Przed pierwszym przejściem z 10.5.12:** wklej `Magazyn3D_AppsScript_uniwersalny_10_5_1.gs` do własnego projektu Apps Script, zapisz i ponownie wdroż aplikację WWW. Jeśli zrobiłeś to przy 10.5.13, pomiń ten krok. Zrób kopię arkusza. Bez skryptu 10.5.1 nowy program nie będzie synchronizował danych.

**Stan testów:** parser 3MF i rozliczenia wielofilamentowe przeszły testy na danych syntetycznych. Kobra S1 Max i rzeczywisty plik wielokolorowy z Anycubic Slicer Next nie były dostępne do testu. Obsługę drukarki traktuj jako eksperymentalną do czasu sprawdzenia na urządzeniu.

## Co zmieniło się od 10.5.5

- Studio dokładniej rozpoznaje drukarkę przez interfejs Nexusp. W ustawieniach pokazuje osobno zgłoszony model, nazwę hosta, firmware drukarki, wersję Klippera, Nexusp i API. Brak danych jest oznaczony jako „Niedostępne”.
- Potwierdzony profil HTTP na porcie 7125 pozostaje przypisany do drukarki także po utracie połączenia. Nie uruchamia wtedy automatycznie eksperymentalnej obsługi starszego WebSocket 9999. Starszy model K1C można potwierdzić ręcznie tylko wtedy, gdy nowszy interfejs nie został rozpoznany.
- Odczyt identyfikacyjny drukarki działa osobno od kolejki wydruków i synchronizacji Google. Dane identyfikacyjne są zapisywane lokalnie; po zmianie IP zgodny adres MAC może pomóc rozpoznać wcześniej potwierdzony profil. Program nie zmienia adresu drukarki automatycznie.
- Menu serwisowe zawiera odinstalowanie z zachowaniem danych i osobne pełne usunięcie danych lokalnych po dwóch potwierdzeniach. Rdzeń udostępnia też ścieżkę migracji starszego układu instalacji z możliwością powrotu. Te operacje przeszły testy izolowane, ale nie pełny test na rzeczywistych danych użytkownika.
- Każda karta filamentu w „Magazynie szpul” ma własny wybór: zdjęcie zapisane w arkuszu Google albo domyślna kolorowa ikona szpuli. Wybór wyglądu jest zapamiętywany na tym komputerze dla identyfikatora filamentu. Gdy w arkuszu nie ma poprawnego zdjęcia, pozostaje ikona.
- Główne logo ma cztery stany: bursztynowy blask podczas oczekiwania, niebieski obrót podczas odczytu lub synchronizacji, zielony blask dopiero po potwierdzeniu Google i K1C, wykryciu Creality Print oraz opróżnieniu lokalnej kolejki, a przy błędzie czerwony blask ze znakiem X. Animacje uwzględniają systemowe ograniczenie ruchu.
- Domyślne ikony szpul dobierają wygląd z opisu koloru. Jeden zwykły kolor jest jednolity, a wielobarwne i UNIWERSALNY tworzą gradient. Obsługują wiele popularnych nazw, odcienie oraz wszystkie rozpoznane barwy w opisach wielokolorowych. „Uniwersalny zielono-czerwony” zachowuje zielony i czerwony, „uniwersalny turkusowy” ma turkusowy gradient, a moro ciemną oliwkę.
- Dolny podpis pokazuje „K1C 2025” dla potwierdzonego profilu Nexusp albo „K1C” dla starszego profilu. Znika dopisek „Sync”; status pracy pozostaje w wierszu poniżej.

Jeśli Apps Script 10.5.1 nie został jeszcze wdrożony, zaktualizuj go przed instalacją Studio. Wydanie 10.5.19 poddano testom Go, JavaScript i kontroli składni w Windows PowerShell 5.1; wyniki testów paczki podano w raporcie wydania. Pełny test pracy w zasobniku z prawdziwym Google i drukarką oraz cykl pierwszej instalacji wymagają jeszcze sprawdzenia na komputerze użytkownika.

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
- Indywidualny wybór zdjęcia z arkusza albo domyślnej ikony na każdej karcie filamentu w Studio; ustawienie jest lokalne dla tego komputera.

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
- Odczyt profilu Nexusp oraz osobne wyświetlanie modelu, hosta i wersji oprogramowania udostępnianych przez drukarkę.
- Zachowanie potwierdzonego profilu HTTP podczas chwilowej utraty połączenia.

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
- Animowany wskaźnik aktywności i błędów połączenia w logo programu, z ograniczeniem ruchu zgodnym z ustawieniami systemu.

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

Program sprawdza publiczne wydania w repozytorium projektu na GitHubie.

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
12. Zachowuje kopię awaryjną zainstalowanej wersji.
13. Ponownie uruchamia program.

Automatyczne sprawdzanie dostępności aktualizacji odbywa się co 6 godzin.

Aktualizację można również sprawdzić ręcznie w ustawieniach Studio.

**Ważne:** aktualizacje Apps Script wykonywane są osobno. Jeżeli nowe wydanie wymaga zmiany skryptu Google, informacja o tym znajduje się w opisie wydania.

---

# ☁️ Integracja z Google Sheets

Google Sheets pełni funkcję indywidualnej bazy danych magazynu.

Dzięki temu użytkownik może uzyskać dostęp do swoich danych również bez aplikacji komputerowej.

Skrypt inicjalizacyjny tworzy strukturę arkusza. Całą procedurę pierwszej konfiguracji opisano w tym README.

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

# 🚀 Pierwsza instalacja bez kreatora

Wersja 10.5.19 jest wydaniem testowym. Przed użyciem na głównym koncie Windows sprawdź ją na osobnym profilu. Poniższe czynności zastępują dawny kreator; nie pobieraj ani nie uruchamiaj `Magazyn3D_Dla_Uzytkownika_v10_4_7.zip`.

## 1. Przygotuj pliki

Z wydania 10.5.19 w repozytorium pobierz do **jednego pustego folderu**:

| Plik | Rola |
|---|---|
| `Magazyn3D_Studio_v10_5_19.zip` | Program |
| `Magazyn3D_Studio_v10_5_19.zip.sig` | Podpis paczki |
| `publisher-public.key` | Publiczny klucz weryfikacji; wolno go udostępniać |
| `Magazyn3D_AppsScript_uniwersalny_10_5_1.gs` | Kod własnego magazynu Google |

Pobierz też pakiet **Microsoft.Web.WebView2 1.0.2903.40** w formacie `.nupkg` z oficjalnej galerii NuGet i zapisz go w tym samym folderze. Zainstaluj **Microsoft Edge WebView2 Runtime x64** z oficjalnej strony Microsoft, jeżeli nie jest obecny. Pakiet SDK i Runtime to różne składniki.

Wymagany jest Windows 10 lub 11 x64, Windows PowerShell 5.1, konto Google i drukarka K1C dostępna w tej samej sieci. Pierwszą instalację wykonuj na profilu Windows, na którym Studio nie było wcześniej instalowane. Dla istniejącej instalacji użyj procedury aktualizacji niżej.

Kontrola pobrania: SHA-256 pliku ZIP 10.5.19 powinien wynosić `E5E28BE022569AD98B5273E760034EDC25755AE6F6DCE7C09F03DC45713BA316`. Odcisk SHA-256 **zdekodowanego** klucza publicznego wynosi `ffcb74b10741196ce3d041301ecf227fb0eedddd53232d491a558f9be48c0654`. Jeżeli pliki lub odciski się różnią, przerwij instalację.

## 2. Utwórz własny magazyn Google

1. Zaloguj się na konto Google, które będzie właścicielem magazynu. Utwórz całkiem pusty arkusz Google Sheets.
2. W arkuszu wybierz **Rozszerzenia → Apps Script**. W głównym pliku `Code.gs` zastąp całą zawartość kodem z `Magazyn3D_AppsScript_uniwersalny_10_5_1.gs` i zapisz.
3. Dodaj **tymczasowy** plik skryptu o nazwie `Start.gs` i wklej poniższy kod:

   ```javascript
   function pierwszaKonfiguracja() { m3Initialize_(); }
   function odzyskajKlucze() { securitySetup_(); securityRotateAccess_(); securityRotateToken_(); }
   function wlaczKopie() { instalujKopieZapasowe_(); }
   ```

4. Z listy funkcji wybierz `pierwszaKonfiguracja` i uruchom ją. Zatwierdź uprawnienia Google dla **własnego** skryptu. Poczekaj na komunikat `MAGAZYN GOTOWY` w dzienniku wykonania. Skrypt tworzy zakładki, formuły oraz dwa osobne sekrety. Zapisz **klucz dostępu do magazynu** i **token K1C synchronizatora**. Nie publikuj ich i nie myl ze sobą.
5. Po udanej konfiguracji otwórz **Ustawienia projektu → Właściwości skryptu**. Sprawdź, czy właściwość `M3_SHEET_ID` zawiera identyfikator **tego arkusza**: ciąg z jego adresu między `/d/` a `/edit`. Skrypt powinien zapisać tę właściwość automatycznie. Jeśli magazyn ma już utworzone zakładki i oba sekrety, a właściwości brakuje, dodaj ją ręcznie w tym samym projekcie Apps Script. Wklej tylko identyfikator, nie cały adres; to nie jest token ani hasło. Nie uruchamiaj `pierwszaKonfiguracja` ponownie na wypełnionym arkuszu.
6. Jeśli chcesz automatycznych kopii magazynu, uruchom `wlaczKopie` jako właściciel arkusza. Zapisz oba sekrety w bezpiecznym miejscu. Gdy dziennik zniknie przed zakończeniem konfiguracji, uruchom `odzyskajKlucze`; stare wartości staną się nieważne.
7. Usuń plik `Start.gs` i zapisz projekt. Nie wdrażaj tymczasowych funkcji publicznie.
8. W Apps Script wybierz **Wdróż → Nowe wdrożenie → Aplikacja internetowa**. Wybierz uruchamianie **jako ja** i dostęp **każdy**. Zatwierdź wdrożenie i skopiuj adres kończący się na `/exec`.
9. W arkuszu wpisz skopiowany adres do `Ustawienia!B4`. Otwórz adres w oknie prywatnym przeglądarki i zaloguj się **kluczem dostępu do magazynu**. Nie wpisuj tam tokenu K1C. Nie udostępniaj samego arkusza publicznie.

Wdrożenie dostępne dla każdego obsługuje synchronizator Windows. Dane magazynu są chronione przez własny kod dostępu i osobny token API; samo ustawienie dostępu do wdrożenia nie oznacza publicznego udostępnienia arkusza.

## 3. Sprawdź drukarkę

W ustawieniach sieci drukarki odczytaj jej aktualny prywatny adres IPv4. Komputer i K1C muszą się widzieć w sieci lokalnej. Otwórz w przeglądarce adres drukarki z portem `7125`, dopisując ścieżkę `/server/history/list?limit=1`. Powinna pojawić się odpowiedź JSON. Jeśli połączenie nie działa, popraw sieć lub adres IP przed instalacją. Studio wymaga adresu drukarki już podczas pierwszej instalacji.

## 4. Zainstaluj Studio

Otwórz folder z pobranymi plikami w Eksploratorze. Kliknij pasek adresu, wpisz `powershell` i naciśnij Enter. W nowym oknie wklej **cały** poniższy blok. Program zapyta o adres `/exec`, IP drukarki i token K1C. Token jest zapisywany przez Windows DPAPI dla bieżącego konta. Nie uruchamiaj PowerShell jako administrator ani na innym koncie Windows.

```powershell
$ErrorActionPreference = 'Stop'
if (-not [Environment]::Is64BitOperatingSystem -or -not [Environment]::Is64BitProcess) {
    throw 'Uruchom 64-bitowy Windows PowerShell na Windows x64.'
}
$source = (Get-Location).Path
$zip = Join-Path $source 'Magazyn3D_Studio_v10_5_19.zip'
$sig = "$zip.sig"
$key = Join-Path $source 'publisher-public.key'
$sdkPackage = Join-Path $source 'microsoft.web.webview2.1.0.2903.40.nupkg'
foreach ($file in @($zip, $sig, $key, $sdkPackage)) {
    if (-not (Test-Path -LiteralPath $file -PathType Leaf)) { throw "Brak pliku: $file" }
}
$expectedZip = 'E5E28BE022569AD98B5273E760034EDC25755AE6F6DCE7C09F03DC45713BA316'
if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -ne $expectedZip) {
    throw 'Niezgodny SHA-256 paczki Studio.'
}
$keyBytes = [Convert]::FromBase64String((Get-Content -LiteralPath $key -Raw).Trim())
$sha = [Security.Cryptography.SHA256]::Create()
try { $keyHash = [BitConverter]::ToString($sha.ComputeHash($keyBytes)).Replace('-', '').ToLowerInvariant() }
finally { $sha.Dispose() }
if ($keyHash -ne 'ffcb74b10741196ce3d041301ecf227fb0eedddd53232d491a558f9be48c0654') {
    throw 'Niezgodny odcisk klucza wydawcy.'
}
$root = Join-Path $env:LOCALAPPDATA 'Magazyn3D-K1C'
if (Test-Path -LiteralPath $root) { throw 'Na tym koncie istnieje już folder Studio. Użyj aktualizacji albo osobnego profilu Windows.' }
$webapp = (Read-Host 'Wklej adres własnego wdrożenia Apps Script /exec').Trim()
if ($webapp -notmatch '^https://script\.google\.com/macros/s/[^/]+/exec$') { throw 'Nieprawidłowy adres /exec.' }
$ip = (Read-Host 'Podaj prywatny adres IPv4 drukarki K1C').Trim()
$parsed = $null
if (-not [Net.IPAddress]::TryParse($ip, [ref]$parsed) -or $parsed.AddressFamily -ne [Net.Sockets.AddressFamily]::InterNetwork) {
    throw 'Nieprawidłowy adres IPv4.'
}
$parts = $parsed.GetAddressBytes()
if (-not ($parts[0] -eq 10 -or ($parts[0] -eq 172 -and $parts[1] -ge 16 -and $parts[1] -le 31) -or ($parts[0] -eq 192 -and $parts[1] -eq 168))) {
    throw 'Adres drukarki musi być prywatnym adresem sieci lokalnej.'
}
$token = Read-Host 'Wpisz token K1C synchronizatora' -AsSecureString
if ($token.Length -eq 0) { throw 'Brak tokenu K1C.' }
$work = Join-Path $env:TEMP ('Magazyn3D-Setup-' + [guid]::NewGuid().ToString('N'))
try {
    New-Item -ItemType Directory -Path $work | Out-Null
    $packageDir = Join-Path $work 'program'
    Expand-Archive -LiteralPath $zip -DestinationPath $packageDir
    $exe = Join-Path $packageDir 'Magazyn3D.exe'
    & $exe fresh-verify $zip $key
    if ($LASTEXITCODE -ne 0) { throw 'Podpis pakietu Studio jest nieprawidłowy.' }
    Copy-Item -LiteralPath $sdkPackage -Destination (Join-Path $work 'sdk.zip')
    $sdkExtract = Join-Path $work 'sdk-package'
    Expand-Archive -LiteralPath (Join-Path $work 'sdk.zip') -DestinationPath $sdkExtract
    $sdk = Join-Path $work 'webview2'
    New-Item -ItemType Directory -Path (Join-Path $sdk 'x64'), (Join-Path $sdk 'x86') | Out-Null
    $files = @{
        'lib/net462/Microsoft.Web.WebView2.Core.dll' = 'Microsoft.Web.WebView2.Core.dll'
        'lib/net462/Microsoft.Web.WebView2.WinForms.dll' = 'Microsoft.Web.WebView2.WinForms.dll'
        'runtimes/win-x64/native/WebView2Loader.dll' = 'x64/WebView2Loader.dll'
        'runtimes/win-x86/native/WebView2Loader.dll' = 'x86/WebView2Loader.dll'
    }
    foreach ($entry in $files.GetEnumerator()) {
        $from = Join-Path $sdkExtract $entry.Key
        $to = Join-Path $sdk $entry.Value
        Copy-Item -LiteralPath $from -Destination $to
        $sign = Get-AuthenticodeSignature -LiteralPath $to
        if ($sign.Status -ne 'Valid' -or $sign.SignerCertificate.Subject -notmatch '(^|,\s*)O=Microsoft Corporation(,|$)') {
            throw "Nieprawidłowy podpis biblioteki Microsoft: $($entry.Value)"
        }
    }
    Add-Type -Path (Join-Path $sdk 'Microsoft.Web.WebView2.Core.dll')
    [Microsoft.Web.WebView2.Core.CoreWebView2Environment]::SetLoaderDllFolderPath((Join-Path $sdk 'x64'))
    if (-not [Microsoft.Web.WebView2.Core.CoreWebView2Environment]::GetAvailableBrowserVersionString($null)) {
        throw 'Brak Microsoft Edge WebView2 Runtime. Zainstaluj go ze strony Microsoft.'
    }
    New-Item -ItemType Directory -Path $root | Out-Null
    New-Item -ItemType File -Path (Join-Path $root 'starter-10.5.19.incomplete') | Out-Null
    Copy-Item -LiteralPath $sdk -Destination (Join-Path $root 'webview2') -Recurse
    $config = @{ webapp = $webapp; printer = "http://${ip}:7125"; baseline = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds() }
    [IO.File]::WriteAllText((Join-Path $root 'config.json'), ($config | ConvertTo-Json -Compress), [Text.UTF8Encoding]::new($false))
    [IO.File]::WriteAllText((Join-Path $root 'token.dpapi'), (ConvertFrom-SecureString $token), [Text.Encoding]::ASCII)
    & $exe fresh-install $zip $key
    if ($LASTEXITCODE -ne 0) { throw 'Instalacja nie powiodła się. Zachowano dane do diagnostyki.' }
    Remove-Item -LiteralPath (Join-Path $root 'starter-10.5.19.incomplete')
    Write-Host 'Studio 10.5.19 zainstalowane. Otwórz skrót Magazyn 3D.' -ForegroundColor Green
}
finally {
    if ($token) { $token.Dispose() }
    if (Test-Path -LiteralPath $work) { Remove-Item -LiteralPath $work -Recurse -Force }
}
```

Jeżeli skanowanie Windows zatrzyma **samą paczkę Studio lub `Magazyn3D.exe`**, przerwij instalację i zgłoś wykrycie autorowi. Nie wyłączaj programu antywirusowego i nie dodawaj wyjątku w ciemno. Usunięcie kreatora nie gwarantuje, że zabezpieczenia Windows zaakceptują niepodpisany kod wykonywalny.

Po instalacji otwórz Studio i zaloguj się **kluczem dostępu do magazynu**. Sprawdź, czy status Google pokazuje aktualny odczyt. Dodaj próbny filament, odśwież dane i sprawdź zgodność z arkuszem. Zrób testowy wydruk; sprawdź, czy pojawia się na liście nierozliczonych. Jeśli instalacja przerwie się po utworzeniu folderu Studio, zachowaj go i zgłoś etap oraz komunikat błędu. Nie uruchamiaj bloku ponownie na tym samym profilu bez wyjaśnienia przyczyny.

### Gdy Studio pokazuje „Oczekiwanie na Google — stan może być nieaktualny”

Sprawdź najnowszy błąd w `sync.log` w lokalnym katalogu Studio. Jeśli brzmi `Google: Najpierw skonfiguruj własny arkusz`, żądanie dotarło do Apps Script, ale projekt wdrożenia nie ma poprawnej właściwości `M3_SHEET_ID`. Otwórz arkusz → **Rozszerzenia → Apps Script**, a następnie **Wdróż → Zarządzaj wdrożeniami**. Upewnij się, że aktywne wdrożenie `/exec` jest tym samym, którego adres zapisano w `Ustawienia!B4` i wpisano przy instalacji Studio. W **Ustawienia projektu → Właściwości skryptu** sprawdź `M3_SHEET_ID`; jeśli go brakuje, dodaj identyfikator tego arkusza z jego adresu między `/d/` a `/edit`. Zapisz i poczekaj na ponowną próbę synchronizacji, która przy powtarzanych błędach może nastąpić po kilku minutach. Nie resetuj istniejącego arkusza, nie zmieniaj tokenu i nie uruchamiaj ponownie pierwszej konfiguracji.

## Aktualizacja istniejącej instalacji

Pobierz `Magazyn3D_Studio_v10_5_19.zip` i `Magazyn3D_Studio_v10_5_19.zip.sig` do jednego folderu. Uruchom `SERWIS.cmd`, wybierz instalację podpisanego ZIP, wskaż paczkę i potwierdź aktualizację. Zachowaj kopię arkusza Google przed zmianą wersji. Jeśli Apps Script 10.5.1 nie jest jeszcze wdrożony, zaktualizuj go przed instalacją Studio. Nie podmieniaj ręcznie pojedynczego pliku EXE.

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
---

# 🛠️ Menu serwisowe

Program zawiera jeden zbiorczy plik `SERWIS.cmd`.

Umożliwia on wykonywanie czynności technicznych bez konieczności korzystania z wielu osobnych plików.

Dostępne funkcje:

1. Instalacja lub aktualizacja z podpisanego ZIP.
2. Uruchomienie Studio.
3. Aktualizacja z GitHub bez otwierania Studio; po uruchomieniu wynik w opcji 4.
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

Nie trzeba pisać kodu. Pierwszą konfigurację wykonuje się według instrukcji w tym README, wklejając podane fragmenty do własnego Apps Script i PowerShell.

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
| Błąd komunikacji z Google | Sprawdź dokładny komunikat w `sync.log`, aktywne wdrożenie Apps Script i adres `/exec` |
| `Najpierw skonfiguruj własny arkusz` | Sprawdź `M3_SHEET_ID` we właściwościach projektu wdrożenia; nie uruchamiaj ponownie pierwszej konfiguracji na istniejącym arkuszu |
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
- Rozszerzenie rozpoznawania większej liczby modeli drukarek.
- Automatyczne wyszukiwanie kompatybilnych urządzeń w sieci lokalnej.
- Rozbudowę diagnostyki połączenia.
- Dalsze usprawnienia synchronizacji.
- Rozbudowę obsługi konfliktów kolejki offline.
- Dodatkowe statystyki materiałowe.
- Optymalizację wydajności aplikacji.
- Dalsze przenoszenie logiki do skompilowanego pliku EXE.
- Uproszczenie ręcznej pierwszej instalacji.
- Rozbudowę zabezpieczeń.
- Poprawki zgłaszane przez użytkowników.

Funkcje planowane nie stanowią deklaracji ich dostępności w obecnej wersji.

---

# 🐛 Zgłaszanie błędów i propozycji

Jeżeli zauważysz błąd lub masz pomysł na nową funkcję, zgłoś go w zakładce **Issues** repozytorium projektu.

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
| Wersja Studio opisana w README | 10.5.19 (testowa) |
| Aktualna wersja Apps Script | 10.5.1 |
| Platforma | Windows x64 |
| Język interfejsu | Polski |
| Główna obsługiwana drukarka | Creality K1C 2025 |
| Baza danych | Google Sheets |
| Aktualizacje | Podpisane paczki wydań |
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

Dokładność rozliczeń materiałowych zależy między innymi od danych udostępnianych przez drukarkę, poprawności profilu filamentu oraz wartości jego średnicy i gęstości. Wyliczenia mogą być nieidealne, więc ustaw próg MINIMUM zapasu na >=10% !

Zalecane jest regularne wykonywanie kopii zapasowych magazynu oraz sprawdzanie poprawności stanów materiałowych.

Warunki licencji i dystrybucji określa autor projektu.

Jeżeli program po aktualizacji się nie uruchamia skorzystaj z pliku SERWIS, w którym możesz przywrócić ostatnią aktualizacje, lub pobierz starszą wersje programu (o wersję starszą od najnowszej), i zainstaluj wspomnianym plikiem.

---

# ❤️ Magazyn 3D Studio

**Twój filament. Twoje wydruki. Twój magazyn. Pełna kontrola.**

Mniej ręcznych obliczeń.  
Mniej pilnowania stanów magazynowych.  
Więcej automatyzacji.  
Więcej czasu na drukowanie.

### ⭐ Jeżeli projekt jest dla Ciebie przydatny, zostaw gwiazdkę na GitHubie!

**Autor projektu: XEROS-60**


