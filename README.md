# 🖨️ Magazyn 3D Studio

Magazyn filamentów i rozliczanie wydruków na Windows z własnym arkuszem Google Sheets. Program łączy lokalne okno Studio, formularze w Apps Script i lekki monitor działający w zasobniku. Opisy zmian poszczególnych wydań znajdują się w sekcji **Releases**.

[**Poradnik obsługi na komputerze i telefonie**](PORADNIK.md) · [**Funkcje programu**](#funkcje-programu) · [**Instrukcja**](#instrukcja) · [**Zgodność i informacje techniczne**](#zgodność-i-informacje-techniczne)

## Funkcje programu

### Pulpit i magazyn szpul

- **Pulpit** pokazuje podsumowanie zapasu, niskie stany, oczekujące wydruki, ostatnie zużycie i bieżący stan obsługiwanej drukarki.
- **Magazyn szpul** prowadzi karty filamentów z materiałem, producentem, kolorem, ceną, masą, liczbą szpul i tarą. Karty można wyszukiwać i filtrować według materiału. Dla każdej karty można wybrać zdjęcie z arkusza albo ikonę odwzorowującą kolor lub mieszankę kolorów.
- **Menu magazynu i formularze QR** pozwalają dodać filament, przyjąć dostawę, zapisać zużycie, przeprowadzić inwentaryzację, ustawić tarę, skalibrować otwartą szpulę, wycofać puste szpule, zmienić cenę lub zdjęcie i cofnąć ostatnią operację.
- **Inwentaryzacja** zapisuje masy netto ze spisu i pokazuje różnice. Karta filamentu wskazuje, kiedy ostatnio sprawdzono zapas oraz czy wartość pochodzi z ważenia, z masy nominalnej zamkniętej szpuli czy z późniejszych operacji.

### Drukarki i rozliczenia

- **Monitor LAN** wykrywa drukarki, odczytuje dostępny stan i historię oraz obsługuje kilka urządzeń równocześnie. Każdy automatycznie zapisany wydruk jest przypisany do właściwej drukarki. Lista modeli i zakres odczytu znajdują się w [informacjach o zgodności](#zgodność-drukarek-w-lan).
- **Wydruki / rozliczenia** pozwalają przypisać jedną lub kilka kart filamentów do wydruku, sprawdzić plan zużycia według slotów, wpisać faktyczne gramy, podejrzeć stan po odjęciu i zatwierdzić lub pominąć rozliczenie. Dostępne metadane slicera uzupełniają podgląd.
- **Kolejka offline** przechowuje wydruki i oczekujące operacje lokalnie podczas przerwy w połączeniu z Google. Synchronizacja sprawdza duplikaty oraz stan zapasu przed zapisem. Monitor działa także po schowaniu okna do zasobnika.
- **Historia i koszty** pozwala przejrzeć i filtrować rozliczone wydruki, sprawdzić zapisane materiały, gramy i różnice oraz przeliczyć koszt filamentu według aktualnej ceny w magazynie.

### Planowanie, koszty i eksport

- **Plan i projekty** zapisują lokalne rezerwacje filamentu, pokazują przewidywane braki i zamienniki, pomagają przygotować listę zakupów oraz pozwalają łączyć wydruki z projektem. Zapas w arkuszu zmienia się przy rozliczeniu wydruku lub operacji magazynowej.
- **Statystyki** pokazują zapas według materiałów i historię zużycia. **Kalkulator kosztów** uwzględnia masę filamentu, czas pracy, średnią moc, cenę energii, amortyzację oraz pozostałe koszty.
- **Eksport do Excela** zapisuje lokalny plik `.xlsx` z danymi magazynu, szpul, inwentaryzacji, rezerwacji, zakupów, projektów i historii. Plik jest migawką danych z chwili eksportu.

### Konserwacja, interfejs i ustawienia

- **Konserwacja** prowadzi harmonogram wykonania prac. Można zmienić odstępy, oznaczyć pracę jako wykonaną i otrzymywać przypomnienia w Windows także przy schowanym oknie.
- **Interfejs** ma jasny i ciemny motyw, delikatnie animowane tło inspirowane stołem drukarki oraz przejścia między zakładkami i widokami. Animacja startowa pokazuje kolorowe szpule z magazynu i sygnalizuje stan połączeń przez maksymalnie 20 sekund. Przy pierwszym otwarciu na danym profilu okno Studio pojawia się bez animacji startowej. Sygnały stanu logo działają niezależnie od przełącznika animacji.
- **Diagnostyka** pokazuje stan Google, drukarek, wykrycia slicera, kolejki i czasu odczytu. Można ręcznie zlecić synchronizację, otworzyć dziennik i wykonać próbne rozliczenie na wydzielonej karcie testowej F011.
- **Kopie i przywracanie** obejmują kopię lokalną, sprawdzenie jej plików oraz podgląd przed odtworzeniem. Kopie arkusza Google można włączyć osobno.
- **Bezpieczeństwo i aktualizacje** obejmują sprawdzanie integralności plików, rejestr bezpieczeństwa, ponowne połączenie z magazynem i zarządzanie zapisanymi połączeniami. Aktualizator sprawdza podpis paczki i uruchomienie programu, a po nieudanym starcie próbuje przywrócić poprzednie podpisane wydanie. Studio powiadamia także o nowszym Apps Script dostępnym w wydaniu GitHuba.

## Instrukcja

### Wymagania

- Windows 10 lub 11 x64 i Windows PowerShell 5.1.
- Microsoft Edge WebView2 Runtime. Instalator pobiera i sprawdza wymagane biblioteki Microsoft.Web.WebView2 1.0.2903.40. Jeżeli Runtime nie jest zainstalowany, pobierz go z [witryny Microsoft](https://developer.microsoft.com/microsoft-edge/webview2/#download-section).
- Własne konto Google i nowy arkusz Google Sheets, którego jesteś właścicielem. Arkusz ma zawierać tylko jedną pustą kartę; nie używaj istniejącego magazynu ani arkusza udostępnionego przez inną osobę.
- Drukarka i komputer w tej samej sieci lokalnej do automatycznego odczytu wydruków. Drukarkę można dodać po pierwszym uruchomieniu.

### Pierwsza instalacja

#### 1. Przygotuj pliki

Z wydania **10.5.28** w **Releases** pobierz podstawowy [Magazyn3D_Instalator_v10_5_28.zip](https://github.com/XEROS-60/Magazyn3D-Studio/releases/download/instalatorv10.5.28/Magazyn3D_Instalator_v10_5_28.zip) i rozpakuj całą paczkę do nowego folderu. Ten instalator służy do pierwszej instalacji; kolejne wersje pobierzesz już z poziomu Studio. W folderze znajdują się `INSTALUJ.cmd`, kod magazynu Google `Magazyn3D_AppsScript_uniwersalny_10_5_12.gs` oraz podpisana paczka Studio. Nie uruchamiaj `INSTALUJ.cmd` bez rozpakowania wszystkich plików. Instalacja odbywa się na Twoim zwykłym koncie Windows; nie wybieraj „Uruchom jako administrator”.

SHA-256 paczki instalacyjnej: `3c37374dd81395d6717aa85368ef3b6629195be9c1318bbf0884ba8d48066077`.

Instalator sprawdza SHA-256 paczki Studio (`3cddb3b34585a77b535a2e99fa267854a617d6b8efb1b7b1a38603b86b99837d`), jej podpis Ed25519 oraz podpisy bibliotek Microsoft. Biblioteki WebView2 pobierze automatycznie z NuGet. Jeżeli sieć blokuje pobieranie, możesz umieścić w tym samym folderze plik `microsoft.web.webview2.1.0.2903.40.nupkg` z [NuGet](https://www.nuget.org/packages/Microsoft.Web.WebView2/1.0.2903.40). Microsoft Edge WebView2 Runtime jest osobnym składnikiem; jeśli instalator zgłosi jego brak, zainstaluj go ze [strony Microsoft](https://developer.microsoft.com/microsoft-edge/webview2/#download-section) i uruchom `INSTALUJ.cmd` ponownie.

#### 2. Utwórz własny magazyn Google

1. Na swoim koncie Google utwórz **nowy, pusty arkusz**. Otwórz w nim **Rozszerzenia → Apps Script**. Zastąp całą domyślną zawartość `Code.gs` kodem z pliku `Magazyn3D_AppsScript_uniwersalny_10_5_12.gs` i zapisz projekt. Nie wklejaj tego kodu do komórek arkusza.
2. W edytorze Apps Script dodaj tymczasowy plik skryptu `Start.gs`, wklej poniższe funkcje i zapisz. To dzięki nim uruchomisz konfigurację z menu funkcji edytora:

   ```javascript
   function pierwszaKonfiguracja() { m3Initialize_(); }
   function odzyskajKlucz() { securityRotateAccess_(); }
   function wlaczKopie() { instalujKopieZapasowe_(); }
   ```

3. Z listy funkcji wybierz `pierwszaKonfiguracja` i uruchom ją **jako właściciel arkusza**. Zatwierdź wymagane uprawnienia tylko dla własnego projektu. Poczekaj na zakończenie bez błędu i komunikat `MAGAZYN GOTOWY` w dzienniku wykonania. Znajdź w nim `KLUCZ DOSTĘPU DO MAGAZYNU` i zapisz ten **64 znakowy klucz szesnastkowy** prywatnie. To jedyny klucz wpisywany podczas pierwszej instalacji Windows. Nie generuj ani nie wklejaj tokenu drukarki lub synchronizacji. Skrypt sam tworzy karty magazynu, ustawia strefę arkusza na `Europe/Warsaw` i ustawienia formuł na `en_US`; nie zmieniaj ich podczas instalacji. Powstaje też karta **Wydruki**. Jeśli konfiguracja zakończyła się prawidłowo, ale nie zapisałeś klucza, uruchom `odzyskajKlucz` i zapisz `NOWY KLUCZ DOSTĘPU`; poprzedni klucz stanie się nieważny.
4. W **Ustawienia projektu → Właściwości skryptu** sprawdź `M3_SHEET_ID` i `SEC_ACCESS_HASH`. Pierwsza wartość ma być identyfikatorem tego arkusza z adresu między `/d/` a `/edit`; druga jest skrótem klucza, **nie** samym kluczem. `SEC_SYNC_HASHES` powstanie dopiero po połączeniu programu Windows z magazynem. Nie wpisuj żadnego z tych sekretów ręcznie ani nie dodawaj tokenu drukarki. Jeśli wszystkie karty powstały, ale brakuje tylko `M3_SHEET_ID`, możesz wpisać identyfikator ręcznie. Jeśli konfiguracja przerwała się wcześniej lub brakuje kart, nie uruchamiaj jej ponownie na częściowo wypełnionym arkuszu: sprawdź błąd i rozpocznij od nowego pustego arkusza.
5. Jeśli chcesz codziennych kopii arkusza, uruchom `wlaczKopie` jako właściciel i zatwierdź ewentualne dodatkowe uprawnienia. Następnie **usuń tymczasowy `Start.gs` i poczekaj na zapis projektu przed wdrożeniem**. Nie udostępniaj wdrożenia zawierającego te funkcje pomocnicze.
6. Wybierz **Wdróż → Nowe wdrożenie**, jako typ wybierz **Aplikacja internetowa**. Ustaw **Uruchamiaj jako: ja** oraz **Kto ma dostęp: każdy, także bez logowania** i zatwierdź wdrożenie. To pozwala monitorowi Windows wysłać własne żądanie z kluczem magazynu; sam arkusz pozostaje prywatny. Jeśli konto Google nie udostępnia dostępu anonimowego, ta metoda synchronizacji nie zadziała na tym koncie. Skopiuj adres wdrożenia kończący się na `/exec` i wpisz **wyłącznie ten adres** do komórki `B4` na karcie `Ustawienia` nowego arkusza. Zapisz zmianę. Instrukcja ustawień wdrożenia jest też w [dokumentacji Google](https://developers.google.com/apps-script/guides/web).
7. Otwórz `/exec` w oknie prywatnym. Powinien pojawić się ekran logowania Magazyn 3D; zaloguj się zapisanym kluczem i sprawdź, czy otwiera się formularz Twojego nowego magazynu. Jeśli pojawia się „Najpierw skonfiguruj własny arkusz”, sprawdź `M3_SHEET_ID`. Jeśli adres lub formularz jest błędny, popraw wdrożenie i `Ustawienia!B4` **przed** instalacją Windows. Nie udostępniaj samego arkusza publicznie.

#### 3. Zainstaluj Studio

Po sprawdzeniu formularza Google otwórz rozpakowany folder i **kliknij dwukrotnie `INSTALUJ.cmd`**. W oknie instalatora podaj adres `/exec` z kroku 6 oraz 64 znakowy klucz magazynu z kroku 3. Instalator sam tworzy techniczny token synchronizacji i zapisuje go dla Twojego konta Windows. Nie trzeba zmieniać ustawień wykonywania PowerShell w systemie ani uruchamiać go jako administrator. Drukarkę dodasz po instalacji według [instrukcji połączenia w LAN](#podłącz-drukarkę-i-zezwól-w-zaporze-windows).

Sukcesem jest komunikat `Magazyn 3D Studio 10.5.28 jest gotowy` oraz skrót **Magazyn 3D** na pulpicie. Otwórz Studio i poczekaj na pierwszy potwierdzony odczyt Google; sam stan „oczekiwanie” tuż po starcie nie oznacza jeszcze błędu. Następnie wybierz **Ustawienia → Aktualizacja programu → Sprawdź aktualizacje**, aby pobrać nowsze wydanie, jeśli jest dostępne. **Ten sam klucz magazynu wpisujesz ponownie tylko przy otwieraniu formularza Google**. Dodaj próbny filament, odśwież magazyn i sprawdź zgodność z arkuszem. Następnie wyszukaj drukarkę w LAN. Przed rozliczeniem wydruku skontroluj przypisane filamenty oraz masy.

Jeśli instalator zgłosi błąd, okno pozostanie otwarte do naciśnięcia klawisza. Zapisz dokładny komunikat. Częściowy folder `%LOCALAPPDATA%\Magazyn3D-K1C` może pozostać; instalator nie nadpisze istniejących danych. Nie usuwaj go bez sprawdzenia zawartości. Jeśli Google nie potwierdzi parowania, sprawdź klucz, adres `/exec`, wdrożenie Apps Script i komórkę `Ustawienia!B4`. Jeżeli ochrona Windows zatrzyma paczkę lub EXE, zgłoś wykrycie; plik EXE nie ma podpisu Windows Authenticode.

### Podłącz drukarkę i zezwól w Zaporze Windows

1. Połącz komputer i drukarkę z tą samą zaufaną siecią lokalną. Wi-Fi dla gości może izolować urządzenia od siebie.
2. W Studio wybierz **Ustawienia → Informacje o drukarce → Wyszukaj drukarki LAN**. Podczas skanowania Studio nasłuchuje ogłoszeń drukarek w sieci lokalnej. Zapora Windows może poprosić o zgodę na dostęp do sieci dla `Magazyn3D.exe`.
3. Jeśli pojawi się pytanie zapory, zaznacz **Sieci prywatne** i wybierz **Zezwalaj na dostęp**. Pole **Sieci publiczne** pozostaw wyłączone. Jeśli wcześniej odmówiłeś, zmień ustawienie w **Zabezpieczenia Windows → Zapora i ochrona sieci → Zezwalaj aplikacji na dostęp przez zaporę**, a potem ponów wyszukiwanie. [Pomoc Microsoft dotycząca Zapory Windows](https://support.microsoft.com/en-us/windows/security/windows-security/firewall-and-network-protection-in-the-windows-security-app)
4. Wybierz drukarkę z listy albo skorzystaj z opcji sprawdzenia prywatnego adresu IP. Przy standardowych ustawieniach zapory możesz dodać Bambu Lab ręcznie po IP nawet wtedy, gdy automatyczne wykrywanie jej pominęło.

#### Dodawanie Bambu Lab

1. Na ekranie drukarki odczytaj prywatny adres IP, numer seryjny i ośmioznakowy kod dostępu LAN. Lokalny odczyt musi być dostępny w ustawieniach sieci drukarki.
2. W Studio wybierz **Ustawienia → Informacje o drukarce → Wyszukaj drukarki LAN**. Zaznacz Bambu Lab i wybierz **Połącz wybraną**. Jeśli urządzenia nie ma na liście, wybierz **Dodaj Bambu Lab**.
3. Porównaj IP i numer seryjny z tym, co pokazuje drukarka, wpisz kod LAN i kliknij **Połącz**. Studio potwierdzi raport stanu i zapisze kod dla bieżącego konta Windows. Każdą dodatkową drukarkę dodaj w ten sam sposób.
4. Zostaw uruchomione Studio lub jego monitor w zasobniku na czas druku. Po wykrytym zakończeniu zadanie pojawi się w **Wydruki / rozliczenia**. Zaobserwowane sloty AMS pomogą w wyborze kart filamentu. Wpisz masę, dodaj brakujące materiały i dopiero wtedy zatwierdź odjęcie.

Do rozliczania AMS HT, AMS 3H, AMS 3P i pozostałych podajników z rozszerzoną numeracją wdroż aktualny Apps Script z wydania Studio. Monitor odbiera aktualizacje podczas druku. Zadanie wykonane w całości podczas braku połączenia może pozostać niezarejestrowane. Masy każdego koloru i ilość odpadu trzeba potwierdzić przy rozliczeniu.

#### Anycubic Cloud

1. Dodaj drukarki do swojego konta w aplikacji Anycubic. Na drukarkach zostaw włączone połączenie z chmurą producenta.
2. W Studio wybierz **Ustawienia → Informacje o drukarce → Połączenie drukarek Anycubic → Anycubic Cloud → Połącz z Anycubic Cloud**.
3. Zaloguj się na stronie Anycubic otwartej przez program. Po powrocie do panelu chmury kliknij **Rozpocznij odczyt**. Pierwsze dane mogą pojawić się po około minucie.
4. Przed zmianą trybu zakończ bieżące wydruki. Aby wrócić do połączenia lokalnego, wybierz **LAN** w Studio i przełącz drukarkę zgodnie z jej instrukcją.

Studio odczytuje dane z sesji webowej Anycubic. Dostępność firmware, postępu i planu materiałów zależy od danych zwracanych przez chmurę. Zużycie potwierdzasz w **Wydruki / rozliczenia**. Zostaw Studio w zasobniku podczas druku, żeby program mógł wykryć zadanie. Gdy sesja przestanie działać, wybierz **Połącz z Anycubic Cloud** i zaloguj się ponownie.

#### Dodawanie Anycubic Kobra 4 i Kobra S1 Max przez LAN

1. Na ekranie każdej drukarki otwórz **Ustawienia → Sieć → Tryb LAN** i włącz ten tryb. Sprawdź adres IPv4 wyświetlany na ekranie. Po włączeniu trybu LAN funkcje chmurowe producenta stają się niedostępne. [Instrukcja Kobra 4](https://wiki.anycubic.com/en/fdm-3d-printer/kobra-4-combo/lan-connection-guide) · [Instrukcja Kobra S1 Max](https://wiki.anycubic.com/en/fdm-3d-printer/kobra-s1-max-combo/lan-connection-guide)
2. W Studio wybierz **Wyszukaj drukarki LAN**. Jeśli którejś brakuje, wpisz jej adres i wybierz **Sprawdź IP**. Gdy pojawi się na liście, wybierz **Połącz wybraną**. Powtórz dla drugiej drukarki.
3. Jeżeli Studio nadal nie widzi drukarki po IP, sprawdź z tego samego komputera, czy pojawia się w sekcji LAN programu Anycubic Slicer Next. W PowerShell możesz sprawdzić dostęp do usługi wykrywania poleceniem `Test-NetConnection -ComputerName ADRES_IP_DRUKARKI -Port 18910 -InformationLevel Quiet`. Wynik `False` oznacza, że komputer nie zestawił połączenia z tym portem. Jeśli drukarka jest widoczna, lecz odczyt stanu nie działa, sprawdź w ten sam sposób port `9883` i odczytaj komunikat Studio.

Wykrycie uruchomionego slicera i odczyt drukarki są sprawdzane osobno. Studio może odczytywać drukarkę przy zamkniętym slicerze, jeśli drukarka udostępnia lokalne API.

### Codzienna obsługa

Jeśli w starszym arkuszu pozostała nazwa dedykowana jednemu modelowi, po wdrożeniu nowego Apps Script właściciel arkusza może uruchomić funkcję `ujednolicNazweArkuszaWydrukow`. Funkcja zmienia nazwę istniejącej karty na **Wydruki**, zachowując historię i odwołania w arkuszu.

- **Rozlicz wydruk.** W **Wydruki / rozliczenia** wybierz kartę dla każdego użytego filamentu, sprawdź gramy i zatwierdź odjęcie. Przy przerwanym druku wpisz ilość faktycznie zużytą. Przed ważnym wydrukiem zważ szpulę, jeśli dostępny zapas jest bliski planowanemu zużyciu.
- **Ustaw próg niskiego zapasu.** Wpisz procent masy nominalnej w komórce `Ustawienia!B2`. Przyjmij próg odpowiadający co najmniej **10 g na najmniejszej używanej szpuli**. Dla 1 kg to minimum 1%, a dla 250 g minimum 4%.
- **Zmień animacje lub motyw.** Przełączniki znajdziesz w **Ustawienia → Interfejs i wydajność**.

### Aktualizacja istniejącej instalacji

Podstawowego instalatora użyj tylko raz. Przy kolejnych wydaniach otwórz **Ustawienia → Aktualizacja programu → Sprawdź aktualizacje**. Studio sprawdzi najnowsze wydanie GitHub, pobierze podpisany pakiet aktualizacji i poprosi o potwierdzenie instalacji. Program zachowuje lokalną konfigurację, token oraz kolejkę. Przed zmianą zrób kopię arkusza Google. Nie podmieniaj ręcznie pojedynczych plików w folderze programu.

Jeśli Studio pokaże ostrzeżenie o starszym Apps Script, pobierz plik `.gs` z najnowszego wydania i wklej jego kod do **istniejącego** projektu. Po zapisaniu zmian w **Wdróż → Zarządzaj wdrożeniami** edytuj dotychczasowe wdrożenie aplikacji internetowej, wybierz nową wersję kodu i zatwierdź. Zachowasz dotychczasowy adres `/exec` zapisany w arkuszu i Studio. Nie twórz drugiego magazynu.

Nowsze wydanie Apps Script ogranicza odczyty podczas odświeżania magazynu i może potwierdzić aktualność bez odsyłania całej listy. Aby skorzystać ze zmian po stronie Google, zaktualizuj wdrożenie według powyższych kroków. Układ arkusza pozostaje taki sam.

Jeśli pierwszy odczyt trwa długo, w **Ustawienia → Diagnostyka połączeń → Odczyt danych** odczytasz osobno czas oczekiwania na monitor i czas odczytu wraz z zapisem danych.

Jeżeli okno Studio nie działa, użyj `SERWIS.cmd`. Opcja 3 sprawdza aktualizacje z GitHub bez uruchamiania okna; opcja 4 pokazuje wynik. Jeśli wydanie nie jest jeszcze na GitHub, opcja 1 pozwala wskazać pobrany podpisany ZIP. Plik `.zip.sig` z tego samego wydania umieść obok ZIP.

### Połączone komputery i wymiana sekretu

W **Ustawienia → Bezpieczeństwo → Komputery** podaj klucz magazynu Google, aby zobaczyć listę połączonych komputerów i odłączyć wybrany. Po wybraniu **Połącz ponownie** program tworzy nowy sekret, zapisuje go przez Windows DPAPI, a następnie unieważnia poprzedni sekret tego komputera. Jeśli ostatni krok się nie powiedzie, Studio pokaże ostrzeżenie. Na liście mogą być też starsze połączenia bez nazwy z poprzednich wersji; przycisk **Odłącz starsze** unieważnia wszystkie takie połączenia po osobnym potwierdzeniu.

### Przywrócenie po awarii komputera

1. Skopiuj folder wybranej **lokalnej kopii** z poprzedniego komputera na nośnik, który nie jest częścią uszkodzonego dysku. W Studio znajdziesz go przez **Ustawienia → Kopie zapasowe → Otwórz**. Kopia zawiera prywatne dane i zaszyfrowany sekret, więc przechowuj ją prywatnie. Jeśli nie masz już kopii lokalnej, sam arkusz Google nie odtworzy niewysłanej kolejki wydruków.
2. Na nowym profilu Windows **nie twórz drugiego arkusza** i nie uruchamiaj `pierwszaKonfiguracja`. Jeśli kod istniejącego projektu Apps Script wymaga aktualizacji, wdroż plik z najnowszego wydania Studio, zachowując adres `/exec`. Pobierz pliki według punktu **1. Przygotuj pliki** w instrukcji pierwszej instalacji, a następnie wykonaj **3. Zainstaluj Studio**, podając adres tego samego wdrożenia i klucz magazynu. Instalacja utworzy nowy sekret synchronizacji. Otwórz Studio, potwierdź dostęp do Google i zamknij okno Studio.
3. Uruchom `SERWIS.cmd` w nowej instalacji, wybierz **12 Przywróć kopię lokalną na nowym komputerze**, wklej pełną ścieżkę folderu wybranej kopii i przeczytaj wynik kontroli. Wpisz `ODTWORZ` dopiero po upewnieniu się, że wskazano właściwy folder.
4. Serwis przywróci lokalną kolejkę, historię wysłanych zadań, przypisania i ustawienia konserwacji. Zachowa nowy sekret DPAPI oraz bieżącą konfigurację Google; nie przeniesie starego cache ani adresów drukarek. Po restarcie sprawdź status Google i oczekujące wydruki, a drukarki wyszukaj ponownie w LAN.

Przywracanie jest przeznaczone dla **świeżej instalacji bez nowych lokalnych operacji**. Serwis odrzuci kopię z innym adresem `/exec` i odmówi nadpisania istniejących danych. Jeśli odtworzyłeś arkusz Google jako *nową kopię* z innym wdrożeniem, nie importuj starej kolejki automatycznie: najpierw porównaj arkusz i oczekujące operacje, aby nie rozliczyć ich podwójnie. Starego `token.dpapi` nie kopiuj na nowe konto Windows.

### Gdy Google nie odpowiada

Otwórz `sync.log` w lokalnym katalogu Studio. Jeśli pojawia się „Najpierw skonfiguruj własny arkusz”, sprawdź, czy wdrożenie `/exec`, adres w `Ustawienia!B4` i właściwość `M3_SHEET_ID` dotyczą tego samego arkusza. Zapisz poprawną właściwość i poczekaj na kolejną próbę synchronizacji. Nie resetuj istniejącego arkusza.

### Zgłoszenie błędu

W **Issues** podaj wersję Studio i Apps Script, model i wersję oprogramowania drukarki oraz kroki prowadzące do problemu. Dołącz fragment dziennika po usunięciu prywatnych danych, w tym klucza magazynu, kodów LAN i tokenu synchronizacji.

## Zgodność i informacje techniczne

### Zgodność drukarek w LAN

| Drukarki rozpoznawane przez Studio | Warunek odczytu |
|---|---|
| **Creality K1** – K1, K1C, K1C 2025, K1 Max, K1 SE i inne modele zgłaszające nazwę zaczynającą się od `K1` | Drukarka musi udostępniać historię wydruków i bieżący stan przez lokalne API na porcie 7125, 7126 lub 4408. Starsza K1C może zostać rozpoznana przez port 9999; połączenie z tym profilem wymaga potwierdzenia. |
| **Pozostałe Creality** – rodziny K2, K3, Ender, CR, Sermoon, Hi, SparkX oraz urządzenia zgłaszające nazwę zaczynającą się od `Creality` | Zakres zależy od tego, czy firmware konkretnego modelu udostępnia stan i historię przez to samo API. |
| **Anycubic Kobra 3, Kobra S1, Kobra 3 Max, Kobra 3 V2, Kobra 4, Kobra S1 Max i Kobra X** (`modelId` 20024–20030) | Studio korzysta z HTTP 18910 do wykrycia urządzenia oraz z MQTT/TLS 9883 do odczytu stanu w fabrycznym trybie LAN. Zakres danych i możliwość połączenia zależą od firmware; na części modeli, zwłaszcza Kobra X, może być wymagany certyfikat klienta slicera, którego Studio nie pobiera ani nie przechowuje. |
| **Snapmaker U1**, **Elegoo Neptune 4, 4 Pro, 4 Plus, 4 Max i OrangeStorm Giga**, inne drukarki z lokalnym Moonrakerem | Studio odczytuje bieżące zadanie z API na porcie 7125 lub przez lokalny serwer HTTP na porcie 80. Do automatycznego importu zakończonych wydruków potrzebny jest moduł historii Moonrakera. |
| **Bambu Lab A1 mini, A1, A2L, P1P, P1S, P2S, P3C, X1, X1 Carbon, X1E, X2D, H2S, H2D, H2D Pro, H2C, H3C** | Studio rozpoznaje udokumentowane identyfikatory LAN. Odczyt stanu, postępu i obserwowanych podajników korzysta z MQTT/TLS na porcie 8883. Automatyczny wpis do rozliczenia wymaga odebrania rozpoczęcia lub trwania pracy oraz raportu końcowego. Poszczególne wersje firmware wymagają sprawdzenia na urządzeniu. |
| **PrusaLink, Flashforge, Elegoo Centauri Carbon** | Studio może wykryć urządzenie podczas skanowania LAN. Zakres tej integracji obejmuje wykrycie, a automatyczny import historii z ich fabrycznych protokołów pozostaje niedostępny. |

Adresy wykrytych urządzeń są zapamiętywane na czas wydania. Po aktualizacji Studio ponawia skan LAN. Zakres danych różni się zależnie od firmware. Działające lokalne API pozwala odczytywać drukarkę bez ciągle otwartego slicera. Studio odczytuje stan urządzeń i historię wydruków. Rozpoczynanie druku odbywa się w slicerze lub na drukarce.

W Anycubic włączenie fabrycznego trybu LAN wyłącza funkcje chmurowe producenta. Starsze Kobra 2 Pro, Plus i Max oraz drukarki Photon używają innych interfejsów, dla których Studio nie ma automatycznego odczytu. Rozpoznawanie nowych wariantów drukarek i rozliczenia zweryfikowano również na odpowiedziach symulowanych. Zgodność zależy od modelu, firmware i włączonych usług LAN.

### Metadane slicerów

Studio odczytuje dostępne dane z pliku przypisanego do zadania przez drukarkę. Obsługuje komentarze G-code z Creality Print, Anycubic Slicer Next, Orca Slicer, UltiMaker Cura, PrusaSlicer, Bambu Studio, Simplify3D, SuperSlicer, FlashPrint, QIDI Studio i Elegoo Slicer. Rozpoznaje także nagłówek FlashPrint GX oraz oszacowanie zużycia w jednopłytowym 3MF zapisanym po krojeniu, o ile połączenie z drukarką udostępnia taki plik.

Każdy slot z danymi slicera może otrzymać osobną kartę filamentu i masę. Jeżeli plik podaje samą długość, gramy trzeba podać przy rozliczeniu, chyba że profil zawiera również średnicę i gęstość. Pliki Prusa `.bgcode` i projekty 3MF bez planu po krojeniu wymagają ręcznego ustalenia ilości w karcie wydruku.

### Szacowany zapas filamentu

Wyświetlona masa pozostałego filamentu jest szacunkiem. Zużycie podane przez slicer lub drukarkę, resztki i straty materiału mogą różnić się od stanu faktycznego.

Domyślny próg niskiego zapasu to 20% masy nominalnej. Procent odpowiadający 10 g można obliczyć ze wzoru `10 g / masa nominalna szpuli × 100%`.

### Bezpieczeństwo i prywatność

Arkusz i wdrożenie Apps Script należą do użytkownika. Windows DPAPI chroni lokalny token synchronizacji i zapisane kody LAN Bambu Lab na koncie Windows użytkownika. Instalator weryfikuje podpis Ed25519 i sumy SHA-256 pobranego programu. Automatyczna próba przywrócenia programu po nieudanej aktualizacji jest dostępna przy aktualizacji z już zainstalowanego Studio 10.5.29 lub nowszego.
