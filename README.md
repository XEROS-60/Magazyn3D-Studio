# 🖨️ Magazyn 3D Studio

Magazyn filamentów i rozliczanie wydruków na Windows z własnym arkuszem Google Sheets. Program łączy lokalne okno Studio, formularze w Apps Script i lekki monitor działający w zasobniku. Opisy zmian poszczególnych wydań znajdują się w sekcji **Releases**.

## Co robi program

- Prowadzi karty filamentów, szpul, cen, zakupów, konserwacji i statystyk.
- Pokazuje zdjęcia filamentów z arkusza albo dopasowane kolorystycznie ikony szpul. Umożliwia szybkie dodawanie materiału, zapisywanie zużycia i sprawdzanie niskiego zapasu.
- Zapisuje zakończone wydruki do kolejki lokalnej, również gdy Google jest chwilowo niedostępne.
- Pokazuje drukarki dostępne w sieci LAN i dostępne na nich dane o wydrukach.
- Wiąże wydruk z konkretną drukarką. Gdy użyto kilku filamentów, pozwala wskazać kartę i masę każdego z nich.
- Odejmuje zapas dopiero po końcowym zatwierdzeniu przez użytkownika. Przy ponowieniu synchronizacji sprawdza duplikaty i stan magazynu.
- Oferuje kalkulator kosztów, historię operacji oraz kopie lokalne; kopie arkusza Google można włączyć osobno.
- Sprawdza podpis Ed25519 i sumy SHA-256 paczki aktualizacyjnej przed instalacją.

## Drukarki w LAN

W **Ustawienia → Informacje o drukarce → Wyszukaj drukarki LAN** program szuka urządzeń w lokalnych podsieciach. Można też sprawdzić prywatny adres IP ręcznie, gdy drukarka jest poza skanowanym zakresem. Studio zapamiętuje adresy w obrębie wydania, po aktualizacji skanuje ponownie i pokazuje tylko drukarki, które niedawno odpowiedziały. Zakończone wydruki z kilku wykrytych drukarek trafiają do oddzielnych kolejek i wymagają potwierdzenia materiałów.

| Drukarki rozpoznawane przez Studio | Warunek odczytu |
|---|---|
| **Creality K1**: K1, K1C, K1C 2025, K1 Max, K1 SE i inne modele zgłaszające nazwę zaczynającą się od `K1` | Drukarka musi udostępniać historię wydruków i bieżący stan przez lokalne API na porcie 7125, 7126 lub 4408. Starsza K1C może zostać rozpoznana przez port 9999; połączenie z tym profilem wymaga potwierdzenia. |
| **Pozostałe Creality**: rodziny K2, K3, Ender, CR, Sermoon, Hi, SparkX oraz urządzenia zgłaszające nazwę zaczynającą się od `Creality` | Ten sam warunek API. Samo rozpoznanie nazwy modelu nie oznacza, że dany firmware udostępnia potrzebne dane. Studio nie obiecuje pełnej obsługi każdego modelu z tych rodzin. |
| **Anycubic Kobra 3, Kobra S1, Kobra 3 Max, Kobra 3 V2, Kobra 4, Kobra S1 Max i Kobra X** (`modelId` 20024–20030) | Włącz tryb LAN na ekranie drukarki. Studio rozpoznaje fabryczne HTTP 18910 i próbuje odczytu przez MQTT/TLS 9883. Zakres danych i możliwość połączenia zależą od firmware; na części modeli, zwłaszcza Kobra X, może być wymagany certyfikat klienta slicera, którego Studio nie pobiera ani nie przechowuje. |

Komputer i drukarka muszą być w tej samej sieci, bez izolacji urządzeń w Wi-Fi gościnnym. Do odczytu historii Creality nie jest wymagany dostęp `root` ani stale otwarty Creality Print, jeśli drukarka udostępnia wskazane API. W Anycubic tryb LAN odłącza funkcje chmurowe i zdalne sterowanie aplikacją producenta; przed jego włączeniem sprawdź wersję firmware na ekranie drukarki. Do samego monitorowania nie trzeba zostawiać otwartego slicera. Plik `.3mf` z **Anycubic Slicer Next** jest potrzebny tylko wtedy, gdy chcesz wczytać oszacowanie zużycia każdego filamentu dla wielokolorowego wydruku. Możesz też wpisać masy ręcznie.

Zakres danych zależy od firmware. Jeśli odczyt historii albo stanu nie działa, sprawdź IP, tryb LAN, zaporę i dostępność API. Przy rozliczaniu zawsze potwierdź przypisanie filamentów oraz masy. Studio nie wysyła poleceń rozpoczęcia druku.
Rozpoznawanie modeli Anycubic sprawdzono na odpowiedziach testowych. Obsługa wydruków i zużycia filamentu na każdym fizycznym egzemplarzu oraz wersji firmware wymaga próby na drukarce. Starsze Kobra 2 Pro/Plus/Max i drukarki Photon używają innych interfejsów; Studio nie obsługuje ich automatycznego monitorowania. Plik 3MF z slicera lub ręczne przypisanie materiałów pozostaje dostępne, gdy drukarka nie raportuje rozbicia na filamenty.

## Wymagania

- Windows 10 lub 11 x64 i Windows PowerShell 5.1.
- Microsoft Edge WebView2 Runtime oraz pakiet Microsoft.Web.WebView2 **dokładnie 1.0.2903.40** `.nupkg` do instalacji ręcznej. To dwa różne składniki.
- Własne konto Google i nowy arkusz Google Sheets, którego jesteś właścicielem. Arkusz ma zawierać tylko jedną pustą kartę; nie używaj istniejącego magazynu ani arkusza udostępnionego przez inną osobę.
- Drukarka i komputer w tej samej sieci lokalnej do automatycznego odczytu wydruków. Drukarkę można dodać po pierwszym uruchomieniu.

## Pierwsza instalacja bez kreatora

### 1. Przygotuj pliki

Z jednego wydania w **Releases** pobierz do jednego pustego folderu:

| Plik | Rola |
|---|---|
| `Magazyn3D_Studio_v10_5_27.zip` | Program i narzędzia serwisowe |
| `Magazyn3D_Studio_v10_5_27.zip.sig` | Podpis paczki |
| `publisher-public.key` | Publiczny klucz weryfikacji |
| `Magazyn3D_AppsScript_uniwersalny_10_5_4.gs` | Kod własnego magazynu Google |

Na stronie [Microsoft.Web.WebView2 1.0.2903.40 w NuGet](https://www.nuget.org/packages/Microsoft.Web.WebView2/1.0.2903.40) wybierz **Download package**. Plik w tym samym folderze musi nazywać się `microsoft.web.webview2.1.0.2903.40.nupkg`; jeśli przeglądarka nada inną nazwę, zmień ją przed instalacją. Osobno zainstaluj [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/#download-section), jeśli nie jest obecny. Wybierz instalator Evergreen dla Windows i poczekaj na jego zakończenie. Sam pakiet `.nupkg` nie instaluje Runtime.

SHA-256 paczki ZIP: `42346931462FD615A16B4B66162FFDF38D5EA6B8A9E5466631FD4B90918B8EA6`. Odcisk SHA-256 zdekodowanego klucza publicznego: `ffcb74b10741196ce3d041301ecf227fb0eedddd53232d491a558f9be48c0654`. Jeżeli odciski się różnią, przerwij instalację.

### 2. Utwórz własny magazyn Google

1. Na swoim koncie Google utwórz **nowy, pusty arkusz**. Otwórz w nim **Rozszerzenia → Apps Script**. Zastąp całą domyślną zawartość `Code.gs` kodem z pliku `Magazyn3D_AppsScript_uniwersalny_10_5_4.gs` i zapisz projekt. Nie wklejaj tego kodu do komórek arkusza.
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

Otwórz folder z pobranymi plikami w Eksploratorze. W pasku adresu wpisz `powershell` i naciśnij Enter — otworzy się Windows PowerShell 5.1 w tym folderze. Wklej **cały** poniższy blok i naciśnij Enter. Uruchom go na czystym profilu Windows, bez uprawnień administratora. Podaj adres `/exec` z kroku 6 oraz klucz magazynu z kroku 3. Drukarkę dodaj dopiero po instalacji przyciskiem **Wyszukaj drukarki LAN**; program dobierze wtedy właściwy protokół.

```powershell
$ErrorActionPreference = 'Stop'
if (-not [Environment]::Is64BitOperatingSystem -or -not [Environment]::Is64BitProcess) {
    throw 'Uruchom 64-bitowy Windows PowerShell na Windows x64.'
}
$source = (Get-Location).Path
$zip = Join-Path $source 'Magazyn3D_Studio_v10_5_27.zip'
$sig = "$zip.sig"
$key = Join-Path $source 'publisher-public.key'
$sdkPackage = Join-Path $source 'microsoft.web.webview2.1.0.2903.40.nupkg'
foreach ($file in @($zip, $sig, $key, $sdkPackage)) {
    if (-not (Test-Path -LiteralPath $file -PathType Leaf)) { throw "Brak pliku: $file" }
}
$expectedZip = '42346931462FD615A16B4B66162FFDF38D5EA6B8A9E5466631FD4B90918B8EA6'
if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -ne $expectedZip) {
    throw 'Niezgodny SHA-256 paczki Studio.'
}
$keyBytes = [Convert]::FromBase64String((Get-Content -LiteralPath $key -Raw).Trim())
$sha = [Security.Cryptography.SHA256]::Create()
try { $keyHash = [BitConverter]::ToString($sha.ComputeHash($keyBytes)).Replace('-', '').ToLowerInvariant() }
finally { $sha.Dispose() }
if ($keyHash -ne 'ffcb74b10741196ce3d041301ecf227fb0eedddd53232d491a558f9be48c0654') {
    throw 'Niezgodny odcisk klucza publicznego.'
}
$root = Join-Path $env:LOCALAPPDATA 'Magazyn3D-K1C'
if (Test-Path -LiteralPath $root) { throw 'Na tym koncie istnieje już folder Studio. Użyj aktualizacji albo osobnego profilu Windows.' }
$webapp = (Read-Host 'Wklej adres własnego wdrożenia Apps Script /exec').Trim()
if ($webapp -notmatch '^https://script\.google\.com/macros/s/[A-Za-z0-9_-]+/exec$') { throw 'Nieprawidłowy adres /exec.' }
$accessKey = Read-Host 'Wpisz klucz dostępu do magazynu Google' -AsSecureString
if ($accessKey.Length -ne 64) { throw 'Klucz magazynu musi mieć 64 znaki.' }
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
    $probe = @'
$ErrorActionPreference = 'Stop'
Add-Type -Path (Join-Path $env:M3_SDK_PROBE 'Microsoft.Web.WebView2.Core.dll')
[Microsoft.Web.WebView2.Core.CoreWebView2Environment]::SetLoaderDllFolderPath((Join-Path $env:M3_SDK_PROBE 'x64'))
if (-not [Microsoft.Web.WebView2.Core.CoreWebView2Environment]::GetAvailableBrowserVersionString($null)) {
    throw 'Brak Microsoft Edge WebView2 Runtime.'
}
'@
    $env:M3_SDK_PROBE = $sdk
    try {
        $check = & (Join-Path $env:SystemRoot 'System32\WindowsPowerShell\v1.0\powershell.exe') -NoProfile -NonInteractive -Command $probe 2>&1
        if ($LASTEXITCODE -ne 0) { throw 'Brak działającego Microsoft Edge WebView2 Runtime. Zainstaluj go ze strony Microsoft.' }
    }
    finally { Remove-Item Env:\M3_SDK_PROBE -ErrorAction SilentlyContinue }
    . (Join-Path $packageDir 'system/Security.ps1')
    $plainAccessKey = ([pscredential]::new('local', $accessKey)).GetNetworkCredential().Password
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    try { $syncToken = New-WarehousePairingToken $webapp $plainAccessKey }
    finally { $plainAccessKey = $null }
    $storedToken = ConvertTo-SecureString $syncToken -AsPlainText -Force
    New-Item -ItemType Directory -Path $root | Out-Null
    New-Item -ItemType File -Path (Join-Path $root 'starter-10.5.27.incomplete') | Out-Null
    Copy-Item -LiteralPath $sdk -Destination (Join-Path $root 'webview2') -Recurse
    $config = @{ webapp = $webapp; printer = ''; baseline = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds() }
    [IO.File]::WriteAllText((Join-Path $root 'config.json'), ($config | ConvertTo-Json -Compress), [Text.UTF8Encoding]::new($false))
    [IO.File]::WriteAllText((Join-Path $root 'token.dpapi'), (ConvertFrom-SecureString $storedToken), [Text.Encoding]::ASCII)
    & $exe fresh-install $zip $key
    if ($LASTEXITCODE -ne 0) { throw 'Instalacja nie powiodła się. Zachowano dane do diagnostyki.' }
    Remove-Item -LiteralPath (Join-Path $root 'starter-10.5.27.incomplete')
    Write-Host 'Studio 10.5.27 zainstalowane. Otwórz skrót Magazyn 3D.' -ForegroundColor Green
}
finally {
    if ($accessKey) { $accessKey.Dispose() }
    if ($storedToken) { $storedToken.Dispose() }
    $syncToken = $null
    $tempRoot = [IO.Path]::GetFullPath($env:TEMP).TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
    $workPath = [IO.Path]::GetFullPath($work)
    if ($workPath.StartsWith($tempRoot, [StringComparison]::OrdinalIgnoreCase) -and
        [IO.Path]::GetFileName($workPath) -match '^Magazyn3D-Setup-[a-f0-9]{32}$' -and
        (Test-Path -LiteralPath $workPath)) {
        Remove-Item -LiteralPath $workPath -Recurse -Force
    }
}
```

Sukcesem jest komunikat `Studio 10.5.27 zainstalowane` oraz skrót **Magazyn 3D** na pulpicie. Otwórz Studio i poczekaj na pierwszy potwierdzony odczyt Google; sam stan „oczekiwanie” tuż po starcie nie oznacza jeszcze błędu. Lokalny pulpit korzysta z sekretu zapisanego przez Windows DPAPI. **Ten sam klucz magazynu wpisujesz ponownie tylko przy otwieraniu formularza Google**. Dodaj próbny filament, odśwież magazyn i sprawdź zgodność z arkuszem. Następnie wyszukaj drukarkę w LAN. Przed rozliczeniem rzeczywistego wydruku skontroluj przypisane filamenty oraz masy.

Jeśli skrypt przerwie się przed komunikatem sukcesu, zapisz komunikat błędu. Może pozostać częściowy folder `%LOCALAPPDATA%\Magazyn3D-K1C`; ponowne wklejenie bloku celowo zatrzyma się, żeby nie nadpisać danych. Nie usuwaj tego folderu w ciemno. Po ustaleniu przyczyny przenieś go do kopii zapasowej tylko wtedy, gdy jest to nowa, niedokończona instalacja bez Twoich danych, i ponów instalację na czystym profilu. Jeśli Google nie potwierdzi parowania, sprawdź klucz, adres `/exec`, wdrożenie Apps Script 10.5.4 i komórkę `Ustawienia!B4`.

Jeżeli ochrona Windows zatrzyma paczkę lub EXE, przerwij instalację i zgłoś wykrycie autorowi. Nie wyłączaj ochrony ani nie dodawaj wyjątku w ciemno. Podpis Ed25519 chroni paczkę aktualizacyjną; plik EXE nie ma podpisu Windows Authenticode.

## Aktualizacja istniejącej instalacji

Przed aktualizacją wklej kod Apps Script 10.5.4 do **istniejącego** projektu. W **Wdróż → Zarządzaj wdrożeniami** edytuj dotychczasowe wdrożenie aplikacji internetowej, wybierz nową wersję kodu i zatwierdź; w ten sposób zachowasz dotychczasowy adres `/exec` zapisany w arkuszu i Studio. Nie twórz drugiego magazynu. Dotychczasowy token pozostanie ważny; nowe parowanie komputera będzie używać klucza magazynu. Potem pobierz podpisany ZIP Studio i plik `.zip.sig` z tego samego wydania. Uruchom `SERWIS.cmd` w istniejącej instalacji, wybierz instalację podpisanego ZIP, wskaż paczkę i potwierdź. Program zachowuje lokalną konfigurację, token oraz kolejkę. Przed zmianą zrób kopię arkusza Google. Nie podmieniaj ręcznie pojedynczych plików w folderze programu.

Jeżeli okno Studio nie działa, użyj `SERWIS.cmd`. Opcja 3 sprawdza aktualizacje z GitHub bez uruchamiania okna; opcja 4 pokazuje wynik. Jeśli wydanie nie jest jeszcze na GitHub, opcja 1 pozwala wskazać pobrany podpisany ZIP.

## Połączone komputery i wymiana sekretu

W **Ustawienia → Bezpieczeństwo → Komputery** podaj klucz magazynu Google, aby zobaczyć listę połączonych komputerów i odłączyć wybrany. Po wybraniu **Połącz ponownie** program tworzy nowy sekret, zapisuje go przez Windows DPAPI, a następnie unieważnia poprzedni sekret tego komputera. Jeśli ostatni krok się nie powiedzie, Studio pokaże ostrzeżenie. Na liście mogą być też starsze połączenia bez nazwy z poprzednich wersji; przycisk **Odłącz starsze** unieważnia wszystkie takie połączenia po osobnym potwierdzeniu.

## Przywrócenie po awarii komputera

1. Skopiuj folder wybranej **lokalnej kopii** z poprzedniego komputera na nośnik, który nie jest częścią uszkodzonego dysku. W Studio znajdziesz go przez **Ustawienia → Kopie zapasowe → Otwórz**. Kopia zawiera prywatne dane i zaszyfrowany sekret, więc przechowuj ją prywatnie. Jeśli nie masz już kopii lokalnej, sam arkusz Google nie odtworzy niewysłanej kolejki wydruków.
2. Na nowym profilu Windows **nie twórz drugiego arkusza** i nie uruchamiaj `pierwszaKonfiguracja`. W istniejącym projekcie Apps Script zaktualizuj kod do 10.5.4 i edytuj dotychczasowe wdrożenie, zachowując adres `/exec`. Pobierz pliki z kroku 1, a następnie wykonaj **tylko krok 3: Zainstaluj Studio**, podając adres tego samego wdrożenia i klucz magazynu. Instalacja utworzy nowy sekret synchronizacji. Otwórz Studio, potwierdź dostęp do Google i zamknij okno Studio.
3. Uruchom `SERWIS.cmd` w nowej instalacji, wybierz **12 Przywróć kopię lokalną na nowym komputerze**, wklej pełną ścieżkę folderu wybranej kopii i przeczytaj wynik kontroli. Wpisz `ODTWORZ` dopiero po upewnieniu się, że wskazano właściwy folder.
4. Serwis przywróci lokalną kolejkę, historię wysłanych zadań, przypisania i ustawienia konserwacji. Zachowa nowy sekret DPAPI oraz bieżącą konfigurację Google; nie przeniesie starego cache ani adresów drukarek. Po restarcie sprawdź status Google i oczekujące wydruki, a drukarki wyszukaj ponownie w LAN.

Przywracanie jest przeznaczone dla **świeżej instalacji bez nowych lokalnych operacji**. Serwis odrzuci kopię z innym adresem `/exec` i odmówi nadpisania istniejących danych. Jeśli odtworzyłeś arkusz Google jako *nową kopię* z innym wdrożeniem, nie importuj starej kolejki automatycznie: najpierw porównaj arkusz i oczekujące operacje, aby nie rozliczyć ich podwójnie. Starego `token.dpapi` nie kopiuj na nowe konto Windows.

## Gdy Google nie odpowiada

Otwórz `sync.log` w lokalnym katalogu Studio. Jeśli pojawia się „Najpierw skonfiguruj własny arkusz”, sprawdź, czy wdrożenie `/exec`, adres w `Ustawienia!B4` i właściwość `M3_SHEET_ID` dotyczą tego samego arkusza. Zapisz poprawną właściwość i poczekaj na kolejną próbę synchronizacji. Nie resetuj istniejącego arkusza.

## Bezpieczeństwo i prywatność

Arkusz i wdrożenie Apps Script należą do użytkownika. Token synchronizatora jest szyfrowany przez Windows DPAPI na jego koncie. Nie udostępniaj klucza dostępu ani sekretu synchronizacji w zgłoszeniach błędów. `publisher-public.key` służy do sprawdzenia podpisu pobranej paczki.

Jeżeli zgłaszasz błąd w **Issues**, podaj wersję Studio i Apps Script, model i wersję oprogramowania drukarki, opis czynności oraz fragment logu po usunięciu prywatnych danych.
