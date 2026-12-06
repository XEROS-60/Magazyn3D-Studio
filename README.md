# 🖨️ Magazyn 3D Studio

Magazyn filamentów i rozliczanie wydruków na Windows z własnym arkuszem Google Sheets. Program łączy lokalne okno Studio, formularze w Apps Script i lekki monitor działający w zasobniku. Opisy zmian poszczególnych wydań znajdują się w sekcji **Releases**.

## Co robi program

- Prowadzi karty filamentów, szpul, cen, zakupów, konserwacji i statystyk.
- Pokazuje zdjęcia filamentów z arkusza albo dopasowane kolorystycznie ikony szpul. Umożliwia szybkie dodawanie materiału, zapisywanie zużycia i sprawdzanie niskiego zapasu.
- Ekran startowy pojawia się przed menu i pokazuje stan połączeń z Google i drukarką przez maksymalnie 20 sekund. Na ekranie przelatują przestrzenne szpule w kolorach z lokalnej kopii magazynu. Pierwsze otwarcie na danym profilu pomija ekran startowy. W **Ustawienia → Interfejs i wydajność** można wyłączyć animacje startu i interfejsu. Sygnały stanu logo działają niezależnie.
- Przy każdej karcie pokazuje, kiedy wykonano ostatnią inwentaryzację i czy stan opiera się na ważeniu, masie nominalnej zamkniętej szpuli, czy jest już szacunkiem po kolejnych operacjach.
- Zapisuje zakończone wydruki do kolejki lokalnej, również gdy Google jest chwilowo niedostępne.
- Pokazuje drukarki dostępne w sieci LAN i dostępne na nich dane o wydrukach.
- Wiąże wydruk z konkretną drukarką. Gdy użyto kilku filamentów, pozwala wskazać kartę i masę każdego z nich.
- Odejmuje zapas dopiero po końcowym zatwierdzeniu przez użytkownika. Przy ponowieniu synchronizacji sprawdza duplikaty i stan magazynu.
- Oferuje kalkulator kosztów, historię operacji oraz kopie lokalne; kopie arkusza Google można włączyć osobno.
- Sprawdza podpis Ed25519 i sumy SHA-256 paczki aktualizacyjnej przed instalacją.
- Przy kolejnych aktualizacjach sprawdza start zasobnika, okna Studio i synchronizatora. Gdy nowa wersja nie wystartuje, próbuje automatycznie przywrócić poprzedni podpisany program, zachowując dane. Ochrona działa od aktualizacji wykonywanych przez już zainstalowaną wersję 10.5.29.
- W Ustawieniach pokazuje diagnostykę Google, drukarki, slicera i kolejki oraz pozwala ręcznie ponowić odczyt.
- Pokazuje przewidywany zapas dla slotów, jeśli aktywny wydruk udostępnia masy w swoim G-code. Kaseta lub drukarka może raportować tylko łączną masę. Wtedy Studio pokazuje dostępne dane i pozwala przypisać filamenty przy rozliczeniu.
- W widoku **Wydruki / rozliczenia → Historia i koszty** można filtrować rozliczone wydruki. Koszt filamentu jest przeliczany według aktualnej ceny w magazynie.
- W widoku **Plan i projekty** można rezerwować filament, sprawdzać braki i dostępne zamienniki oraz przypisywać wydruki do wspólnych projektów. Plan i projekty są zapisane lokalnie dla danego magazynu. Rezerwacje same nie zmieniają stanu w arkuszu.
- **Eksport do Excela** w katalogu szpul i w planie zapisuje lokalny plik `.xlsx` z danymi magazynu, szpul, rezerwacji, zakupów, projektów i historii. W zakładce **Inwentaryzacja** można wpisać masy netto ze spisu i zobaczyć różnice. Zapisane dane stanowią migawkę, a edycja pliku nie modyfikuje magazynu Google.
- W Ustawieniach można sprawdzić, czy ostatnia kopia lokalna jest czytelna i czy jej pliki mają zgodne sumy kontrolne. Przed odtworzeniem w pustej instalacji pojawia się podgląd grup danych.
- Porównuje wersję Apps Script potwierdzoną przez magazyn Google z plikiem `.gs` w najnowszym wydaniu GitHub i pokazuje przypomnienie w Ustawieniach, gdy wdrożenie wymaga aktualizacji.

## Szacowany zapas filamentu

Wyświetlona masa pozostałego filamentu jest **szacunkiem**, nie pomiarem wagi 1:1. Zużycie podane przez slicer lub drukarkę, resztki i straty materiału mogą różnić się od stanu faktycznego. Przed ważnym wydrukiem sprawdź szpulę fizycznie.

Próg **Mały zapas** ustawiasz w arkuszu w `Ustawienia!B2` jako **procent masy nominalnej**, a nie liczbę gramów. Ustaw go tak, aby odpowiadał **co najmniej 10 g dla najmniejszej używanej szpuli**: `10 g / masa nominalna szpuli × 100%`. Dla szpuli 1 kg oznacza to minimum 1%, dla 250 g minimum 4%. Domyślne 20% już przekracza ten poziom. Wyższy próg daje większy margines na niedokładność szacowania.

## Drukarki w LAN

W **Ustawienia → Informacje o drukarce → Wyszukaj drukarki LAN** program szuka urządzeń w lokalnych podsieciach. Można też sprawdzić prywatny adres IP ręcznie, gdy drukarka jest poza skanowanym zakresem. Studio zapamiętuje adresy w obrębie wydania, po aktualizacji skanuje ponownie i pokazuje tylko drukarki, które niedawno odpowiedziały. Każdy automatycznie zaimportowany wydruk zachowuje przypisanie do swojej drukarki i wymaga potwierdzenia materiałów.

| Drukarki rozpoznawane przez Studio | Warunek odczytu |
|---|---|
| **Creality K1**: K1, K1C, K1C 2025, K1 Max, K1 SE i inne modele zgłaszające nazwę zaczynającą się od `K1` | Drukarka musi udostępniać historię wydruków i bieżący stan przez lokalne API na porcie 7125, 7126 lub 4408. Starsza K1C może zostać rozpoznana przez port 9999; połączenie z tym profilem wymaga potwierdzenia. |
| **Pozostałe Creality**: rodziny K2, K3, Ender, CR, Sermoon, Hi, SparkX oraz urządzenia zgłaszające nazwę zaczynającą się od `Creality` | Ten sam warunek API. Samo rozpoznanie nazwy modelu nie oznacza, że dany firmware udostępnia potrzebne dane. Studio nie obiecuje pełnej obsługi każdego modelu z tych rodzin. |
| **Anycubic Kobra 3, Kobra S1, Kobra 3 Max, Kobra 3 V2, Kobra 4, Kobra S1 Max i Kobra X** (`modelId` 20024–20030) | Włącz tryb LAN na ekranie drukarki. Studio rozpoznaje fabryczne HTTP 18910 i próbuje odczytu przez MQTT/TLS 9883. Zakres danych i możliwość połączenia zależą od firmware; na części modeli, zwłaszcza Kobra X, może być wymagany certyfikat klienta slicera, którego Studio nie pobiera ani nie przechowuje. |
| **Snapmaker U1**, **Elegoo Neptune 4, 4 Pro, 4 Plus, 4 Max i OrangeStorm Giga**, inne drukarki z lokalnym Moonrakerem | Studio odczytuje bieżące zadanie z API na porcie 7125 lub przez lokalny serwer HTTP na porcie 80. Do automatycznego importu zakończonych wydruków potrzebny jest moduł historii Moonrakera. |
| **PrusaLink, Bambu Lab, Flashforge, Elegoo Centauri Carbon** | Studio może wykryć urządzenie podczas skanowania LAN. Zakres tej integracji obejmuje wykrycie, a automatyczny import historii z ich fabrycznych protokołów pozostaje niedostępny. |

Komputer i drukarka muszą być w tej samej sieci, bez izolacji urządzeń w Wi-Fi gościnnym. Do odczytu historii Creality nie jest wymagany dostęp `root` ani stale otwarty Creality Print, jeśli drukarka udostępnia wskazane API. W Anycubic tryb LAN odłącza funkcje chmurowe i zdalne sterowanie aplikacją producenta; przed jego włączeniem sprawdź wersję firmware na ekranie drukarki. Do samego monitorowania nie trzeba zostawiać otwartego slicera. Gdy urządzenie nie udostępnia podziału zużycia na filamenty, przypisz materiały i masy podczas rozliczenia.

Zakres danych zależy od firmware. Jeśli odczyt historii albo stanu nie działa, sprawdź IP, tryb LAN, zaporę i dostępność API. Przy rozliczaniu zawsze potwierdź przypisanie filamentów oraz masy. Studio nie wysyła poleceń rozpoczęcia druku.
Rozpoznawanie modeli Anycubic sprawdzono na odpowiedziach testowych. Obsługa wydruków i zużycia filamentu na każdym fizycznym egzemplarzu oraz wersji firmware wymaga próby na drukarce. Starsze Kobra 2 Pro/Plus/Max i drukarki Photon używają innych interfejsów; Studio nie obsługuje ich automatycznego monitorowania. Gdy drukarka nie raportuje rozbicia, przypisz materiały przy rozliczeniu.

## Metadane slicerów

Studio odczytuje dostępne dane z pliku przypisanego do zadania przez drukarkę. Obsługuje komentarze G-code z Creality Print, Anycubic Slicer Next, Orca Slicer, UltiMaker Cura, PrusaSlicer, Bambu Studio, Simplify3D, SuperSlicer, FlashPrint, QIDI Studio i Elegoo Slicer. Rozpoznaje także nagłówek FlashPrint GX oraz oszacowanie zużycia w jednopłytowym 3MF zapisanym po krojeniu, o ile połączenie z drukarką udostępnia taki plik.

Każdy slot z danymi slicera może otrzymać osobną kartę filamentu i masę. Jeżeli plik podaje samą długość, gramy trzeba podać przy rozliczeniu, chyba że profil zawiera również średnicę i gęstość. Przy przerwanym druku użyj ilości faktycznie zużytej. Pliki Prusa `.bgcode` i projekty 3MF bez planu po krojeniu wymagają ręcznego ustalenia ilości w karcie wydruku.

## Wymagania

- Windows 10 lub 11 x64 i Windows PowerShell 5.1.
- Microsoft Edge WebView2 Runtime. Instalator pobiera i sprawdza wymagane biblioteki Microsoft.Web.WebView2 1.0.2903.40. Jeżeli Runtime nie jest zainstalowany, pobierz go z [witryny Microsoft](https://developer.microsoft.com/microsoft-edge/webview2/#download-section).
- Własne konto Google i nowy arkusz Google Sheets, którego jesteś właścicielem. Arkusz ma zawierać tylko jedną pustą kartę; nie używaj istniejącego magazynu ani arkusza udostępnionego przez inną osobę.
- Drukarka i komputer w tej samej sieci lokalnej do automatycznego odczytu wydruków. Drukarkę można dodać po pierwszym uruchomieniu.

## Pierwsza instalacja

### 1. Przygotuj pliki

Z wydania **10.5.28** w **Releases** pobierz podstawowy [Magazyn3D_Instalator_v10_5_28.zip](https://github.com/XEROS-60/Magazyn3D-Studio/releases/download/instalatorv10.5.28/Magazyn3D_Instalator_v10_5_28.zip) i rozpakuj całą paczkę do nowego folderu. Ten instalator służy do pierwszej instalacji; kolejne wersje pobierzesz już z poziomu Studio. W folderze znajdują się `INSTALUJ.cmd`, kod magazynu Google `Magazyn3D_AppsScript_uniwersalny_10_5_5.gs` oraz podpisana paczka Studio. Nie uruchamiaj `INSTALUJ.cmd` bez rozpakowania wszystkich plików. Instalacja odbywa się na Twoim zwykłym koncie Windows; nie wybieraj „Uruchom jako administrator”.

SHA-256 paczki instalacyjnej: `3c37374dd81395d6717aa85368ef3b6629195be9c1318bbf0884ba8d48066077`.

Instalator sprawdza SHA-256 paczki Studio (`3cddb3b34585a77b535a2e99fa267854a617d6b8efb1b7b1a38603b86b99837d`), jej podpis Ed25519 oraz podpisy bibliotek Microsoft. Biblioteki WebView2 pobierze automatycznie z NuGet. Jeżeli sieć blokuje pobieranie, możesz umieścić w tym samym folderze plik `microsoft.web.webview2.1.0.2903.40.nupkg` z [NuGet](https://www.nuget.org/packages/Microsoft.Web.WebView2/1.0.2903.40). Microsoft Edge WebView2 Runtime jest osobnym składnikiem; jeśli instalator zgłosi jego brak, zainstaluj go ze [strony Microsoft](https://developer.microsoft.com/microsoft-edge/webview2/#download-section) i uruchom `INSTALUJ.cmd` ponownie.

### 2. Utwórz własny magazyn Google

1. Na swoim koncie Google utwórz **nowy, pusty arkusz**. Otwórz w nim **Rozszerzenia → Apps Script**. Zastąp całą domyślną zawartość `Code.gs` kodem z pliku `Magazyn3D_AppsScript_uniwersalny_10_5_5.gs` i zapisz projekt. Nie wklejaj tego kodu do komórek arkusza.
2. W edytorze Apps Script dodaj tymczasowy plik skryptu `Start.gs`, wklej poniższe funkcje i zapisz. To dzięki nim uruchomisz konfigurację z menu funkcji edytora:

   ```javascript
   function pierwszaKonfiguracja() { m3Initialize_(); }
   function odzyskajKlucz() { securityRotateAccess_(); }
   function wlaczKopie() { instalujKopieZapasowe_(); }
   ```

3. Z listy funkcji wybierz `pierwszaKonfiguracja` i uruchom ją **jako właściciel arkusza**. Zatwierdź wymagane uprawnienia tylko dla własnego projektu. Poczekaj na zakończenie bez błędu i komunikat `MAGAZYN GOTOWY` w dzienniku wykonania. Znajdź w nim `KLUCZ DOSTĘPU DO MAGAZYNU` i zapisz ten **64 znakowy klucz szesnastkowy** prywatnie. To jedyny klucz wpisywany podczas pierwszej instalacji Windows. Nie generuj ani nie wklejaj tokenu drukarki lub synchronizacji. Skrypt sam tworzy karty magazynu, ustawia strefę arkusza na `Europe/Warsaw` i ustawienia formuł na `en_US`; nie zmieniaj ich podczas instalacji. Powstaje też karta `Wydruki K1C` ze starszą nazwą techniczną — nie oznacza to, że musisz mieć tę drukarkę. Jeśli konfiguracja zakończyła się prawidłowo, ale nie zapisałeś klucza, uruchom `odzyskajKlucz` i zapisz `NOWY KLUCZ DOSTĘPU`; poprzedni klucz stanie się nieważny.
4. W **Ustawienia projektu → Właściwości skryptu** sprawdź `M3_SHEET_ID` i `SEC_ACCESS_HASH`. Pierwsza wartość ma być identyfikatorem tego arkusza z adresu między `/d/` a `/edit`; druga jest skrótem klucza, **nie** samym kluczem. `SEC_SYNC_HASHES` powstanie dopiero po połączeniu programu Windows z magazynem. Nie wpisuj żadnego z tych sekretów ręcznie ani nie dodawaj tokenu drukarki. Jeśli wszystkie karty powstały, ale brakuje tylko `M3_SHEET_ID`, możesz wpisać identyfikator ręcznie. Jeśli konfiguracja przerwała się wcześniej lub brakuje kart, nie uruchamiaj jej ponownie na częściowo wypełnionym arkuszu: sprawdź błąd i rozpocznij od nowego pustego arkusza.
5. Jeśli chcesz codziennych kopii arkusza, uruchom `wlaczKopie` jako właściciel i zatwierdź ewentualne dodatkowe uprawnienia. Następnie **usuń tymczasowy `Start.gs` i poczekaj na zapis projektu przed wdrożeniem**. Nie udostępniaj wdrożenia zawierającego te funkcje pomocnicze.
6. Wybierz **Wdróż → Nowe wdrożenie**, jako typ wybierz **Aplikacja internetowa**. Ustaw **Uruchamiaj jako: ja** oraz **Kto ma dostęp: każdy, także bez logowania** i zatwierdź wdrożenie. To pozwala monitorowi Windows wysłać własne żądanie z kluczem magazynu; sam arkusz pozostaje prywatny. Jeśli konto Google nie udostępnia dostępu anonimowego, ta metoda synchronizacji nie zadziała na tym koncie. Skopiuj adres wdrożenia kończący się na `/exec` i wpisz **wyłącznie ten adres** do komórki `B4` na karcie `Ustawienia` nowego arkusza. Zapisz zmianę. Instrukcja ustawień wdrożenia jest też w [dokumentacji Google](https://developers.google.com/apps-script/guides/web).
7. Otwórz `/exec` w oknie prywatnym. Powinien pojawić się ekran logowania Magazyn 3D; zaloguj się zapisanym kluczem i sprawdź, czy otwiera się formularz Twojego nowego magazynu. Jeśli pojawia się „Najpierw skonfiguruj własny arkusz”, sprawdź `M3_SHEET_ID`. Jeśli adres lub formularz jest błędny, popraw wdrożenie i `Ustawienia!B4` **przed** instalacją Windows. Nie udostępniaj samego arkusza publicznie.

### 3. Zainstaluj Studio

Po sprawdzeniu formularza Google otwórz rozpakowany folder i **kliknij dwukrotnie `INSTALUJ.cmd`**. W oknie instalatora podaj adres `/exec` z kroku 6 oraz 64 znakowy klucz magazynu z kroku 3. Instalator sam tworzy techniczny token synchronizacji i zapisuje go dla Twojego konta Windows. Nie trzeba zmieniać ustawień wykonywania PowerShell w systemie ani uruchamiać go jako administrator. Drukarkę dodaj po instalacji przez **Wyszukaj drukarki LAN**.

Sukcesem jest komunikat `Magazyn 3D Studio 10.5.28 jest gotowy` oraz skrót **Magazyn 3D** na pulpicie. Otwórz Studio i poczekaj na pierwszy potwierdzony odczyt Google; sam stan „oczekiwanie” tuż po starcie nie oznacza jeszcze błędu. Następnie wybierz **Ustawienia → Aktualizacja programu → Sprawdź aktualizacje**, aby pobrać nowsze wydanie, jeśli jest dostępne. **Ten sam klucz magazynu wpisujesz ponownie tylko przy otwieraniu formularza Google**. Dodaj próbny filament, odśwież magazyn i sprawdź zgodność z arkuszem. Następnie wyszukaj drukarkę w LAN. Przed rozliczeniem wydruku skontroluj przypisane filamenty oraz masy.

Jeśli instalator zgłosi błąd, okno pozostanie otwarte do naciśnięcia klawisza. Zapisz dokładny komunikat. Częściowy folder `%LOCALAPPDATA%\Magazyn3D-K1C` może pozostać; instalator nie nadpisze istniejących danych. Nie usuwaj go bez sprawdzenia zawartości. Jeśli Google nie potwierdzi parowania, sprawdź klucz, adres `/exec`, wdrożenie Apps Script i komórkę `Ustawienia!B4`. Jeżeli ochrona Windows zatrzyma paczkę lub EXE, zgłoś wykrycie; plik EXE nie ma podpisu Windows Authenticode.

## Aktualizacja istniejącej instalacji

Podstawowego instalatora użyj tylko raz. Przy kolejnych wydaniach otwórz **Ustawienia → Aktualizacja programu → Sprawdź aktualizacje**. Studio sprawdzi najnowsze wydanie GitHub, pobierze podpisany pakiet aktualizacji i poprosi o potwierdzenie instalacji. Program zachowuje lokalną konfigurację, token oraz kolejkę. Przed zmianą zrób kopię arkusza Google. Nie podmieniaj ręcznie pojedynczych plików w folderze programu.

Jeśli Studio pokaże ostrzeżenie o starszym Apps Script, pobierz plik `.gs` z najnowszego wydania i wklej jego kod do **istniejącego** projektu. W **Wdróż → Zarządzaj wdrożeniami** edytuj dotychczasowe wdrożenie aplikacji internetowej, wybierz nową wersję kodu i zatwierdź. Zachowasz dotychczasowy adres `/exec` zapisany w arkuszu i Studio. Nie twórz drugiego magazynu.

Nowsze wydanie Apps Script ogranicza odczyty podczas odświeżania magazynu i może potwierdzić aktualność bez odsyłania całej listy. Aby skorzystać ze zmian po stronie Google, zaktualizuj wdrożenie według powyższych kroków. Układ arkusza pozostaje taki sam.

Jeśli pierwszy odczyt trwa długo, w **Ustawienia → Diagnostyka połączeń → Odczyt danych** odczytasz osobno czas oczekiwania na monitor i czas odczytu wraz z zapisem danych.

Jeżeli okno Studio nie działa, użyj `SERWIS.cmd`. Opcja 3 sprawdza aktualizacje z GitHub bez uruchamiania okna; opcja 4 pokazuje wynik. Jeśli wydanie nie jest jeszcze na GitHub, opcja 1 pozwala wskazać pobrany podpisany ZIP. Plik `.zip.sig` z tego samego wydania umieść obok ZIP.

## Połączone komputery i wymiana sekretu

W **Ustawienia → Bezpieczeństwo → Komputery** podaj klucz magazynu Google, aby zobaczyć listę połączonych komputerów i odłączyć wybrany. Po wybraniu **Połącz ponownie** program tworzy nowy sekret, zapisuje go przez Windows DPAPI, a następnie unieważnia poprzedni sekret tego komputera. Jeśli ostatni krok się nie powiedzie, Studio pokaże ostrzeżenie. Na liście mogą być też starsze połączenia bez nazwy z poprzednich wersji; przycisk **Odłącz starsze** unieważnia wszystkie takie połączenia po osobnym potwierdzeniu.

## Przywrócenie po awarii komputera

1. Skopiuj folder wybranej **lokalnej kopii** z poprzedniego komputera na nośnik, który nie jest częścią uszkodzonego dysku. W Studio znajdziesz go przez **Ustawienia → Kopie zapasowe → Otwórz**. Kopia zawiera prywatne dane i zaszyfrowany sekret, więc przechowuj ją prywatnie. Jeśli nie masz już kopii lokalnej, sam arkusz Google nie odtworzy niewysłanej kolejki wydruków.
2. Na nowym profilu Windows **nie twórz drugiego arkusza** i nie uruchamiaj `pierwszaKonfiguracja`. W istniejącym projekcie Apps Script zaktualizuj kod do 10.5.5 i edytuj dotychczasowe wdrożenie, zachowując adres `/exec`. Pobierz pliki z kroku 1, a następnie wykonaj **tylko krok 3: Zainstaluj Studio**, podając adres tego samego wdrożenia i klucz magazynu. Instalacja utworzy nowy sekret synchronizacji. Otwórz Studio, potwierdź dostęp do Google i zamknij okno Studio.
3. Uruchom `SERWIS.cmd` w nowej instalacji, wybierz **12 Przywróć kopię lokalną na nowym komputerze**, wklej pełną ścieżkę folderu wybranej kopii i przeczytaj wynik kontroli. Wpisz `ODTWORZ` dopiero po upewnieniu się, że wskazano właściwy folder.
4. Serwis przywróci lokalną kolejkę, historię wysłanych zadań, przypisania i ustawienia konserwacji. Zachowa nowy sekret DPAPI oraz bieżącą konfigurację Google; nie przeniesie starego cache ani adresów drukarek. Po restarcie sprawdź status Google i oczekujące wydruki, a drukarki wyszukaj ponownie w LAN.

Przywracanie jest przeznaczone dla **świeżej instalacji bez nowych lokalnych operacji**. Serwis odrzuci kopię z innym adresem `/exec` i odmówi nadpisania istniejących danych. Jeśli odtworzyłeś arkusz Google jako *nową kopię* z innym wdrożeniem, nie importuj starej kolejki automatycznie: najpierw porównaj arkusz i oczekujące operacje, aby nie rozliczyć ich podwójnie. Starego `token.dpapi` nie kopiuj na nowe konto Windows.

## Gdy Google nie odpowiada

Otwórz `sync.log` w lokalnym katalogu Studio. Jeśli pojawia się „Najpierw skonfiguruj własny arkusz”, sprawdź, czy wdrożenie `/exec`, adres w `Ustawienia!B4` i właściwość `M3_SHEET_ID` dotyczą tego samego arkusza. Zapisz poprawną właściwość i poczekaj na kolejną próbę synchronizacji. Nie resetuj istniejącego arkusza.

## Bezpieczeństwo i prywatność

Arkusz i wdrożenie Apps Script należą do użytkownika. Token synchronizatora jest szyfrowany przez Windows DPAPI na jego koncie. Nie udostępniaj klucza dostępu ani sekretu synchronizacji w zgłoszeniach błędów. Paczka instalacyjna sprawdza podpis pobranego programu.

Jeżeli zgłaszasz błąd w **Issues**, podaj wersję Studio i Apps Script, model i wersję oprogramowania drukarki, opis czynności oraz fragment logu po usunięciu prywatnych danych.
