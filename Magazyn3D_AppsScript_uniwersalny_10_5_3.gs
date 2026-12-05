function arkuszId_(){const id=PropertiesService.getScriptProperties().getProperty('M3_SHEET_ID');if(!id)throw Error('Najpierw skonfiguruj własny arkusz.');return id;}
function materialy_() {
    return ss_().getSheetByName('Ustawienia').getRange('D2:D200').getDisplayValues().flat().map(x => x.trim()).filter(Boolean);
}

function ss_() {
    return SpreadsheetApp.openById(arkuszId_());
}

function baza_() {
    const u=String(ss_().getSheetByName('Ustawienia').getRange('B4').getValue()).trim();if(!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(u))throw Error('Niepoprawny adres aplikacji.');return u;
}

function url_(id) {
    return baza_() + '?id=' + encodeURIComponent(id);
}

function rekord_(id) {
    if (id === 'F011') throw Error('F011 jest zarezerwowany dla środowiska testowego.');
    const s = ss_().getSheetByName('Magazyn');
    const rows = s.getRange(2, 1, Math.max(1, s.getLastRow() - 1), 24).getValues();
    const found = rows.filter(r => String(r[0]).trim() === id);
    if (found.length !== 1)
        throw Error('Nie znaleziono filamentu lub ID jest powielone.');
    return found[0];
}

function dane_(id) {
    const r = rekord_(id), p = ss_().getSheetByName('Ustawienia').getRange('B2:B3').getValues();
    return {
        id, szpule: stanSzpul_(id, Number(r[16])), kalibracja: stanKalibracji_(id), nazwa: String(r[1]), opis: [r[4], r[2], r[3]].join(' | '), stock: Number(r[9]), count: Number(r[16]), ready: r[9] !== '' && r[16] !== '' && typeof r[9] === 'number' && typeof r[16] === 'number' && r[9] >= 0 && r[16] >= 0, level: Number(r[10]) || 0, low: Number(p[0][0]), mid: Number(p[1][0]), tare: typeof r[23] === 'number' ? r[23] : '', nominal: typeof r[5] === 'number' && r[5] > 0 ? r[5] : '', inventoryReady: typeof r[9] === 'number' && typeof r[16] === 'number', price: r[7] === '' ? '--' : r[7], photo: adresZdjecia_(id), url: url_(id)
    };
}

function blokada_(fn) {
    const l = LockService.getScriptLock();
    l.waitLock(30000);
    try {
        return fn();
    }
    finally {
        l.releaseLock();
    }
}

function liczba_(v, integer, zero) {
    if (v === null || String(v).trim() === '')
        throw Error('Uzupełnij wartości liczbowe.');
    const n = Number(String(v).trim().replace(',', '.'));
    if (!Number.isFinite(n) || (zero ? n < 0 : n <= 0) || (integer && !Number.isSafeInteger(n)))
        throw Error('Nieprawidłowa wartość liczbowa.');
    return n;
}

// Cena referencyjna za 1 kg; brak informacji zapisujemy jako tekst --.
function cena_(v) {
    const s = String(v == null ? '' : v).trim();
    if (s === '' || s === '--') return '--';
    if (!/^\d+(?:[.,]\d{1,2})?$/.test(s))
        throw Error('Podaj cenę za 1 kg, np. 49,90, lub --.');
    return liczba_(s.replace(',', '.'), false, true);
}

function tekst_(v) {
    const s = String(v || '').trim();
    if (!s || s.length > 150 || /[\x00-\x1f\x7f]/.test(s) || secFormula_(s))
        throw Error('Wpisz poprawną nazwę, producenta i kolor.');
    return s;
}

function nowyFilament_(f) {
    return blokada_(() => {
        const name = tekst_(f.name), brand = tekst_(f.brand), color = tekst_(f.color), mat = String(f.mat);
        if (!materialy_().includes(mat))
            throw Error('Nieznany materiał.');
        const link = String(f.link || '').trim();
        const notes = String(f.notes || '').trim();
        const photo = zdjecie_(f.photo);
        const tare = tara_(f.tare);
        if (link && !/^https?:\/\/[^\s]+$/i.test(link)) throw Error('Podaj poprawny adres URL.');
        if (notes.length > 1000 || secFormula_(notes)) throw Error('Nieprawidłowe notatki.');
        const qty = liczba_(f.qty, true, false), mass = liczba_(f.mass, false, false), price = cena_(f.price), total = qty * mass;
        if (!Number.isFinite(total))
            throw Error('Nieprawidłowa masa.');
        const ss = ss_(), s = ss.getSheetByName('Magazyn'), qr = ss.getSheetByName('Kody QR');
        const rows = s.getRange(2, 1, Math.max(200, s.getLastRow() - 1), 24).getValues();
        const norm = x => String(x).trim().toLowerCase();
        if (rows.some(r => r[0] && [r[1], r[2], r[3], r[4]].map(norm).join('|') === [name, mat, color, brand].map(norm).join('|')))
            throw Error('Ten filament już istnieje. Użyj jego QR i wybierz dostawę.');
        let max = 0; // F011 jest zarezerwowany dla testów.
        rows.forEach(r => {
            const m = String(r[0]).match(/^F(\d+)$/i);
            if (m)
                max = Math.max(max, Number(m[1]));
        });
        const id = 'F' + String(max + 1 === 11 ? 12 : max + 1).padStart(3, '0');
        const idx = rows.slice(0, 200).findIndex(r => r.slice(0, 8).every(v => v === '') && r[13] === '' && r[14] === '' && r[20] === '' && r[21] === '' && r[22] === '' && r[23] === '');
        if (idx < 0)
            throw Error('Wykorzystano 200 przygotowanych miejsc. Rozszerz arkusz przed dodaniem następnych.');
        const row = idx + 2;
        if (!s.getRange(row, 9).getFormula() || !s.getRange(row, 17).getFormula() || !qr.getRange(row, 3).getFormula())
            throw Error('Brakuje formuł w tym wierszu. Sprawdź arkusz.');
        s.getRange(row, 1, 1, 8).setValues([[id, secCell_(name), secCell_(mat), secCell_(color), secCell_(brand), mass, 0, price]]);
        s.getRange(row, 15).setValue(0);
        s.getRange(row, 22, 1, 2).setValues([[secCell_(link), secCell_(notes)]]);
        wstawZdjecie_(s, row, photo);
        s.getRange(row, 24).setValue(tare);
        try {
            ss.getSheetByName('Zużycie').appendRow([new Date(), id, 0, 'Rejestracja QR', 'Dostawa', total, qty, 0, price, '', Utilities.getUuid(), '']);
        }
        catch (e) {
            s.getRange(row, 1, 1, 8).clearContent();
            s.getRange(row, 15).clearContent();
            s.getRange(row, 22, 1, 2).clearContent();
            s.getRange(row, 21).clearContent();
            s.getRange(row, 24).clearContent();
            throw e;
        }
        historiaCeny_(id, name, '--', price, 'Rejestracja QR');
        SpreadsheetApp.flush();
        return dane_(id);
    });
}

function zapiszOperacje_(id, mode, qty, mass, used, price, photo, extra) {
    return blokada_(() => {
        id = String(id).trim();
        const d = dane_(id);
        if (mode === 'undo') return cofnij_(id, d);
        if (mode === 'inventory') return inwentaryzacja_(id, d, extra);
        if (mode === 'calibrate') return kalibrujSzpule_(id, d, extra);
        if (mode === 'tare') {
            const s = ss_().getSheetByName('Magazyn');
            const ids = s.getRange(2, 1, Math.max(1,s.getLastRow()-1),1).getValues();
            const row = ids.findIndex(r=>String(r[0]).trim()===id)+2;
            s.getRange(row,24).setValue(tara_(extra && extra.tare));
            SpreadsheetApp.flush();
            return dane_(id);
        }
        if (mode === 'price' || mode === 'photo') {
            const s = ss_().getSheetByName('Magazyn');
            const ids = s.getRange(2, 1, Math.max(1, s.getLastRow() - 1), 1).getValues();
            const row = ids.findIndex(r => String(r[0]).trim() === id) + 2;
            if (mode === 'photo') wstawZdjecie_(s, row, zdjecie_(photo));
            else {
                const next = cena_(price);
                if (d.price !== next) {
                    historiaCeny_(id, d.nazwa, d.price, next, 'QR');
                    s.getRange(row, 8).setValue(next);
                }
            }
            SpreadsheetApp.flush();
            return dane_(id);
        }
        if (!d.ready && mode !== 'add')
            throw Error('Brak poprawnego stanu magazynowego. Najpierw przyjmij dostawę.');
        let u = 0, a = 0, q = 0, w = 0, op = '';
        if (mode === 'use') {
            u = liczba_(used, false, false);
            if (u > d.stock)
                throw Error('Za mało filamentu.');
            op = 'Zużycie';
        }
        else if (mode === 'add') {
            q = liczba_(qty, true, false);
            a = q * liczba_(mass, false, false);
            if (!Number.isFinite(a))
                throw Error('Nieprawidłowa masa.');
            op = 'Dostawa';
        }
        else if (mode === 'empty') {
            w = liczba_(qty, true, false);
            if (w > d.count || (w === d.count && d.stock > 0))
                throw Error('Nie można wycofać tylu szpul.');
            op = 'Wycofanie pustych szpul';
        }
        else
            throw Error('Nieznana operacja.');
        ss_().getSheetByName('Zużycie').appendRow([new Date(), id, u, 'Skan QR', op, a, q, w, d.price, u ? (typeof d.price === 'number' ? Math.round(u*d.price*100/1000)/100 : '--') : '', Utilities.getUuid(), '']);
        SpreadsheetApp.flush();
        return dane_(id);
    });
}

function adresZdjecia_(id) {
    const s = ss_().getSheetByName('Magazyn');
    const ids = s.getRange(2, 1, Math.max(1, s.getLastRow()-1), 1).getValues();
    const idx = ids.findIndex(r => String(r[0]).trim() === id);
    if (idx < 0) return '';
    const formula = s.getRange(idx+2, 21).getFormula();
    const m = formula.match(/^=IMAGE\("([^"\r\n]+)"\)$/i);
    return m && /^https:\/\/[^\s"<>\\]+$/i.test(m[1]) ? m[1] : '';
}
function wstawZdjecie_(s, row, url) {
    const cell = s.getRange(row, 21);
    if (!url) cell.clearContent();
    else { cell.setFormula('=IMAGE("' + url + '")'); s.setRowHeight(row, 100); }
}
function zdjecie_(v) {
    const url = String(v || '').trim();
    if (url && !/^https:\/\/[^\s"<>\\]+$/i.test(url)) throw Error('Podaj bezpośredni adres HTTPS zdjęcia.');
    return url;
}
function historiaCeny_(id, name, oldPrice, newPrice, source) {
    if (oldPrice === newPrice) return;
    ss_().getSheetByName('Historia cen').appendRow([new Date(), id, secCell_(name), secCell_(oldPrice), secCell_(newPrice), secCell_(source), '']);
}
function cofnij_(id, d) {
    const log = ss_().getSheetByName('Zużycie');
    const rows = log.getRange(2, 1, Math.max(1, log.getLastRow()-1), 14).getValues();
    const reversed = new Set(rows.filter(r=>r[11]).map(r=>String(r[11])));
    let idx = rows.length-1;
    for (;idx>=0;idx--) { const r=rows[idx]; if (String(r[1])===id && r[10] && !r[11] && !reversed.has(String(r[10]))) break; }
    if (idx<0) throw Error('Brak operacji v6 możliwej do cofnięcia.');
    const r=rows[idx], u=Number(r[2])||0, a=Number(r[5])||0, q=Number(r[6])||0, w=Number(r[7])||0;
    const dm=Number(r[12])||0, dq=Number(r[13])||0;
    const nextMass=d.stock-a+u-dm, nextCount=d.count-q+w-dq;
    if (!d.ready || nextMass < -0.000001 || nextCount < 0 || (nextCount===0 && nextMass>0.000001)) throw Error('Cofnięcie naruszyłoby stan magazynu.');
    log.appendRow([new Date(),id,-u,'Korekta: '+r[4],'Korekta QR',-a,-q,-w,secCell_(r[8]),typeof r[9]==='number'?-r[9]:secCell_(r[9]),Utilities.getUuid(),secCell_(String(r[10])),-dm,-dq]);
    SpreadsheetApp.flush();
    return dane_(id);
}

function secRender_(e) {
    try {
        const p = (e && e.parameter) || {};
        if (p.mode === 'prints' || String(p.id || '').trim() === 'F011') return k1cMenu_();
        if (p.mode === 'menu' || (!p.id && p.mode !== 'new')) return menuGlowne_();
        const isNew = p.mode === 'new', d = isNew ? null : dane_(String(p.id || '').trim());
        const op = ['use','add','empty','price','photo','tare','inventory','calibrate','undo'].includes(p.op) ? p.op : 'use';
        const payload = JSON.stringify({
            d, op, materials: materialy_(), newUrl: baza_() + '?mode=new', menuUrl: baza_() + '?mode=menu'
        }).replace(/</g, '\\u003c');
        return HtmlService.createHtmlOutput(`
<!DOCTYPE html>
<html lang="pl">
<head>
<style>
* {
  box-sizing:border-box
}

body {
  font:16px Arial;
  background:#edf2f7;
  color:#172334;
  margin:0;
  padding:16px
}

main {
  max-width:480px;
  margin:auto;
  background:white;
  border-radius:20px;
  padding:22px;
  box-shadow:0 4px 20px #0001
}

h1 {
  font-size:25px
}

small {
  color:#64748b
}

label {
  display:block;
  font-weight:bold;
  margin-top:12px
}

input,select,button {
  width:100%;
  padding:13px;
  border-radius:10px;
  font-size:17px;
  margin:6px 0 10px;
  border:1px solid #cbd5e1
}

button {
  background:#167c49;
  color:white;
  font-weight:bold;
  border:0
}

button:disabled {
  opacity:.5
}

.stats {
  display:flex;
  gap:12px;
  margin:20px 0
}

.stats div {
  flex:1;
  background:#f1f5f9;
  padding:14px;
  border-radius:12px
}

.big {
  font-size:26px;
  font-weight:bold;
  display:block;
  margin-top:8px
}

.bar {
  height:13px;
  background:#e2e8f0;
  border-radius:8px;
  overflow:hidden
}

#fill {
  height:100%
}

.preview {
  padding:12px;
  background:#f1f5f9;
  border-radius:10px
}

a {
  color:#167c49;
  overflow-wrap:anywhere
}

#msg {
  white-space:pre-wrap;
  overflow-wrap:anywhere
}

[hidden] {
  display:none!important
}


</style>
</head>
<body>
<main>
<small>MAGAZYN FILAMENTÓW 3D</small>
<section id="create" hidden>
<h1>Dodaj nowy filament</h1>
<label>Nazwa<input id="name" required maxlength="150">
</label>
<label>Producent<input id="brand" required maxlength="150">
</label>
<label>Materiał<select id="mat">
</select>
</label>
<label>Kolor<input id="color" required maxlength="150">
</label>
<label>Liczba szpul<input id="newQty" type="number" min="1" step="1" value="1">
</label>
<label>Gramów na jednej szpuli<input id="newMass" type="number" min="0.01" step="0.01" placeholder="np. 800">
</label>
<label>Cena za 1 kg (zł, opcjonalnie)<input id="price" type="text" inputmode="text" placeholder="np. 49,90 lub --">
</label>
<label>URL producenta (opcjonalnie)<input id="productUrl" type="url" placeholder="https://...">
</label>
<label>Bezpośredni URL zdjęcia (opcjonalnie)<input id="newPhoto" type="url" placeholder="https://..."></label>
<label>Waga pustej szpuli (g, opcjonalnie)<input id="newTare" type="number" min="0" step="0.01" placeholder="np. 180"></label>
<label>Notatki (opcjonalnie)<input id="notes" maxlength="1000">
</label>
<small>Kolor z dopiskiem (UNIWERSALNY): prawdopodobnie niestandardowa partia ROSA3D, możliwe różne odcienie na jednej szpuli.</small>
<p class="preview" id="newPreview">
</p>
<button id="createBtn">Dodaj filament</button>
</section>
<section id="card" hidden>
<h1 id="title">
</h1>
<p id="desc">
</p>
<img id="photoView" hidden alt="Zdjęcie filamentu" style="width:100%;max-height:200px;object-fit:contain">
<div class="stats">
<div>
<small>POZOSTAŁO</small>
<span class="big" id="stock">
</span>
</div>
<div>
<small>SZPULE</small>
<span class="big" id="count">
</span>
</div>
</div>
<div class="bar">
<div id="fill">
</div>
</div>
<p id="spoolStatus"></p><details><summary>Historia pomiarów szpul (15 ostatnich)</summary><div id="spoolHistory" style="padding:8px 0">Wczytywanie historii…</div></details><p id="status">
</p>
<label>Operacja<select id="mode">
<option value="use">Zużycie</option>
<option value="add">Nowa dostawa</option>
<option value="empty">Wycofanie pustych szpul</option>
<option value="price">Zmień cenę za 1 kg</option>
<option value="photo">Zmień zdjęcie</option>
<option value="tare">Ustaw wagę pustej szpuli</option>
<option value="calibrate">Otwarcie nowej szpuli / kalibracja</option>
<option value="inventory">Inwentaryzacja – wszystkie szpule</option>
<option value="undo">Cofnij ostatnią operację magazynową (od v6)</option>
</select>
</label>
<div id="useFields">
<label>Zużyte gramy<input id="used" type="number" min="0.01" step="0.01" placeholder="125">
</label>
</div>
<div id="addFields" hidden>
<label>Liczba szpul<input id="qty" type="number" min="1" step="1" value="1">
</label>
<label>Gramów na szpulę<input id="mass" type="number" min="0.01" step="0.01">
</label>
</div>
<div id="emptyFields" hidden>
<label>Liczba pustych szpul<input id="emptyQty" type="number" min="1" step="1" value="1">
</label>
</div>
<div id="priceFields" hidden>
<label>Cena za 1 kg (zł)<input id="editPrice" type="text" placeholder="np. 49,90 lub --"></label>
<small>Puste pole lub -- oznacza brak ceny.</small>
</div>
<div id="photoFields" hidden><label>Bezpośredni URL zdjęcia<input id="editPhoto" type="url"></label></div>
<div id="tareFields" hidden><label>Domyślna waga pustej szpuli (g)<input id="editTare" type="number" min="0" step="0.01"></label><small>Puste pole usuwa zapamiętaną wagę. Możesz nadpisać ją osobno przy każdym ważeniu.</small>
<div style="margin-top:16px;padding:12px;background:#f1f5f9;border-radius:10px">
<strong>Wagi pustych szpul – własne pomiary</strong>
<table style="width:100%;border-collapse:collapse;font-size:13px;margin:10px 0;text-align:right">
<thead><tr style="border-bottom:1px solid #cbd5e1"><th scope="col" style="text-align:left;padding:6px 2px">Typ szpuli</th><th scope="col">Tarcze</th><th scope="col">Rdzeń</th><th scope="col">Razem</th></tr></thead>
<tbody>
<tr style="border-bottom:1px solid #cbd5e1"><th scope="row" style="text-align:left;padding:10px 2px;font-weight:normal">ROSA3D</th><td>218 g</td><td>26 g</td><td><strong>244 g</strong></td></tr>
<tr style="border-bottom:1px solid #cbd5e1"><th scope="row" style="text-align:left;padding:10px 2px;font-weight:normal">SUNLU PLA+</th><td>188 g</td><td>30 g</td><td><strong>218 g</strong></td></tr>
<tr><th scope="row" style="text-align:left;padding:10px 2px;font-weight:normal">SUNLU PLA+ 2.0</th><td>—</td><td>Brak widocznego</td><td><strong>184 g</strong></td></tr>
</tbody></table>
<div style="margin:10px 0;padding:9px;background:#ffffff;border-radius:6px"><strong>Adapter SUNLU PLA+ → ROSA3D: 40 g</strong><br><small>Własny pomiar adaptera. Tarcze SUNLU PLA+ (188 g) + adapter (40 g) + papierowy rdzeń ROSA3D (26 g) = 254 g, jeśli wszystkie te elementy są zamontowane. Nie doliczaj adaptera, jeśli go nie używasz.</small></div>
<small>ROSA3D i SUNLU PLA+: rdzeń papierowy. W przypadku ROSA3D Refill bez zamontowanych tarcz odejmij tylko 26 g, jeśli rdzeń jest identyczny. Tabela dotyczy zmierzonych konstrukcji, nie wszystkich szpul producenta. Wagi nie obejmują folii ani pochłaniacza wilgoci. Wartości są informacyjne – wpisz właściwą tarę ręcznie.</small>
</div></div>
<div id="calibrateFields" hidden>
<small>Dotyczy jednej nowej, nieużywanej szpuli. Zapisz ważenie przed otwarciem, potem wróć do tej operacji i podaj masę po rozpakowaniu. Możesz również podać oba pomiary od razu. Nie zmienia zapasu.</small>
<label>Etap<select id="calStage"><option value="before">Przed otwarciem – zapisz pomiar</option><option value="after">Po otwarciu – oblicz tarę</option></select></label>
<label>Masa nominalna filamentu (g)<input id="calNominal" type="number" min="0.01" step="0.01"></label>
<label>Waga fabrycznie zapakowanej szpuli (g)<input id="calBefore" type="number" min="0.01" step="0.01"></label>
<div id="calAfterFields" hidden><label>Waga po usunięciu całego opakowania, przed drukiem (g)<input id="calAfter" type="number" min="0.01" step="0.01"></label>
<label><input id="calReplace" type="checkbox" style="width:auto"> Zastąp istniejącą tarę wartością szacunkową (tylko jeśli to właściwy typ szpuli)</label>
<small>Jeśli masz zważoną pustą szpulę, zachowaj jej rzeczywistą tarę. Waga opakowania to różnica obu pomiarów; tara szacunkowa = masa po otwarciu minus nominalna masa filamentu.</small></div>
<small id="calInfo"></small></div>
<div id="inventoryFields" hidden>
<small>Uwzględnij wszystkie fizyczne szpule tego rodzaju, także fabrycznie zamknięte. Dla każdej wybierz sposób ustalenia masy. Zamkniętych szpul nie trzeba rozpakowywać.</small>
<label>Liczba wszystkich szpul<input id="invCount" type="number" min="0" max="200" step="1" value="1"></label>
<div id="invRows"></div>
<div style="margin-top:16px;padding:12px;background:#f1f5f9;border-radius:10px">
<strong>Wagi pustych szpul – własne pomiary</strong>
<table style="width:100%;border-collapse:collapse;font-size:13px;margin:10px 0;text-align:right">
<thead><tr style="border-bottom:1px solid #cbd5e1"><th scope="col" style="text-align:left;padding:6px 2px">Typ szpuli</th><th scope="col">Tarcze</th><th scope="col">Rdzeń</th><th scope="col">Razem</th></tr></thead>
<tbody>
<tr style="border-bottom:1px solid #cbd5e1"><th scope="row" style="text-align:left;padding:10px 2px;font-weight:normal">ROSA3D</th><td>218 g</td><td>26 g</td><td><strong>244 g</strong></td></tr>
<tr style="border-bottom:1px solid #cbd5e1"><th scope="row" style="text-align:left;padding:10px 2px;font-weight:normal">SUNLU PLA+</th><td>188 g</td><td>30 g</td><td><strong>218 g</strong></td></tr>
<tr><th scope="row" style="text-align:left;padding:10px 2px;font-weight:normal">SUNLU PLA+ 2.0</th><td>—</td><td>Brak widocznego</td><td><strong>184 g</strong></td></tr>
</tbody></table>
<div style="margin:10px 0;padding:9px;background:#ffffff;border-radius:6px"><strong>Adapter SUNLU PLA+ → ROSA3D: 40 g</strong><br><small>Własny pomiar adaptera. Tarcze SUNLU PLA+ (188 g) + adapter (40 g) + papierowy rdzeń ROSA3D (26 g) = 254 g, jeśli wszystkie te elementy są zamontowane. Nie doliczaj adaptera, jeśli go nie używasz.</small></div>
<small>ROSA3D i SUNLU PLA+: rdzeń papierowy. W przypadku ROSA3D Refill bez zamontowanych tarcz odejmij tylko 26 g, jeśli rdzeń jest identyczny. Tabela dotyczy zmierzonych konstrukcji, nie wszystkich szpul producenta. Wagi nie obejmują folii ani pochłaniacza wilgoci. Wartości są informacyjne – wpisz właściwą tarę ręcznie.</small>
</div>
<small>Wybierz tarę odpowiednią dla każdej ważonej szpuli i wpisz ją w jej polu wagi pustej szpuli.</small>
<small>Jeśli fizycznie nie ma żadnej szpuli, wpisz 0. Korekta nie zostanie zaliczona do zużycia ani kosztów wydruku.</small>
</div>
<div id="undoFields" hidden><small>Cofnięcie zapisze korektę bez usuwania historii.</small></div>
<p class="preview" id="preview">
</p>
<button id="save">Zapisz operację</button>
<label>Adres QR tej pozycji<input id="qrLink" readonly>
</label>
<a id="newLink" target="_top">Dodaj kolejny rodzaj filamentu</a>
</section>
<p><a id="menuLink" target="_top">← Menu główne magazynu</a></p>
<p id="msg" role="status">
</p>
</main>
<script>
const initial = ${payload};
let d = initial.d, busy = false;
const el = x => document.getElementById(x), v = x => el(x).value, n = x => Number(v(x)), fmt = x => Number(x).toLocaleString('pl-PL');

function msg(s) {
    el('msg').textContent = s;
}

function fail(e) {
    busy = false;
    el('save').disabled = false;
    el('createBtn').disabled = false;
    msg(e.message || String(e));
}

function render() {
    el('create').hidden = true;
    el('card').hidden = false;
    el('title').textContent = d.nazwa;
    el('desc').textContent = d.opis + ' | ' + d.id + ' | Cena/kg: ' + (typeof d.price === 'number' ? fmt(d.price) + ' zł' : '--');
    el('editPrice').value = typeof d.price === 'number' ? String(d.price).replace('.', ',') : '--';
    el('editPhoto').value = d.photo || '';
    el('editTare').value = d.tare === '' ? '' : d.tare;
    const oldTiles=el('tareTiles');if(oldTiles)oldTiles.remove();const tiles=tareTiles('editTare');tiles.id='tareTiles';el('editTare').parentNode.after(tiles);
    const pending=d.kalibracja.pending;
    el('calStage').value=pending?'after':'before';
    el('calNominal').value=pending?pending.nominal:d.nominal;
    el('calBefore').value=pending?pending.before:'';
    el('calAfter').value=''; el('calReplace').checked=false;
    el('calInfo').textContent='Zapamiętana tara: '+(d.tare===''?'brak':fmt(d.tare)+' g')+(d.kalibracja.last?' | Ostatnia kalibracja: opakowanie '+fmt(d.kalibracja.last.packaging)+' g (dla tej samej wersji opakowania).':'');
    renderSpoolHistory();
    el('invCount').value = Math.max(0, Math.min(200, Math.round(d.count)||0));
    invRows(true);
    el('photoView').hidden = !d.photo;
    if (d.photo) el('photoView').src = d.photo; else el('photoView').removeAttribute('src');
    el('stock').textContent = d.ready ? fmt(d.stock) + ' g' : '—';
    el('count').textContent = d.ready ? fmt(d.count) + ' szt.' : '—';
    const c = d.level > d.mid ? '#16934a' : d.level > d.low ? '#e5a000' : '#dc2626';
    el('fill').style.background = c;
    el('fill').style.width = Math.max(0, Math.min(100, d.level * 100)) + '%';
    el('status').textContent = !d.ready ? 'Brak poprawnego stanu. Przyjmij dostawę lub sprawdź arkusz.' : d.stock === 0 ? 'Brak filamentu' : d.level > d.mid ? 'Duży zapas' : d.level > d.low ? 'Średni zapas' : 'Mały zapas';
    el('qrLink').value = d.url;
    el('newLink').href = initial.newUrl;
    preview();
}

function preview() {
    const m = v('mode');
    ['use', 'add', 'empty', 'price', 'photo', 'undo', 'tare', 'inventory', 'calibrate'].forEach(x => el(x + 'Fields').hidden = x !== m);
    if(m==='calibrate') {
        const after=v('calStage')==='after'; el('calAfterFields').hidden=!after;
        const nom=n('calNominal'), before=n('calBefore'), open=n('calAfter');
        const valid=v('calNominal')!==''&&v('calBefore')!==''&&nom>0&&before>=nom&&(!after||(v('calAfter')!==''&&open>=nom&&open<=before));
        el('preview').textContent=!valid?'Podaj prawidłowe masy.':!after?'Zapiszesz pomiar przed otwarciem: '+fmt(before)+' g.': 'Tara szacunkowa: '+fmt(Math.round((open-nom)*100)/100)+' g | Opakowanie: '+fmt(Math.round((before-open)*100)/100)+' g | '+(d.tare!==''&&!el('calReplace').checked?'Zachowasz dotychczasową tarę '+fmt(d.tare)+' g.':'Zapiszesz tarę szacunkową.');
        return;
    }
    if (m === 'inventory') {
        const a=invValues(), masses=a===null?[]:a.map(invMass), ok=a!==null && masses.every(Number.isFinite);
        const total=ok?masses.reduce((t,x)=>t+x,0):0;
        if(a!==null) masses.forEach((mass,i)=>{el('net'+i).textContent=Number.isFinite(mass)?'Filament: '+fmt(Math.round(mass*100)/100)+' g':'Uzupełnij poprawne masy.';});
        el('preview').textContent=ok?'Przed: '+fmt(d.stock)+' g / '+d.count+' szt. → po: '+fmt(Math.round(total*100)/100)+' g | Szpule: '+a.length+' (otwarte '+a.filter(x=>x.kind!=='sealed').length+', zamknięte '+a.filter(x=>x.kind==='sealed').length+')'+' | Korekta: '+fmt(Math.round((total-d.stock)*100)/100)+' g'+(a.some(x=>x.kind==='sealed')?' | Zamknięte: masa nominalna':''):'Uzupełnij poprawne masy każdej szpuli.';
        return;
    }
    if (m === 'tare') { el('preview').textContent='Domyślna tara: '+(v('editTare')||'nieustalona')+' g'; return; }
    el('preview').textContent = m === 'undo' ? 'Cofniesz ostatnią niecofniętą operację magazynową zapisaną od v6.' : m === 'photo' ? 'Zapiszesz adres zdjęcia.' : m === 'price' ? 'Zapiszesz cenę za 1 kg: ' + (v('editPrice').trim() || '--') : m === 'add' ? 'Przed: '+fmt(d.stock)+' g / '+d.count+' szt. → po: '+fmt(d.stock+n('qty')*n('mass'))+' g / '+fmt(d.count+n('qty'))+' szt.' : m === 'empty' ? 'Przed: '+d.count+' szt. → po: '+fmt(d.count-n('emptyQty'))+' szt. | Masa bez zmian: '+fmt(d.stock)+' g' : 'Przed: '+fmt(d.stock)+' g → po: '+fmt(d.stock-n('used'))+' g | Szpule: '+d.count + (typeof d.price === 'number' ? ' | Koszt: ' + (n('used')*d.price/1000).toFixed(2).replace('.', ',') + ' zł' : ' | Koszt: --');
}

// Trzy sposoby ustalenia masy netto; pola nieużywane w danym trybie są ignorowane.
function invMass(w) {
    const valid=x=>x!=='' && Number.isFinite(Number(x)) && Number(x)>=0;
    if(w.kind==='sealed') return valid(w.nominal)&&Number(w.nominal)>0?Number(w.nominal):NaN;
    if(!['open','packed'].includes(w.kind)||!valid(w.gross)||!valid(w.tare)) return NaN;
    if(w.kind==='packed'&&!valid(w.packaging)) return NaN;
    const mass=Number(w.gross)-Number(w.tare)-(w.kind==='packed'?Number(w.packaging):0);
    return mass>=0?mass:NaN;
}
function invRows(reset) {
    const box=el('invRows'), count=n('invCount');
    const old=reset?[]:Array.from(box.children,(_,i)=>invRowValue(i));
    box.textContent='';
    if(v('invCount')===''||!Number.isInteger(count)||count<0||count>200) return;
    for(let i=0;i<count;i++) {
        const prev=old[i]||{}, row=document.createElement('div');
        row.style.cssText='border:1px solid #cbd5e1;border-radius:12px;padding:12px;margin:12px 0';
        const heading=document.createElement('strong');heading.textContent='Szpula '+(i+1);row.appendChild(heading);
        const identity=document.createElement('label');identity.textContent='Numer szpuli (z poprzedniego pomiaru lub nowa)';const select=document.createElement('select');select.id='sid'+i;
        const blank=document.createElement('option');blank.value='';blank.textContent='Nowa / nieustalona';select.appendChild(blank);
        d.szpule.rows.forEach(x=>{const o=document.createElement('option');o.value=x.sid;o.textContent=x.sid+' | ostatnio '+fmt(x.net)+' g';select.appendChild(o);});
        select.value=prev.sid??(d.szpule.known&&d.szpule.rows[i]?d.szpule.rows[i].sid:'');identity.appendChild(select);row.appendChild(identity);select.onchange=preview;
        const label=document.createElement('label');label.textContent='Rodzaj szpuli';
        const kind=document.createElement('select');kind.id='kind'+i;
        [['open','Otwarta – ważenie'],['sealed','Fabrycznie zapakowana – masa nominalna'],['packed','Zapakowana ponownie – ważenie z opakowaniem']].forEach(([value,text])=>{const o=document.createElement('option');o.value=value;o.textContent=text;kind.appendChild(o);});
        kind.value=prev.kind||'open';label.appendChild(kind);row.appendChild(label);
        function field(key,title,value){const l=document.createElement('label');l.id='label'+key+i;l.textContent=title;const input=document.createElement('input');input.type='number';input.min='0';input.step='0.01';input.id=key+i;input.value=value;input.oninput=preview;l.appendChild(input);row.appendChild(l);}
        field('nominal','Masa nominalna filamentu (g)',prev.nominal??d.nominal);
        field('gross','Waga brutto (g)',prev.gross??'');
        field('tare','Waga pustej szpuli (g)',prev.tare??d.tare);row.querySelector('#labeltare'+i).appendChild(tareTiles('tare'+i));
        field('packaging','Masa folii, woreczka i pochłaniacza łącznie (g) – sprawdź, czy podpowiedź pasuje',prev.packaging??(d.kalibracja.last?d.kalibracja.last.packaging:''));
        const net=document.createElement('small');net.id='net'+i;row.appendChild(net);box.appendChild(row);
        function toggle(){const k=kind.value;['nominal','gross','tare','packaging'].forEach(key=>{el('label'+key+i).hidden=key==='nominal'?k!=='sealed':key==='packaging'?k!=='packed':k==='sealed';});preview();}
        kind.onchange=toggle;
        const k=kind.value;['nominal','gross','tare','packaging'].forEach(key=>{el('label'+key+i).hidden=key==='nominal'?k!=='sealed':key==='packaging'?k!=='packed':k==='sealed';});
    }
}
function invRowValue(i){return {sid:v('sid'+i),kind:v('kind'+i),nominal:v('nominal'+i),gross:v('gross'+i),tare:v('tare'+i),packaging:v('packaging'+i)};}
function invValues() {const count=n('invCount');if(v('invCount')===''||!Number.isInteger(count)||count<0||count>200||el('invRows').children.length!==count)return null;return Array.from({length:count},(_,i)=>invRowValue(i));}
el('invCount').oninput=()=>{invRows(false);preview();};
function tareTiles(target){
    const box=document.createElement('div');box.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:8px 0';
    const presets=[['ROSA3D komplet',244,'all'],['SUNLU PLA+ komplet',218,'all'],['SUNLU PLA+ 2.0 komplet',184,'all'],['SUNLU + adapter ROSA3D komplet',254,'all'],['Tarcze ROSA3D',218,'disc'],['Tarcze SUNLU',188,'disc'],['Rdzeń ROSA3D',26,'core'],['Rdzeń SUNLU',30,'core'],['Adapter',40,'adapter']];
    let selected=[];const buttons=[];
    presets.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.textContent=p[0]+' · '+p[1]+' g';b.style.cssText='font-size:12px;padding:8px;margin:0;background:#e2e8f0;color:#172334';b.setAttribute('aria-pressed','false');buttons.push(b);box.appendChild(b);
        b.onclick=()=>{if(selected.includes(i))selected=selected.filter(j=>j!==i);else if(p[2]==='all')selected=[i];else {selected=selected.filter(j=>presets[j][2]!=='all'&&presets[j][2]!==p[2]);selected.push(i);}buttons.forEach((x,j)=>{x.style.background=selected.includes(j)?'#86efac':'#e2e8f0';x.setAttribute('aria-pressed',String(selected.includes(j)));});el(target).value=selected.length?selected.reduce((sum,j)=>sum+presets[j][1],0):'';preview();};
    });return box;
}
function renderSpoolHistory(){
    const z=d.szpule;el('spoolStatus').textContent='Otwarte: '+z.opened+' | Zamknięte: '+z.sealed+' | Nieustalone: '+z.unknown+(z.known?'':' (potwierdź podczas inwentaryzacji)');
    const list=el('spoolHistory');list.textContent='';
    if(!z.history.length){const p=document.createElement('p');p.textContent='Brak zapisanych inwentaryzacji tego filamentu. Zapisz pierwszą inwentaryzację, aby zobaczyć historię poszczególnych szpul.';list.appendChild(p);return;}
    z.history.forEach(h=>{
        const block=document.createElement('div');block.style.cssText='border-top:1px solid #cbd5e1;padding:10px 0;margin-top:8px';list.appendChild(block);
        const heading=document.createElement('strong');heading.textContent=h.date+(h.undone?' — cofnięta':'');block.appendChild(heading);
        const line=text=>{const x=document.createElement('small');x.style.display='block';x.style.marginTop='5px';x.textContent=text;block.appendChild(x);};
        if(h.legacy){line(h.note||'Brak zapisanego podsumowania.');line('Starsza inwentaryzacja – brak indywidualnych pomiarów i numerów szpul.');return;}
        line('Razem: '+fmt(h.rows.reduce((sum,x)=>sum+x.net,0))+' g / '+h.rows.length+' szt.');
        if(!h.rows.length)line('Brak szpul w tej inwentaryzacji.');
        h.rows.forEach(x=>{line(x.sid+' | '+(x.kind==='sealed'?'zamknięta':x.kind==='packed'?'otwarta, zapakowana ponownie':'otwarta')+' | '+fmt(x.net)+' g'+(x.tare==null?' (nominalnie)':' | tara '+fmt(x.tare)+' g'));});
    });
}
function newPreview() {
    el('newPreview').textContent = 'Łączna masa: ' + fmt(n('newQty') * n('newMass')) + ' g';
}
initial.materials.forEach(m => {
    const o = document.createElement('option');
    o.textContent = m;
    o.value = m;
    el('mat').appendChild(o);
});
['newQty', 'newMass'].forEach(x => el(x).oninput = newPreview);
['mode', 'qty', 'mass', 'used', 'emptyQty', 'editPrice', 'editTare', 'calStage', 'calNominal', 'calBefore', 'calAfter', 'calReplace'].forEach(x => el(x).oninput = preview);
el('createBtn').onclick = () => {
    if (busy)
        return;
    busy = true;
    el('createBtn').disabled = true;
    msg('Zapisywanie…');
    google.script.run.withFailureHandler(fail).withSuccessHandler(r => {
        d = r;
        busy = false;
        el('createBtn').disabled = false;
        el('mass').value = ''; 
        render();
        msg('Dodano ' + d.id + '. Skopiuj adres QR do NIIMBOT.');
    }).nowyFilament(window.M3_SESSION,{
        name: v('name'), brand: v('brand'), mat: v('mat'), color: v('color'), qty: v('newQty'), mass: v('newMass'), price: v('price'), link: v('productUrl'), notes: v('notes'), photo: v('newPhoto'), tare: v('newTare')
    });
};
el('save').onclick = () => {
    if (busy)
        return;
    if(v('mode')==='calibrate'){
        if(v('calStage')==='before'&&d.kalibracja.pending&&!confirm('Zastąpić poprzedni niezakończony pomiar?'))return;
        if(v('calStage')==='after'&&d.tare!==''&&el('calReplace').checked&&!confirm('Zastąpić zapisaną tarę wartością szacunkową?'))return;
        if(v('calStage')==='after'&&!confirm('Czy szpula jest nowa, rozpakowana i nie zużyto jeszcze filamentu?'))return;
    }
    if(v('mode')==='inventory'){const a=invValues();if(a===null||!a.every(w=>Number.isFinite(invMass(w)))){msg('Uzupełnij poprawne masy wszystkich szpul.');return;}if(!confirm('Zastąpić aktualny stan masą i liczbą wszystkich szpul z inwentaryzacji?'))return;}
    if (v('mode') === 'undo' && !confirm('Cofnąć ostatnią operację magazynową tego filamentu?')) return;
    busy = true;
    el('save').disabled = true;
    msg('Zapisywanie…');
    const m = v('mode');
    google.script.run.withFailureHandler(fail).withSuccessHandler(r => {
        d = r;
        busy = false;
        el('save').disabled = false;
        el('used').value = '';
        render();
        msg('Zapisano operację.');
    }).zapiszOperacje(window.M3_SESSION,d.id, m, m === 'empty' ? v('emptyQty') : v('qty'), v('mass'), v('used'), v('editPrice'), v('editPhoto'), {tare:v('editTare'), weights:invValues(), stock:d.stock, count:d.count, calibration:{stage:v('calStage'),nominal:v('calNominal'),before:v('calBefore'),after:v('calAfter'),replace:el('calReplace').checked,pendingId:d.kalibracja.pending?d.kalibracja.pending.token:'',oldTare:d.tare}});
};
el('menuLink').href = initial.menuUrl;
if (d) {
    el('mode').value = initial.op;
    el('mass').value = ''; 
    render();
}
else {
    el('create').hidden = false;
    newPreview();
}
</script>
</body>
</html>
`).setTitle('Magazyn 3D').addMetaTag('viewport', 'width=device-width, initial-scale=1');
    }
    catch (e) {
        return HtmlService.createHtmlOutput('Nie znaleziono filamentu. Sprawdź adres QR.');
    }
}

// Dla ręcznie wpisanych pozycji w arkuszu (skrypt powiązany z arkuszem).
function onEdit(e) {
    if (!e || !e.source || typeof e.source.getId !== "function" || e.source.getId() !== arkuszId_()) return;
    if (!e || !e.range || typeof e.range.getSheet !== 'function') return;
    const s = e.range.getSheet();
    if (s.getName() !== 'Magazyn' || e.range.getColumn() > 8) return;
    const first = Math.max(2, e.range.getRow());
    const last = Math.min(201, e.range.getLastRow());
    for (let row = first; row <= last; row++) {
        const id = s.getRange(row, 1).getValue();
        const cell = s.getRange(row, 8);
        if (id && cell.getValue() === '') cell.setValue('--');
        if (id && e.range.getColumn() === 8 && e.range.getNumRows() === 1 && e.range.getNumColumns() === 1) {
            const old = e.oldValue == null || e.oldValue === '' ? '--' : e.oldValue;
            const next = cell.getValue();
            if (String(old) !== String(next)) e.source.getSheetByName('Historia cen').appendRow([new Date(),secCell_(id),secCell_(s.getRange(row,2).getValue()),secCell_(old),secCell_(next),'Edycja arkusza','']);
        }
    }
}

// v7 — inwentaryzacja nie jest zużyciem ani dostawą.
function tara_(v) {
    if (v == null || String(v).trim() === '') return '';
    return liczba_(v, false, true);
}
// v7.2 — walidacja masy netto po stronie serwera.
function masaInwentaryzacyjna_(w) {
    if(!w||typeof w!=='object') throw Error('Nieprawidłowe dane szpuli.');
    const kind=w.kind||'open'; // zgodność z formularzem v7.1
    if(kind==='sealed') return liczba_(w.nominal,false,false);
    if(kind!=='open'&&kind!=='packed') throw Error('Nieznany rodzaj szpuli.');
    const gross=liczba_(w.gross,false,true),tare=liczba_(w.tare,false,true);
    const packaging=kind==='packed'?liczba_(w.packaging,false,true):0;
    const net=gross-tare-packaging;
    if(net<0) throw Error('Masa brutto nie może być mniejsza od masy szpuli i opakowania.');
    return net;
}
function inwentaryzacja_(id,d,extra) {
    if (!d.inventoryReady) throw Error('Najpierw skonfiguruj stan początkowy lub dostawę.');
    if (!extra || !Array.isArray(extra.weights) || extra.weights.length>200) throw Error('Podaj wszystkie zważone szpule.');
    if (Number(extra.stock)!==d.stock || Number(extra.count)!==d.count) throw Error('Stan zmienił się od otwarcia karty. Odśwież QR i spróbuj ponownie.');
    let total=0;
    const kinds={sealed:0,open:0,packed:0};
    extra.weights.forEach(w=>{total+=masaInwentaryzacyjna_(w);kinds[w.kind||'open']++;});
    total=Math.round(total*100)/100;
    if(!Number.isFinite(total)) throw Error('Nieprawidłowa masa.');
    const count=extra.weights.length, dm=Math.round((total-d.stock)*1000000)/1000000, dq=count-d.count;
    const previous=d.szpule.rows, usedIds=new Set();
    const measurements=extra.weights.map(w=>{
        const sid=String(w.sid||'');
        if(sid && (!previous.some(x=>x.sid===sid)||usedIds.has(sid))) throw Error('Nieprawidłowy lub powtórzony numer szpuli.');
        const key=sid||('S-'+Utilities.getUuid().slice(0,8)); usedIds.add(key);
        return {sid:key,kind:w.kind,net:Math.round(masaInwentaryzacyjna_(w)*100)/100,nominal:w.kind==='sealed'?Number(w.nominal):null,gross:w.kind==='sealed'?null:Number(w.gross),tare:w.kind==='sealed'?null:Number(w.tare),packaging:w.kind==='packed'?Number(w.packaging):null};
    });
    const log=ss_().getSheetByName('Zużycie');
    if(log.getRange(1,15).getValue()==='') log.getRange(1,15).setValue('Pomiary szpul v8 (JSON)');
    else if(log.getRange(1,15).getValue()!=='Pomiary szpul v8 (JSON)') throw Error('Kolumna O historii jest zajęta.');
    ss_().getSheetByName('Zużycie').appendRow([new Date(),id,0,'Stan z inwentaryzacji: '+total+' g / '+count+' szt. (nominalne: '+kinds.sealed+', otwarte: '+kinds.open+', w opakowaniu: '+kinds.packed+')','Inwentaryzacja',0,0,0,'','',Utilities.getUuid(),'',dm,dq,JSON.stringify(measurements)]);
    SpreadsheetApp.flush();
    return dane_(id);
}

// Uruchom RĘCZNIE z edytora Apps Script jako właściciel arkusza.
// Funkcje z końcowym podkreśleniem nie są dostępne przez google.script.run.
function instalujKopieZapasowe_() {
    secOwner_();
    const p=PropertiesService.getScriptProperties();
    if (!p.getProperty('BACKUP_FOLDER_ID')) {
        const folder=DriveApp.createFolder('Magazyn 3D – prywatne kopie');
        p.setProperty('BACKUP_FOLDER_ID',folder.getId());
    }
    wykonajKopieZapasowa_();
    ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='wykonajKopieZapasowa_').forEach(t=>ScriptApp.deleteTrigger(t));
    ScriptApp.newTrigger('wykonajKopieZapasowa_').timeBased().everyDays(1).atHour(3).inTimezone('Europe/Warsaw').create();
    ss_().getSheetByName('Ustawienia').getRange('B8').setValue('Aktywna – codziennie około 03:00');
}
function wykonajKopieZapasowa_() {
    return blokada_(()=>{
        const p=PropertiesService.getScriptProperties(), folderId=p.getProperty('BACKUP_FOLDER_ID');
        if(!folderId) throw Error('Najpierw uruchom instalujKopieZapasowe_.');
        const folder=DriveApp.getFolderById(folderId), src=DriveApp.getFileById(arkuszId_());
        const prefix='MAGAZYN3D_BACKUP_'+arkuszId_()+'_';
        const name=prefix+Utilities.formatDate(new Date(),'Europe/Warsaw','yyyy-MM-dd_HH-mm-ss');
        SpreadsheetApp.flush();
        const copy=src.makeCopy(name,folder);
        const settings=ss_().getSheetByName('Ustawienia');
        settings.getRange('B9').setValue(new Date());
        settings.getRange('B10').setValue(folder.getUrl());
        // Tylko własne kopie automatyczne w osobnym folderze. Starsze przenosimy do kosza, nie usuwamy trwale.
        const files=folder.getFiles(), backups=[];
        while(files.hasNext()){const f=files.next();if(f.getName().startsWith(prefix)&&f.getId()!==arkuszId_())backups.push(f);}
        backups.sort((a,b)=>b.getDateCreated().getTime()-a.getDateCreated().getTime());
        backups.slice(30).forEach(f=>f.setTrashed(true));
        return copy.getUrl();
    });
}


// v7.1 — jeden uniwersalny QR, bez zmiany dotychczasowych etykiet.
function menuGlowne_() {
    const sh=ss_().getSheetByName('Magazyn');
    const rows=sh.getRange(2,1,Math.max(1,sh.getLastRow()-1),5).getDisplayValues();
    const items=rows.filter(r=>r[0].trim()).map(r=>({id:r[0].trim(),label:[r[0],r[1],r[3],r[4]].filter(Boolean).join(' | ')}));
    const data=JSON.stringify({base:baza_(),items}).replace(/</g,'\\u003c');
    return HtmlService.createHtmlOutput(`<!DOCTYPE html><html lang="pl"><head><style>
    *{box-sizing:border-box}body{margin:0;padding:16px;background:#edf2f7;color:#172334;font:16px Arial,sans-serif}main{max-width:520px;margin:auto;background:white;border-radius:20px;padding:24px}h1{font-size:25px;margin:0 0 8px}p{line-height:1.45;color:#526174}label{display:block;font-weight:bold;margin:20px 0 8px}input,select{width:100%;padding:13px;border:1px solid #b8c5d3;border-radius:9px;font-size:16px;background:white}a.action{display:block;text-align:center;padding:15px;margin:10px 0;border-radius:10px;background:#263a50;color:white;text-decoration:none;font-weight:bold}a.primary{background:#087b52}a.disabled{opacity:.45;pointer-events:none}small{color:#526174}select{margin-bottom:8px}hr{border:0;border-top:1px solid #dde4ec;margin:24px 0}
    </style></head><body><main><h1>Magazyn filamentów 3D</h1><p>Menu główne — wybierz operację.</p><a id="new" class="action primary" target="_top">＋ Dodaj nowy filament</a><a id="prints" class="action" target="_top">Wydruki K1C – rozlicz zużycie</a><hr><label for="search">Szukaj filamentu</label><input id="search" placeholder="ID, nazwa, kolor lub producent"><label for="filament">Wybierz filament</label><select id="filament"></select><small id="count"></small><div id="actions"></div></main><script>
    const data=${data};const el=id=>document.getElementById(id);const actions=[['use','Zarejestruj zużycie'],['add','Przyjmij dostawę'],['inventory','Inwentaryzacja – wszystkie szpule'],['tare','Ustaw wagę pustej szpuli'],['calibrate','Otwarcie nowej szpuli / kalibracja'],['empty','Wycofaj puste szpule'],['price','Zmień cenę'],['photo','Zmień zdjęcie'],['undo','Cofnij ostatnią operację']];
    el('new').href=data.base+'?mode=new';el('prints').href=data.base+'?mode=prints';
    function updateLinks(){el('actions').textContent='';const id=el('filament').value;actions.forEach(([op,label])=>{const a=document.createElement('a');a.textContent=label;a.target='_top';a.className='action'+(id?'':' disabled');if(id)a.href=data.base+'?id='+encodeURIComponent(id)+'&op='+encodeURIComponent(op);el('actions').appendChild(a);});}
    function filter(){const q=el('search').value.toLocaleLowerCase('pl');const old=el('filament').value;el('filament').textContent='';const matches=data.items.filter(x=>x.label.toLocaleLowerCase('pl').includes(q));const prompt=document.createElement('option');prompt.value='';prompt.textContent='Wybierz filament…';el('filament').appendChild(prompt);matches.forEach(x=>{const o=document.createElement('option');o.value=x.id;o.textContent=x.label;el('filament').appendChild(o);});if(matches.some(x=>x.id===old))el('filament').value=old;else if(matches.length===1)el('filament').value=matches[0].id;el('count').textContent='Liczba wyników: '+matches.length;updateLinks();}
    el('search').oninput=filter;el('filament').onchange=updateLinks;filter();
    </script></body></html>`).setTitle('Menu magazynu 3D').addMetaTag('viewport','width=device-width, initial-scale=1');
}


// v7.3 — dwa etapy kalibracji; zapis w historii (objęty kopią arkusza).
// Jedna oczekująca kalibracja na rodzaj filamentu, nie na fizyczną szpulę.
function stanKalibracji_(id) {
    const sh=ss_().getSheetByName('Zużycie');
    const rows=sh.getRange(2,2,Math.max(1,sh.getLastRow()-1),4).getValues();
    let pending=null,last=null;
    for(const r of rows){
        if(String(r[0])!==id || !['Kalibracja – przed otwarciem','Kalibracja – po otwarciu'].includes(r[3]))continue;
        try{const x=JSON.parse(String(r[2]));if(r[3]==='Kalibracja – przed otwarciem')pending=x;else{last=x;pending=null;}}catch(e){}
    }
    return {pending,last};
}
function obliczKalibracje_(nominal,before,after){
    const n=liczba_(nominal,false,false), b=liczba_(before,false,false), a=liczba_(after,false,false);
    if(b<a||a<n)throw Error('Masa w opakowaniu musi być nie mniejsza niż po otwarciu, a masa po otwarciu nie mniejsza niż nominalna. Sprawdź pomiary.');
    const round=x=>Math.round(x*100)/100;
    return {nominal:n,before:b,after:a,estimatedTare:round(a-n),packaging:round(b-a)};
}
function kalibrujSzpule_(id,d,extra){
    const c=extra&&extra.calibration;if(!c)throw Error('Brak danych kalibracji.');
    const p=d.kalibracja.pending;
    if((p?p.token:'')!==String(c.pendingId||''))throw Error('Pomiar zmienił się. Odśwież kartę.');
    const log=ss_().getSheetByName('Zużycie');
    const nominal=liczba_(c.nominal,false,false),before=liczba_(c.before,false,false);
    if(before<nominal)throw Error('Waga w opakowaniu nie może być mniejsza niż nominalna masa filamentu.');
    const append=(label,x)=>log.appendRow([new Date(),id,0,JSON.stringify(x),label,0,0,0,'','','','',0,0]);
    if(c.stage==='before'){
        append('Kalibracja – przed otwarciem',{token:Utilities.getUuid(),nominal,before});
    }else if(c.stage==='after'){
        if(p&&(p.nominal!==nominal||p.before!==before))throw Error('Pomiary przed otwarciem różnią się od zapisanego pomiaru. Zapisz najpierw poprawiony etap przed otwarciem.');
        if(c.oldTare!==d.tare)throw Error('Tara zmieniła się. Odśwież kartę.');
        const result=obliczKalibracje_(nominal,before,c.after);
        const change=d.tare===''||c.replace===true;
        result.previousTare=d.tare;result.savedTare=change?result.estimatedTare:d.tare;result.source=change?'szacunkowa':'zachowana dotychczasowa';
        const sh=ss_().getSheetByName('Magazyn');
        const ids=sh.getRange(2,1,Math.max(1,sh.getLastRow()-1),1).getValues();
        const row=ids.findIndex(r=>String(r[0]).trim()===id)+2;
        if(row<2)throw Error('Brak filamentu.');
        const cell=sh.getRange(row,24);
        if(change)cell.setValue(result.savedTare);
        try{append('Kalibracja – po otwarciu',result);}catch(e){if(change)cell.setValue(d.tare);throw e;}
    }else throw Error('Nieznany etap kalibracji.');
    SpreadsheetApp.flush();return dane_(id);
}

// v8: historia pomiarów w tej samej operacji co korekta magazynu.
function stanSzpul_(id,count,allRows){
    const log=allRows?null:ss_().getSheetByName('Zużycie');
    const rows=(allRows||log.getRange(2,1,Math.max(1,log.getLastRow()-1),15).getValues()).filter(r=>String(r[1])===id);
    const reversed=new Set(rows.filter(r=>r[11]).map(r=>String(r[11])));
    let current=[], history=[], valid=false, measuredAt='';
    rows.forEach(r=>{
        const op=String(r[4]), undone=!!r[10]&&reversed.has(String(r[10]));
        if(op==='Inwentaryzacja'&&!r[11]){
            const date=r[0] instanceof Date?Utilities.formatDate(r[0],'Europe/Warsaw','dd.MM.yyyy HH:mm:ss'):String(r[0]);
            let a=null;
            if(r[14]){try{const parsed=JSON.parse(String(r[14]));if(Array.isArray(parsed)&&parsed.every(x=>x&&typeof x.sid==='string'&&['sealed','open','packed'].includes(x.kind)&&typeof x.net==='number'&&Number.isFinite(x.net)&&x.net>=0))a=parsed;}catch(e){}}
            if(a!==null){history.push({date,undone,rows:a,legacy:false});if(!undone){current=a;valid=true;measuredAt=date;}}
            else {history.push({date,undone,rows:[],legacy:true,note:String(r[3]||'')});if(!undone)valid=false;}
        }else if(!undone&&!r[11]&&['Inwentaryzacja','Zużycie','Dostawa','Wycofanie pustych szpul','Kalibracja – po otwarciu'].includes(op)){valid=false;}
    });
    const known=valid&&current.length===count;
    return {rows:current,history:history.slice(-15).reverse(),known,measuredAt,opened:known?current.filter(x=>x.kind!=='sealed').length:0,sealed:known?current.filter(x=>x.kind==='sealed').length:0,unknown:known?0:Math.max(0,count)};
}

// v9 — K1C: import tylko do kolejki, rozliczenie po potwierdzeniu.
const K1C_HEADERS = ['Klucz zadania','ID zadania','Plik','Status drukarki','Rozpoczęcie','Zakończenie','Czas druku (s)','Czas całkowity (s)','Zużycie (mm)','Plan (mm)','Plan (g)','Szacunek (g)','Profil wg API','Typ wg API','Slicer','Wersja slicera','Dysza (mm)','Warstwa (mm)','Liczba warstw','Dysza 1. warstwa (°C)','Stół 1. warstwa (°C)','Komora (°C)','Status rozliczenia','ID filamentu','Rozliczono (g)','Data rozliczenia','Uwagi'];
function k1cSheet_(){const s=ss_().getSheetByName('Wydruki K1C');if(!s)throw Error('Uruchom najpierw konfigurujK1C_ w edytorze Apps Script.');return s;}
function konfigurujK1C_(){secOwner_();return blokada_(()=>{let s=ss_().getSheetByName('Wydruki K1C');if(!s)s=ss_().insertSheet('Wydruki K1C');if(s.getLastRow()===0){if(s.getMaxColumns()<K1C_HEADERS.length)s.insertColumnsAfter(s.getMaxColumns(),K1C_HEADERS.length-s.getMaxColumns());s.getRange(1,1,1,K1C_HEADERS.length).setValues([K1C_HEADERS]).setBackground('#263a50').setFontColor('#ffffff').setFontWeight('bold').setWrap(true);s.setFrozenRows(1);s.setColumnWidth(3,350);s.setColumnWidth(13,250);s.setColumnWidth(27,300);s.getRange('E2:F').setNumberFormat('yyyy-mm-dd hh:mm:ss');s.getRange('Z2:Z').setNumberFormat('yyyy-mm-dd hh:mm:ss');}else if(s.getMaxColumns()<K1C_HEADERS.length||JSON.stringify(s.getRange(1,1,1,K1C_HEADERS.length).getValues()[0])!==JSON.stringify(K1C_HEADERS)){throw Error('Zakładka Wydruki K1C ma inny układ; nie nadpisano danych.');}SpreadsheetApp.flush();const p=PropertiesService.getScriptProperties();return 'Konfiguracja wydruków gotowa.';});}
function k1cNum_(v){return typeof v==='number'&&Number.isFinite(v)&&v>=0?v:'';}
function k1cText_(v){let s=String(v==null?'':v).slice(0,500);return secCell_(s);}
function k1cRow_(j){const m=j.metadata||{},id=String(j.job_id||''),start=k1cNum_(j.start_time),end=k1cNum_(j.end_time),status=String(j.status||'');if(!/^[a-zA-Z0-9_-]{1,80}$/.test(id)||start===''||end===''||end<=0||end<start||!['completed','error','cancelled','interrupted','klippy_shutdown','klippy_disconnect','server_exit'].includes(status))return null;const used=k1cNum_(j.filament_used),len=k1cNum_(m.filament_total),weight=k1cNum_(m.filament_weight_total),multi=String(m.filament_type||'').includes(';')||String(m.filament_ids||'').includes(';');let estimate=!multi&&used!==''&&len>0&&weight>0?Math.round(100*used*weight/len)/100:'';const profile=k1cProfile_(j.gcode_profile);const density=Number(profile.filament_density),diameter=Number(profile.filament_diameter);if(!multi&&!id.startsWith('TEST-')&&used!==''&&density>0&&density<5&&diameter>0&&diameter<4)estimate=Math.round(100*used*Math.PI*(diameter/2)**2*density/1000)/100;return ['K1C:'+id+':'+start,secCell_(id),k1cText_(j.filename),status,new Date(start*1000),new Date(end*1000),k1cNum_(j.print_duration),k1cNum_(j.total_duration),used,len,weight,estimate,k1cText_(m.filament_name),k1cText_(m.filament_type),k1cText_(m.slicer),k1cText_(m.slicer_version),k1cNum_(m.nozzle_diameter),k1cNum_(m.layer_height),k1cNum_(m.layer_count),k1cNum_(m.first_layer_extr_temp),k1cNum_(m.first_layer_bed_temp),k1cNum_(m.chamber_temp),'Oczekuje','','','',id.startsWith('TEST-')?'TEST – fikcyjny wydruk. Potwierdzenie odejmuje wyłącznie zapas testowy F011.':multi?'Wiele materiałów w metadanych – sprawdź podział i zatwierdź masę każdego filamentu.':(profile.filament_settings_id?'Profil z G-code; masa szacunkowa.':'Masa szacunkowa; profil z API może być błędny.'),JSON.stringify(profile)];}
function k1cTestSheet_(){const s=ss_().getSheetByName('Wydruki testowe');if(!s||JSON.stringify(s.getRange(1,1,1,27).getValues()[0])!==JSON.stringify(K1C_HEADERS))throw Error('Brakuje prawidłowej zakładki Wydruki testowe.');return s;}
function k1cTestStock_(){const s=ss_().getSheetByName('Środowisko testowe');if(!s||s.getRange('A2').getValue()!=='F011')throw Error('Brakuje środowiska testowego F011.');const stock=s.getRange('E2').getValue();if(typeof stock!=='number'||!Number.isFinite(stock)||stock<0)throw Error('Niepoprawny stan testowy F011.');return {s,stock};}
function k1cIsTest_(key){return String(key).startsWith('K1C:TEST-');}
function k1cImport_(s,rows){k1cExtra_(s);const last=s.getLastRow(),seen=new Set(last>1?s.getRange(2,1,last-1,1).getValues().flat().map(String):[]),fresh=[];for(const r of rows){if(!seen.has(r[0])){if(!k1cIsTest_(r[0])){const a=k1cAssigned_(r[0]);if(a)r[23]=a;}fresh.push(r);seen.add(r[0]);}}if(fresh.length){const end=last+fresh.length;if(end>s.getMaxRows())s.insertRowsAfter(s.getMaxRows(),end-s.getMaxRows());s.getRange(last+1,1,fresh.length,28).setValues(fresh);SpreadsheetApp.flush();for(const r of fresh)PropertiesService.getScriptProperties().deleteProperty('K1C_ASSIGN:'+r[0]);}return fresh.length;}
function doPost(e){const response=o=>ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);try{const raw=e&&e.postData&&e.postData.contents;if(!raw||raw.length>500000)throw Error('Niepoprawne żądanie');const p=JSON.parse(raw);if(p&&p.action==='pairDesktop')return response(secPairDesktop_(p));if(!p||!secApi_(p.token)){secDenied_('API_DENIED');return response({ok:false,error:'Niepoprawny token'});}if(['importK1C','resolveK1C','assignK1C','importAnycubic','resolveAnycubic','resolveCrealityMulti'].includes(p.action))secAudit_('API_REQUEST',p.action);if(p.action==='testCapability'){k1cSheet_();k1cTestSheet_();k1cTestStock_();return response({ok:true,safeTest:true,testStock:true});}if(p.action==='setupCheck'){return response(m3SetupCheck_());}if(p.action==='ping'){k1cSheet_();return response({ok:true,profiles:true,desktop:true,studio:13,security:!!PropertiesService.getScriptProperties().getProperty('SEC_ACCESS_HASH')});}if(p.action==='liveK1C')return response(blokada_(()=>k1cLiveWrite_(p.live)));if(p.action==='desktopData')return response({ok:true,data:k1cDesktopData_()});if(p.action==='studioData')return response({ok:true,data:studioData_()});if(p.action==='knownK1C')return response(blokada_(()=>studioKnown_(p.jobs)));if(p.action==='studioCommandStatus')return response(blokada_(()=>studioCommandStatus_(p)));if(p.action==='studioAlerts')return response(blokada_(()=>studioAlerts_()));if(p.action==='assignK1C')return response({ok:true,message:k1cAssign_(p.key,p.id)});if(p.action==='resolveK1C')return response({ok:true,message:k1cResolve_(p.key,p.id,p.grams,p.skip,p.expected)});if(p.action==='importAnycubic')return response(anycubicImport_(p.jobs));if(p.action==='knownAnycubic')return response(anycubicKnown_(p.jobs));if(p.action==='resolveAnycubic')return response({ok:true,message:anycubicResolve_(p.key,p.allocations,p.skip)});if(p.action==='resolveCrealityMulti')return response({ok:true,message:crealityResolveMulti_(p.key,p.allocations,p.skip)});if(p.action!=='importK1C'||!Array.isArray(p.jobs)||p.jobs.length>25)throw Error('Niepoprawny import');return response(blokada_(()=>{const rows=p.jobs.map(k1cRow_);if(rows.some(r=>!r))throw Error('Niepoprawne lub niezakończone zadanie');const real=rows.filter(r=>!k1cIsTest_(r[0])),test=rows.filter(r=>k1cIsTest_(r[0]));let ts;if(test.length){ts=k1cTestSheet_();k1cTestStock_();}const inserted=(real.length?k1cImport_(k1cSheet_(),real):0)+(test.length?k1cImport_(ts,test):0);SpreadsheetApp.flush();return {ok:true,inserted};}));}catch(e){return response({ok:false,error:String(e.message||e)});}}
function k1cData_(){return blokada_(()=>{const s=k1cSheet_(),ts=k1cTestSheet_(),read=q=>q.getLastRow()>1?crealityExtra_(q).getRange(2,1,q.getLastRow()-1,29).getValues():[],rows=read(s).filter(r=>!k1cIsTest_(r[0])).concat(read(ts).filter(r=>k1cIsTest_(r[0]))),log=ss_().getSheetByName('Zużycie'),n=log.getLastRow(),ops=n>1?log.getRange(2,11,n-1,2).getValues():[],reversed=new Set(ops.map(r=>String(r[1]||'')));const jobs=rows.slice().reverse().filter(r=>r[22]==='Oczekuje').concat(rows.slice().reverse().filter(r=>r[22]!=='Oczekuje').slice(0,50)).map(r=>({key:r[0],file:r[2],status:r[3],date:r[5] instanceof Date?Utilities.formatDate(r[5],'Europe/Warsaw','dd.MM.yyyy HH:mm'):String(r[5]),duration:r[6],mm:r[8],plannedMm:r[9],plannedGrams:r[10],grams:r[11],profile:r[12],type:r[13],slicer:r[14]+' '+r[15],nozzle:r[16],layer:r[17],layers:r[18],temp:r[19],bed:r[20],chamber:r[21],state:reversed.has('PRINT:'+r[0])?'Cofnięto':r[22],fil:r[23],used:r[24],note:r[26],details:k1cDecode_(r[27]),allocations:(()=>{try{return JSON.parse(r[28]||'[]')}catch(e){return []}})()}));const m=ss_().getSheetByName('Magazyn'),items=m.getRange(2,1,200,10).getValues().filter(r=>r[0]&&String(r[0])!=='F011').map(r=>({id:String(r[0]),label:[r[0],r[1],r[3]].join(' | '),stock:typeof r[9]==='number'?r[9]:null}));const mapping=Object.create(null);for(const r of rows.filter(r=>!k1cIsTest_(r[0])&&r[22]==='Rozliczony'&&!reversed.has('PRINT:'+r[0])).sort((a,b)=>Number(a[25])-Number(b[25]))){const p=k1cDecode_(r[27]).filament_settings_id;if(p&&items.some(x=>x.id===r[23]))mapping[p]=r[23];}for(const j of jobs){j.suggested=j.details.filament_settings_id?mapping[j.details.filament_settings_id]||'':'';const a=j.state==='Oczekuje'&&j.fil?j.fil:k1cAssigned_(j.key);if(items.some(x=>x.id===a))j.suggested=a;}return {jobs,items,live:k1cLiveRead_(),testItem:{id:'F011',label:'F011 | TEST PROGRAMU Z WINDOWSA',stock:k1cTestStock_().stock}};});}
function k1cResolve_(key,id,grams,skip,expected){return blokada_(()=>{const s=k1cIsTest_(key)?k1cTestSheet_():k1cSheet_(),rows=s.getRange(2,1,Math.max(1,s.getLastRow()-1),27).getValues(),i=rows.findIndex(r=>r[0]===key);if(i<0)throw Error('Nie znaleziono wydruku');const r=rows[i];if(k1cIsTest_(key)){if(!String(r[1]).startsWith('TEST-'))throw Error('Niespójny identyfikator testu.');const t=k1cTestStock_(),last=t.s.getLastRow(),entries=last>=5?t.s.getRange(5,1,last-4,6).getValues():[],old=entries.find(x=>x[1]===key);if(old){s.getRange(i+2,23,1,4).setValues([['Test zaliczony','F011',old[2],old[0]]]);SpreadsheetApp.flush();return 'Test już rozliczony – bez ponownego odjęcia.';}if(r[22]!=='Oczekuje')throw Error('Test już zamknięty');if(skip===true){s.getRange(i+2,23,1,4).setValues([['Test pominięty','','',new Date()]]);SpreadsheetApp.flush();return 'Test pominięty – zapas bez zmian.';}if(id!=='F011')throw Error('Test można rozliczyć wyłącznie na F011.');const u=liczba_(grams,false,true);if(u>t.stock||t.stock!==expected)throw Error('Stan F011 zmienił się lub jest za mały. Odśwież listę.');const after=Math.round((t.stock-u)*100)/100,now=new Date(),row=Math.max(5,last+1);if(row>t.s.getMaxRows())t.s.insertRowsAfter(t.s.getMaxRows(),row-t.s.getMaxRows());t.s.getRange(row,1,1,6).setValues([[now,key,u,t.stock,after,'Test K1C – bez wpływu na rzeczywisty magazyn']]);SpreadsheetApp.flush();s.getRange(i+2,23,1,4).setValues([['Test zaliczony','F011',u,now]]);SpreadsheetApp.flush();return 'Test zaliczony: F011 '+t.stock+' → '+after+' g. Rzeczywisty magazyn bez zmian.';}if(String(id)==='F011')throw Error('F011 jest dostępny wyłącznie dla testów.');const log=ss_().getSheetByName('Zużycie'),op='PRINT:'+key,old=log.getRange(2,1,Math.max(1,log.getLastRow()-1),12).getValues().find(x=>x[10]===op);if(old){s.getRange(i+2,23,1,4).setValues([['Rozliczony',old[1],old[2],old[0]]]);SpreadsheetApp.flush();return 'Już rozliczony – bez ponownego odjęcia.';}if(r[22]!=='Oczekuje')throw Error('Zadanie już zamknięte');if(skip===true){s.getRange(i+2,23,1,4).setValues([['Pominięty','','',new Date()]]);SpreadsheetApp.flush();return 'Pominięto bez zmiany zapasu.';}const u=liczba_(grams,false,true),d=dane_(String(id));if(!d.ready||u>d.stock||d.stock!==expected)throw Error('Stan zmienił się lub jest za mały. Odśwież listę.');log.appendRow([new Date(),String(id),u,'Import K1C '+key,'Zużycie',0,0,0,d.price,typeof d.price==='number'?Math.round(u*d.price/10)/100:'--',op,'']);SpreadsheetApp.flush();s.getRange(i+2,23,1,4).setValues([['Rozliczony',String(id),u,new Date()]]);SpreadsheetApp.flush();return 'Zapisano zużycie: '+u+' g.';});}
function k1cMenu_(){const base=JSON.stringify(baza_()).replace(/</g,'\\u003c');return HtmlService.createHtmlOutput(`<!doctype html><html lang="pl"><meta charset="utf-8"><style>body{font:16px Arial;background:#edf2f7;color:#172334;padding:16px;margin:auto;max-width:650px}article{background:white;border-radius:12px;padding:16px;margin:12px 0;overflow-wrap:anywhere}button,select,input{font:inherit;padding:10px;margin:6px 0;max-width:100%;box-sizing:border-box}select,input{width:100%}button{background:#087b52;color:white;border:0;border-radius:8px}button:disabled{opacity:.5}small{display:block;color:#526174;line-height:1.5}label{display:block}h3{margin:0 0 8px}</style><a id="back" target="_top">← Menu magazynu</a><h1>Wydruki K1C</h1><p>Wybierz rzeczywisty filament. Nazwa profilu z drukarki może być błędna. Starszych ręcznie rozliczonych wydruków nie odejmuj ponownie.</p><button id="refresh">Odśwież</button><p id="msg" role="status"></p><div id="jobs"></div><script>
const base=${base},el=id=>document.getElementById(id);el('back').href=base+'?mode=menu';const add=(parent,tag,text)=>{const a=document.createElement(tag);a.textContent=text;parent.appendChild(a);return a;};let busy=false;function message(s){el('msg').textContent=s;}function load(){if(busy)return;busy=true;message('Pobieranie…');google.script.run.withSuccessHandler(d=>{busy=false;render(d);message('');}).withFailureHandler(e=>{busy=false;message(e.message);}).k1cData(window.M3_SESSION);}el('refresh').onclick=load;function render(d){const root=el('jobs');root.textContent='';if(d.live&&d.live.key){const a=add(root,'article','');add(a,'h3','W trakcie: '+d.live.file);add(a,'small','Przypisanie nie zmienia zapasu. Aktualizacja: '+new Date(d.live.updated).toLocaleString());const sel=add(a,'select','');add(sel,'option','Wybierz filament…').value='';for(const x of d.items)add(sel,'option',x.label+' | '+x.stock+' g').value=x.id;sel.value=d.live.assigned||'';const b=add(a,'button','Zapisz przypisanie');b.onclick=()=>{if(busy||!sel.value)return;busy=true;b.disabled=true;google.script.run.withSuccessHandler(t=>{busy=false;alert(t);load();}).withFailureHandler(e=>{busy=false;b.disabled=false;message(e.message);}).k1cAssign(window.M3_SESSION,d.live.key,sel.value);};}if(!d.jobs.length){add(root,'p','Brak zaimportowanych wydruków.');return;}for(const j of d.jobs){const a=add(root,'article','');const test=String(j.key).startsWith('K1C:TEST-');if(test){a.style.border='2px dashed #c58b22';add(a,'p','TEST – odjęcie wyłącznie z F011 (środowisko testowe)');}add(a,'h3',j.file);add(a,'small',j.date+' | '+j.status+' | '+j.state);add(a,'p','Zużycie: '+(j.mm===''?'brak':(j.mm/1000).toFixed(3)+' m')+' | Szacunek: '+(j.grams===''?'brak':j.grams+' g')+' | Czas druku: '+Math.round(j.duration/60)+' min');add(a,'small','Profil API: '+j.profile+' | Typ: '+j.type+' | '+j.slicer+' | Dysza: '+j.nozzle+' mm | Warstwa: '+j.layer+' mm | Warstw: '+j.layers+' | Pierwsza warstwa: '+j.temp+' / '+j.bed+' °C | Komora: '+j.chamber+' °C');if(j.details&&Object.keys(j.details).length){add(a,'p','Profil filamentu: '+(j.details.filament_settings_id||'brak'));add(a,'p','Profil druku: '+(j.details.print_settings_id||'brak'));const det=add(a,'details','');add(det,'summary','Szczegóły profilu G-code');for(const [k,v] of Object.entries(j.details))add(det,'small',k+': '+v);}add(a,'small',j.note);if(j.state!=='Oczekuje'){add(a,'p',j.fil+' '+j.used+' g');continue;}add(a,'label','Rzeczywisty filament');const sel=add(a,'select','');const p=add(sel,'option','Wybierz filament…');p.value='';const available=test?[d.testItem]:d.items;available.forEach(x=>{const o=add(sel,'option',x.label+' | '+x.stock+' g');o.value=x.id;});if(test){sel.value='F011';sel.disabled=true;}else if(j.suggested&&available.some(x=>x.id===j.suggested)){sel.value=j.suggested;add(a,'small','Podpowiedź z ostatniego rozliczenia tego profilu – sprawdź filament.');}add(a,'label','Masa do odjęcia (g)');const g=add(a,'input','');g.type='number';g.min='0';g.step='0.01';g.value=j.grams;const prev=add(a,'p','');const ok=add(a,'button',test?'Potwierdź test i odejmij z F011':'Zatwierdź i odejmij');const skip=add(a,'button','Pomiń (już rozliczony / nie dotyczy)');const update=()=>{const x=available.find(x=>x.id===sel.value),u=Number(g.value);const valid=x&&x.stock!==null&&g.value!==''&&Number.isFinite(u)&&u>=0&&u<=x.stock;ok.disabled=!valid;prev.textContent=valid?'Stan: '+x.stock+' → '+(x.stock-u).toFixed(2)+' g':'Wybierz filament i sprawdź gramy.';};sel.onchange=update;g.oninput=update;update();const send=(sk)=>{if(busy)return;const x=available.find(x=>x.id===sel.value);if(!confirm(sk?'Pominąć bez zmiany magazynu?':test?'Potwierdzasz odjęcie '+g.value+' g wyłącznie z F011?':'Potwierdzasz zużycie '+g.value+' g?'))return;busy=true;ok.disabled=true;skip.disabled=true;message('Zapisywanie…');google.script.run.withSuccessHandler(s=>{busy=false;alert(s);load();}).withFailureHandler(e=>{busy=false;skip.disabled=false;update();message(e.message);}).k1cResolve(window.M3_SESSION,j.key,sel.value,g.value,sk,x?x.stock:null);};ok.onclick=()=>send(false);skip.onclick=()=>send(true);}}load();</script></html>`).setTitle('Wydruki K1C').addMetaTag('viewport','width=device-width, initial-scale=1');}

// v9.4: G-code profile whitelist and backward-compatible columns.
const K1C_PROFILE_KEYS=["filament_settings_id", "print_settings_id", "printer_settings_id", "filament_vendor", "filament_density", "filament_diameter", "sparse_infill_density", "sparse_infill_pattern", "wall_loops", "nozzle_temperature", "filament_flow_ratio", "pressure_advance", "filament_max_volumetric_speed", "retraction_length", "retraction_speed", "outer_wall_speed", "inner_wall_speed", "sparse_infill_speed", "travel_speed", "bed_temperature", "enable_pressure_advance", "initial_layer_print_height", "printer_id", "printer_model"];
function k1cProfile_(v){const out={};for(const k of K1C_PROFILE_KEYS){if(v&&typeof v[k]==='string')out[k]=v[k].slice(0,500);}return out;}
function k1cDecode_(v){try{return k1cProfile_(JSON.parse(v||'{}'));}catch(e){return {};}}
function k1cExtra_(s){if(s.getMaxColumns()<28)s.insertColumnsAfter(s.getMaxColumns(),28-s.getMaxColumns());const c=s.getRange(1,28);if(c.getValue()===''){c.setValue('Parametry G-code (JSON)').setBackground('#263a50').setFontColor('#ffffff').setFontWeight('bold').setWrap(true);s.setColumnWidth(28,350);}else if(c.getValue()!=='Parametry G-code (JSON)')throw Error('Kolumna AB jest zajęta – nie nadpisano danych.');return s;}

// v9.5: przypisanie przed zakończeniem, bez modyfikacji zapasu.
function k1cLiveRead_(){try{const x=JSON.parse(PropertiesService.getScriptProperties().getProperty('K1C_LIVE')||'null');if(!x||Date.now()-x.updated>180000)return null;x.assigned=k1cAssigned_(x.key);return x;}catch(e){return null;}}
function k1cAssigned_(key){return PropertiesService.getScriptProperties().getProperty('K1C_ASSIGN:'+key)||'';}
function k1cLiveWrite_(v){const p=PropertiesService.getScriptProperties();if(v===null){p.deleteProperty('K1C_LIVE');return {ok:true};}if(v)v.key='K1C:'+String(v.job_id||'')+':'+String(v.start_time);if(!v||!/^K1C:[a-zA-Z0-9_-]{1,80}:[0-9]+(?:\.[0-9]+)?$/.test(v.key)||k1cIsTest_(v.key))throw Error('Niepoprawny klucz aktywnego zadania');p.setProperty('K1C_LIVE',JSON.stringify({key:v.key,file:String(v.file||'').slice(0,500),status:String(v.status||''),plan:typeof v.plan==='number'&&Number.isFinite(v.plan)&&v.plan>=0?v.plan:null,multi:v.multi===true,updated:Date.now()}));return {ok:true};}
function k1cAssign_(key,id){return blokada_(()=>{if(!/^K1C:[a-zA-Z0-9_-]{1,80}:[0-9]+(?:\.[0-9]+)?$/.test(String(key))||k1cIsTest_(key)||String(id)==='F011')throw Error('Niepoprawne przypisanie.');rekord_(String(id));const s=k1cSheet_(),rows=studioRows_(s,24),i=rows.findIndex(r=>r[0]===key);if(i>=0){if(rows[i][22]!=='Oczekuje')throw Error('Wydruk już zamknięty.');s.getRange(i+2,24).setValue(String(id));SpreadsheetApp.flush();}else{PropertiesService.getScriptProperties().setProperty('K1C_ASSIGN:'+key,String(id));}return 'Zapisano przypisanie. Zapas bez zmian.';});}
function k1cDesktopData_(){const d=k1cData_(),m=ss_().getSheetByName('Magazyn');d.inventory=m.getRange(2,1,200,20).getValues().filter(r=>r[0]&&String(r[0])!=='F011').map(r=>({id:String(r[0]),name:String(r[1]),material:String(r[2]),color:String(r[3]),stock:typeof r[9]==='number'?r[9]:null,spools:typeof r[16]==='number'?r[16]:null,level:typeof r[10]==='number'?r[10]:null,status:String(r[12]),price:typeof r[7]==='number'?r[7]:null}));d.jobs=d.jobs.concat(anycubicJobs_());return d;}


// v10.0 Studio — authenticated read and retry preflight endpoints.
// These private helpers are reachable only via the token-checked doPost above.
function studioRows_(sheet, cols){const n=sheet.getLastRow();return n>1?sheet.getRange(2,1,n-1,cols).getValues():[];}
function studioKnown_(jobs){
    if(!Array.isArray(jobs)||jobs.length>25)throw Error('Niepoprawna lista identyfikatorów.');
    const keys=new Set(studioRows_(k1cSheet_(),1).concat(studioRows_(k1cTestSheet_(),1)).map(r=>String(r[0])));
    const known=jobs.map(j=>{const id=String(j.job_id||''),t=j.start_time;if(!/^[a-zA-Z0-9_-]{1,80}$/.test(id)||typeof t!=='number'||!Number.isFinite(t)||t<0)throw Error('Niepoprawny identyfikator.');return keys.has('K1C:'+id+':'+t);});
    return {ok:true,known};
}
function studioCommandStatus_(p){if(p.command==='resolveAnycubic')return anycubicCommandStatus_(p);if(p.command==='resolveCrealityMulti')return crealityMultiCommandStatus_(p);
    const key=String(p.key||'');if(!/^K1C:[a-zA-Z0-9_-]{1,80}:[0-9]+(?:\.[0-9]+)?$/.test(key))throw Error('Niepoprawny klucz.');
    const answer=(ready,done,message)=>({ok:true,verifyVersion:1,ready,done,message});
    const test=k1cIsTest_(key), row=studioRows_(test?k1cTestSheet_():k1cSheet_(),27).find(r=>String(r[0])===key);
    if(p.command==='assignK1C'){
        if(test)throw Error('Niepoprawne przypisanie testu.');rekord_(String(p.id));
        if(row){if(row[22]!=='Oczekuje')return answer(false,false,'Wydruk już zamknięty.');return answer(row[23]!==String(p.id),row[23]===String(p.id),'Przypisanie w arkuszu');}
        const live=k1cLiveRead_(), assigned=k1cAssigned_(key)===String(p.id);
        return answer(!assigned,assigned,assigned?'Przypisanie zapisane':'Przypisanie oczekuje na zapis');
    }
    if(p.command!=='resolveK1C')throw Error('Nieznana operacja.');
    if(!row)return answer(false,false,'Nie znaleziono wydruku.');
    if(p.verifyVersion!==1){const done=row[22]!=='Oczekuje';return answer(!done,done,done?'Zadanie już zamknięte':'');}
    const skip=p.skip===true, same=(id,g)=>String(id)===String(p.id)&&typeof g==='number'&&typeof p.grams==='number'&&Math.abs(g-p.grams)<0.000001;
    const entries=test?(k1cTestStock_().s.getLastRow()>=5?k1cTestStock_().s.getRange(5,1,k1cTestStock_().s.getLastRow()-4,6).getValues():[]):studioRows_(ss_().getSheetByName('Zużycie'),12);
    const ops=test?entries.filter(r=>r[1]===key):entries.filter(r=>r[10]==='PRINT:'+key);
    const reversed=!test&&entries.some(r=>r[11]==='PRINT:'+key);
    if(row[22]==='Oczekuje'){if(reversed||ops.length>1||ops.length===1&&(skip||!same(test?'F011':ops[0][1],ops[0][2])))return answer(false,false,'Konflikt istniejącego zapisu zużycia.');return answer(true,false,'Oczekuje');}
    if(skip)return answer(false,ops.length===0&&row[22]===(test?'Test pominięty':'Pominięty'),'Kontrola pominięcia');
    const ok=!reversed&&row[22]===(test?'Test zaliczony':'Rozliczony')&&same(row[23],row[24])&&ops.length===1&&same(test?'F011':ops[0][1],ops[0][2]);
    return answer(false,ok,ok?'Potwierdzono zapis w historii i magazynie.':'Konflikt: zapis różni się od polecenia lub został cofnięty.');
}
function studioAlerts_(){
    const s=ss_(),m=s.getSheetByName('Magazyn'),low=Number(s.getSheetByName('Ustawienia').getRange('B2').getValue());
    const items=m.getRange(2,1,200,13).getValues().filter(r=>r[0]&&String(r[0])!=='F011'&&typeof r[9]==='number'&&typeof r[10]==='number'&&r[10]<=low).map(r=>({id:String(r[0]),name:String(r[1]),stock:r[9]}));
    return {ok:true,low:items,pending:studioRows_(k1cSheet_(),23).filter(r=>r[0]&&!k1cIsTest_(r[0])&&r[22]==='Oczekuje').length+anycubicJobs_().filter(j=>j.state==='Oczekuje').length};
}
function studioData_(){
    const d=k1cDesktopData_(),s=ss_(),m=s.getSheetByName('Magazyn'),raw=m.getRange(2,1,200,24).getValues(),photos=m.getRange(2,21,200,1).getFormulas(),log=studioRows_(s.getSheetByName('Zużycie'),15);
    const byId=new Map(raw.map((r,i)=>[String(r[0]),{r,i}]));
    d.inventory.forEach(x=>{const a=byId.get(x.id),r=a.r,p=photos[a.i][0].match(/^=IMAGE\("(https:\/\/[^"\r\n]+)"\)$/i);x.brand=String(r[4]);x.photo=p?p[1]:'';x.tare=typeof r[23]==='number'?r[23]:null;x.value=typeof r[19]==='number'?r[19]:null;const st=stanSzpul_(x.id,x.spools||0,log);x.spoolState={known:st.known,opened:st.opened,sealed:st.sealed,unknown:st.unknown,measuredAt:st.measuredAt,rows:st.known?st.rows.map(r=>({sid:r.sid,kind:r.kind,net:r.net})):[]};});
    const rev=new Set(log.map(r=>String(r[11]||''))),jobs=studioRows_(k1cSheet_(),27).filter(r=>r[0]&&!k1cIsTest_(r[0]));
    const settled=jobs.filter(r=>r[22]==='Rozliczony'&&!rev.has('PRINT:'+r[0])&&typeof r[24]==='number');
    const failed=settled.filter(r=>r[3]!=='completed');
    d.usageHistory=settled.map(r=>({key:String(r[0]),file:String(r[2]),date:r[5] instanceof Date?r[5].toISOString():String(r[5]),plannedGrams:r[10],grams:r[11],mm:r[8],used:r[24],fil:String(r[23])})).reverse();
    const daily={};const today=Utilities.formatDate(new Date(),'Europe/Warsaw','yyyy-MM-dd');const now=new Date(today+'T12:00:00Z');for(let i=6;i>=0;i--){const a=new Date(now.getTime()-i*86400000);daily[a.toISOString().slice(0,10)]=0;}
    for(const r of log){if(!r[1]||String(r[1])==='F011'||r[4]!=='Zużycie'||r[11]||rev.has(String(r[10]))||!(r[0] instanceof Date)||typeof r[2]!=='number')continue;const k=Utilities.formatDate(r[0],'Europe/Warsaw','yyyy-MM-dd');if(Object.prototype.hasOwnProperty.call(daily,k))daily[k]+=r[2];}
    const anyJobs=anycubicJobs_(),anySettled=anyJobs.filter(j=>j.state==='Rozliczony');
    d.usageHistory=d.usageHistory.concat(anySettled.map(j=>({key:j.key,file:j.file,date:j.timestamp,plannedGrams:j.plannedGrams,grams:j.grams,mm:j.mm,used:j.used,fil:j.fil}))).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
    const used=settled.reduce((a,r)=>a+r[24],0)+anySettled.reduce((a,j)=>a+(Number(j.used)||0),0),waste=failed.reduce((a,r)=>a+r[24],0)+anySettled.filter(j=>j.status!=='completed').reduce((a,j)=>a+(Number(j.used)||0),0);
    d.stats={used,waste,failed:failed.length+anySettled.filter(j=>j.status!=='completed').length,settled:settled.length+anySettled.length,pending:jobs.filter(r=>r[22]==='Oczekuje').length+anyJobs.filter(j=>j.state==='Oczekuje').length,pendingFailed:jobs.filter(r=>r[22]==='Oczekuje'&&r[3]!=='completed').length+anyJobs.filter(j=>j.state==='Oczekuje'&&j.status!=='completed').length,daily:Object.keys(daily).map(date=>({date,grams:Math.round(daily[date]*100)/100}))};
    const settings=s.getSheetByName('Ustawienia'),b=settings.getRange('B8:B10').getDisplayValues().flat();d.backup={schedule:b[0],last:b[1],folder:b[2]};d.thresholds={low:Number(settings.getRange('B2').getValue()),mid:Number(settings.getRange('B3').getValue())};
    const calc=s.getSheetByName('Kalkulator wydruku').getRange('B7:B9').getValues().flat();d.costDefaults={watts:calc[0],electricity:calc[1],wear:calc[2]};return d;
}


// v10.1 — access-key authentication; persistent, revocable browser sessions.
const SEC_TTL_MS=90*24*60*60*1000;
function secHash_(s){return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,String(s),Utilities.Charset.UTF_8).map(x=>('0'+((x+256)%256).toString(16)).slice(-2)).join('');}
function secEqual_(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==64||b.length!==64)return false;let d=0;for(let i=0;i<64;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;}
function secRandom_(){return (Utilities.getUuid()+Utilities.getUuid()).replace(/-/g,'').toLowerCase();}
function secFormula_(s){return /^[\s\x00-\x1f\x7f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]*[=+\-@]/.test(String(s));}
function secCell_(v){if(typeof v!=='string')return v;return secFormula_(v)?"'"+v:v;}
function secOwner_(){const a=Session.getActiveUser().getEmail();if(!a)throw Error('Brak autoryzacji właściciela.');const o=DriveApp.getFileById(arkuszId_()).getOwner();if(!o||a.toLowerCase()!==o.getEmail().toLowerCase())throw Error('Tylko właściciel arkusza może wykonać tę funkcję w edytorze Apps Script.');}
function secAudit_(event,detail){try{const sh=ss_().getSheetByName('Bezpieczeństwo');if(sh)sh.appendRow([new Date(),secCell_(String(event).slice(0,60)),secCell_(String(detail||'').slice(0,120))]);}catch(e){console.warn('Nie udało się zapisać zdarzenia bezpieczeństwa.');}}
function secDenied_(event){try{const c=CacheService.getScriptCache();if(!c.get('SEC_LOG_'+event)){c.put('SEC_LOG_'+event,'1',60);secAudit_(event,'Co najmniej jedna odmowa w tej minucie');}}catch(e){}}
function secRevokeAll_(){const p=PropertiesService.getScriptProperties();Object.keys(p.getProperties()).filter(k=>k.startsWith('SEC_SESSION_')).forEach(k=>p.deleteProperty(k));}
function securitySetup_(){secOwner_();return blokada_(()=>{const p=PropertiesService.getScriptProperties();let sh=ss_().getSheetByName('Bezpieczeństwo');if(!sh){sh=ss_().insertSheet('Bezpieczeństwo');sh.appendRow(['Data','Zdarzenie','Opis']);sh.getRange(1,1,1,3).setFontWeight('bold').setBackground('#263a50').setFontColor('#ffffff');sh.setFrozenRows(1);sh.setColumnWidth(2,220);sh.setColumnWidth(3,350);}const old=p.getProperty('K1C_SYNC_TOKEN');if(old&&!p.getProperty('SEC_API_HASH')){p.setProperty('SEC_API_HASH',secHash_(old));p.deleteProperty('K1C_SYNC_TOKEN');}if(!p.getProperty('SEC_ACCESS_HASH')){const k=secRandom_();p.setProperty('SEC_ACCESS_HASH',secHash_(k));console.log('KLUCZ DOSTĘPU DO MAGAZYNU (zapisz prywatnie): '+k);}secAudit_('SEC_SETUP','Konfiguracja ochrony');return 'Ochrona skonfigurowana. Klucz dostępu jest w dzienniku, jeśli został wygenerowany.';});}
function securityRotateAccess_(){secOwner_();return blokada_(()=>{const k=secRandom_(),p=PropertiesService.getScriptProperties();p.setProperty('SEC_ACCESS_HASH',secHash_(k));secRevokeAll_();secAudit_('ACCESS_ROTATED','Wszystkie sesje unieważniono');console.log('NOWY KLUCZ DOSTĘPU: '+k);return 'Klucz zmieniony.';});}
function securityRevokeSessions_(){secOwner_();return blokada_(()=>{secRevokeAll_();secAudit_('SESSIONS_REVOKED','Wszystkie sesje unieważniono');return 'Sesje unieważnione.';});}
function securityRotateToken_(){secOwner_();return blokada_(()=>{const t=secRandom_(),p=PropertiesService.getScriptProperties();p.setProperty('SEC_API_HASH',secHash_(t));p.deleteProperty('SEC_SYNC_HASHES');p.deleteProperty('K1C_SYNC_TOKEN');secAudit_('API_ROTATED','Poprzedni token unieważniony');console.log('NOWY TOKEN SYNCHRONIZACJI MAGAZYNU: '+t);return 'Zaktualizuj token w Windows.';});}
function securityRevokeToken_(){secOwner_();return blokada_(()=>{const p=PropertiesService.getScriptProperties();p.deleteProperty('SEC_API_HASH');p.deleteProperty('SEC_SYNC_HASHES');p.deleteProperty('K1C_SYNC_TOKEN');secAudit_('API_REVOKED','Synchronizacja zablokowana do rotacji');return 'Token unieważniony.';});}
function secSyncHashes_(){const raw=PropertiesService.getScriptProperties().getProperty('SEC_SYNC_HASHES');if(!raw)return [];let list;try{list=JSON.parse(raw);}catch(e){throw Error('Niepoprawna konfiguracja synchronizacji.');}if(!Array.isArray(list)||list.length>16||list.some(h=>typeof h!=='string'||!/^[a-f0-9]{64}$/.test(h)))throw Error('Niepoprawna konfiguracja synchronizacji.');return list;}
function secApi_(v){if(typeof v!=='string'||!/^[a-zA-Z0-9_-]{32,160}$/.test(v))return false;const h=secHash_(v),p=PropertiesService.getScriptProperties();let ok=secEqual_(p.getProperty('SEC_API_HASH'),h);for(const saved of secSyncHashes_())ok=secEqual_(saved,h)||ok;return ok;}
function secPairDesktop_(request){return blokada_(()=>{const p=PropertiesService.getScriptProperties(),cache=CacheService.getScriptCache(),rate=Number(cache.get('SEC_PAIR_FAILURES')||0);if(rate>=8)throw Error('Zbyt wiele prób. Spróbuj za minutę.');const key=request.accessKey,token=request.token,h=p.getProperty('SEC_ACCESS_HASH');if(!h||typeof key!=='string'||!/^[a-f0-9]{64}$/i.test(key)||!secEqual_(h,secHash_(key.toLowerCase()))){cache.put('SEC_PAIR_FAILURES',String(rate+1),60);secDenied_('PAIR_DENIED');throw Error('Niepoprawny klucz dostępu do magazynu.');}if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token))throw Error('Niepoprawny kod urządzenia.');const tokenHash=secHash_(token),all=secSyncHashes_();if(!all.includes(tokenHash)){if(all.length>=16)throw Error('Osiągnięto limit połączonych komputerów.');all.push(tokenHash);p.setProperty('SEC_SYNC_HASHES',JSON.stringify(all));secAudit_('DESKTOP_PAIRED','Dodano komputer Windows');}cache.remove('SEC_PAIR_FAILURES');return {ok:true,paired:true};});}
function secAuth_(v){
    const deny=()=>{secDenied_('SESSION_DENIED');throw Error('Brak ważnej sesji. Zaloguj się ponownie.');};
    if(typeof v!=='string'||!/^[a-f0-9]{64}$/.test(v))return deny();
    const p=PropertiesService.getScriptProperties(),key='SEC_SESSION_'+secHash_(v),now=Date.now(),until=Number(p.getProperty(key));
    if(!until||until<=now)return deny();
    if(until-now<SEC_TTL_MS-86400000)blokada_(()=>{const t=Number(p.getProperty(key));if(!t||t<=Date.now())return deny();p.setProperty(key,String(Date.now()+SEC_TTL_MS));});
    return key;
}
function secLogin(key){return blokada_(()=>{const p=PropertiesService.getScriptProperties(),now=Date.now(),c=CacheService.getScriptCache(),rate=Number(c.get('SEC_LOGIN_FAILURES')||0);if(rate>=8)throw Error('Zbyt wiele prób. Spróbuj za minutę.');const h=p.getProperty('SEC_ACCESS_HASH');if(!h||typeof key!=='string'||!(/^[a-f0-9]{64}$/i.test(key))||!secEqual_(h,secHash_(key.toLowerCase()))){c.put('SEC_LOGIN_FAILURES',String(rate+1),60);secDenied_('LOGIN_FAILED');throw Error('Niepoprawny klucz dostępu.');}c.remove('SEC_LOGIN_FAILURES');const all=p.getProperties(),sessions=Object.keys(all).filter(k=>k.startsWith('SEC_SESSION_'));sessions.forEach(k=>{if(Number(all[k])<=now)p.deleteProperty(k);});const active=sessions.filter(k=>Number(all[k])>now).sort((a,b)=>Number(all[a])-Number(all[b]));while(active.length>=25)p.deleteProperty(active.shift());const token=secRandom_();p.setProperty('SEC_SESSION_'+secHash_(token),String(now+SEC_TTL_MS));secAudit_('LOGIN_OK','Nowa sesja');return token;});}
function secLogout(session){const k=secAuth_(session);PropertiesService.getScriptProperties().deleteProperty(k);secAudit_('LOGOUT','Sesja zakończona');return true;}
function secPage(session,route){secAuth_(session);const r=route&&typeof route==='object'?route:{},p={};if(['menu','new','prints'].includes(r.mode))p.mode=r.mode;if(typeof r.id==='string'&&/^F[0-9]{3,8}$/.test(r.id))p.id=r.id;if(['use','add','inventory','tare','calibrate','empty','price','photo','undo'].includes(r.op))p.op=r.op;return secRender_({parameter:p}).getContent();}
function nowyFilament(session,f){secAuth_(session);const r=nowyFilament_(f);secAudit_('FORM_WRITE','Nowy filament');return r;}
function zapiszOperacje(session,id,mode,qty,mass,used,price,photo,extra){secAuth_(session);const r=zapiszOperacje_(id,mode,qty,mass,used,price,photo,extra);secAudit_('FORM_WRITE','Operacja magazynowa');return r;}
function k1cData(session){secAuth_(session);return k1cData_();}
function k1cAssign(session,key,id){secAuth_(session);const r=k1cAssign_(key,id);secAudit_('FORM_WRITE','Przypisanie K1C');return r;}
function k1cResolve(session,key,id,grams,skip,expected){secAuth_(session);const r=k1cResolve_(key,id,grams,skip,expected);secAudit_('FORM_WRITE','Rozliczenie K1C');return r;}
function doGet(e){const r=e&&e.parameter||{},route={mode:String(r.mode||'').slice(0,20),id:String(r.id||'').slice(0,20),op:String(r.op||'').slice(0,20)},json=JSON.stringify(route).replace(/</g,'\\u003c');return HtmlService.createHtmlOutput(`<!doctype html><html lang="pl"><head><meta charset="utf-8"><style id="m3LoginStyle">body{margin:0;padding:24px;background:#edf2f7;font:16px Arial;color:#172334}#login{max-width:460px;margin:12vh auto;padding:24px;background:white;border-radius:16px;box-shadow:0 10px 40px #17233418}input[type=password]{box-sizing:border-box;width:100%;padding:12px;margin:12px 0;border:1px solid #aebccd;border-radius:8px;font:inherit}button{padding:10px 16px;border:0;border-radius:8px;background:#087b52;color:white;font:inherit;cursor:pointer}small{display:block;color:#54677a;margin:12px 0}#m3SecurityBar{text-align:right;margin:4px 0 12px}#m3SecurityBar button{background:#263a50;color:white;font:14px Arial;padding:8px 12px}</style></head><body><main id="login"><h1>Magazyn 3D</h1><p>Dostęp prywatny</p><form id="loginForm"><label for="secret">Klucz dostępu do magazynu</label><input id="secret" type="password" autocomplete="off" required maxlength="64"><label><input type="checkbox" id="remember" checked> Zapamiętaj na tym urządzeniu</label><small>Użyj klucza z funkcji securitySetup_. To nie jest token synchronizatora.</small><button id="submit">Zaloguj</button></form><details style="margin-top:16px"><summary>Nie pamiętam kodu dostępu</summary><p>Otwórz Studio, Ustawienia → Bezpieczeństwo → Odzyskaj kod. Jeśli nie masz Studio, otwórz własny arkusz Google, Rozszerzenia → Apps Script. Utwórz tymczasowy plik Odzyskiwanie.gs, wklej poniższy kod, zapisz i uruchom odzyskajKodLogowania jako właściciel. W dzienniku zapisz NOWY KLUCZ DOSTĘPU. Usuń tymczasowy plik i zapisz projekt. Nie wdrażaj go. Stary kod i sesje zostaną unieważnione, token synchronizacji magazynu pozostanie bez zmian.</p><pre style="white-space:pre-wrap;user-select:all">function odzyskajKodLogowania() {&#10;  secOwner_();&#10;  return securityRotateAccess_();&#10;}</pre></details><p id="status" role="status">Sprawdzanie sesji…</p></main><script>(function(){'use strict';const route=${json},storage='m3session-v101-'+${JSON.stringify(arkuszId_())};let session='';const $=id=>document.getElementById(id);function read(){try{return localStorage.getItem(storage)||'';}catch(e){return '';}}function clear(){try{localStorage.removeItem(storage);}catch(e){}}function fail(e){const msg=String(e&&e.message||'Nie udało się zalogować.');if(msg.includes('Brak ważnej sesji')){session='';clear();}$('status').textContent=msg;$('submit').disabled=false;$('secret').focus();}function render(html){const doc=new DOMParser().parseFromString(html,'text/html');document.getElementById('m3LoginStyle')?.remove();const css=document.createElement('style');css.textContent='#m3SecurityBar{text-align:right;margin:4px 0 12px}#m3SecurityBar button{background:#263a50;color:white;font:14px Arial;padding:8px 12px;border:0;border-radius:8px;cursor:pointer}';document.head.append(css);const scripts=Array.from(doc.querySelectorAll('script'));scripts.forEach(s=>s.remove());for(const style of doc.querySelectorAll('style'))document.head.append(document.importNode(style,true));document.body.replaceChildren(...Array.from(doc.body.childNodes).map(n=>document.importNode(n,true)));window.M3_SESSION=session;const bar=document.createElement('div');bar.id='m3SecurityBar';const out=document.createElement('button');out.textContent='Wyloguj';out.addEventListener('click',()=>{clear();const old=session;window.M3_SESSION='';document.body.textContent='Wylogowano. Otwórz ponownie menu magazynu.';google.script.run.withSuccessHandler(()=>{}).withFailureHandler(()=>{document.body.textContent='Sesja usunięta z tego urządzenia, ale serwer nie potwierdził unieważnienia. Użyj securityRevokeSessions_ w Apps Script.';}).secLogout(old);});bar.append(out);document.body.prepend(bar);for(const original of scripts){if(original.hasAttribute('src'))continue;const script=document.createElement('script');script.textContent=original.textContent;document.body.append(script);}}function open(){if(!session){$('status').textContent='Zaloguj się kluczem dostępu.';return;}$('submit').disabled=true;google.script.run.withSuccessHandler(render).withFailureHandler(fail).secPage(session,route);}$('loginForm').addEventListener('submit',e=>{e.preventDefault();const remember=$('remember').checked,key=$('secret').value.trim();$('secret').value='';$('submit').disabled=true;$('status').textContent='Logowanie…';google.script.run.withFailureHandler(fail).withSuccessHandler(t=>{session=t;if(remember){try{localStorage.setItem(storage,t);}catch(e){}}else clear();open();}).secLogin(key);});session=read();open();})();</script></body></html>`).setTitle('Magazyn 3D – logowanie').addMetaTag('viewport','width=device-width, initial-scale=1');}

// Run only through the temporary owner-only setup wrapper, before deployment.
function m3Initialize_(){
 const s=SpreadsheetApp.getActiveSpreadsheet(), p=PropertiesService.getScriptProperties();
 if(!s||!Session.getActiveUser().getEmail()||DriveApp.getFileById(s.getId()).getOwner().getEmail().toLowerCase()!==Session.getActiveUser().getEmail().toLowerCase())throw Error('Otwórz Apps Script z własnego, pustego arkusza jako właściciel.');
 if(p.getProperty('M3_SHEET_ID')||s.getSheets().length!==1||s.getSheets()[0].getLastRow()!==0)throw Error('Arkusz nie jest pusty. Nie nadpisano istniejących danych.');
 s.setSpreadsheetLocale('en_US');s.setSpreadsheetTimeZone('Europe/Warsaw');s.rename('MAGAZYN FILAMENTÓW 3D');
 const first=s.getSheets()[0];first.setName('Podsumowanie');
 function tab(name,headers,rows){const sh=name==='Podsumowanie'?first:s.insertSheet(name);if(sh.getMaxColumns()<headers.length)sh.insertColumnsAfter(sh.getMaxColumns(),headers.length-sh.getMaxColumns());if(sh.getMaxRows()<rows)sh.insertRowsAfter(sh.getMaxRows(),rows-sh.getMaxRows());sh.getRange(1,1,1,headers.length).setValues([headers]).setBackground('#263a50').setFontColor('#ffffff').setFontWeight('bold').setWrap(true);sh.setFrozenRows(1);return sh;}
 const summary=tab('Podsumowanie',['Wskaźnik','Wartość'],20);
 const m=tab('Magazyn',['ID','Nazwa','Materiał','Kolor','Producent','Masa nominalna (g)','Stan początkowy (g)','Cena/kg (PLN)','Zużyto (g)','Pozostało (g)','Poziom %','Poziom','Status','Dawne notatki','Początkowe szpule','Dostawy (g)','Szpule','Dostawy (szt.)','Wycofane (szt.)','Wartość (PLN)','Zdjęcie','URL','Notatki','Tara (g)'],201);
 const l=tab('Zużycie',['Data','ID','Zużycie (g)','Notatki','Operacja','Dostawa (g)','Dostawa (szt.)','Wycofano (szt.)','Cena/kg','Koszt (PLN)','ID operacji','ID korygowanej operacji','Korekta masy (g)','Korekta szpul','Pomiary szpul v8 (JSON)'],1000);
 const qr=tab('Kody QR',['ID','Nazwa','Adres karty','Kod QR (opcjonalny)'],201);
 const u=tab('Ustawienia',['Parametr','Wartość','','Materiały'],201);
 u.getRange('A2:B10').setValues([['Mały zapas',0.2],['Średni zapas',0.5],['Adres aplikacji /exec',''],['Waluta','PLN'],['Pojemność katalogu',200],['Strefa czasowa','Europe/Warsaw'],['Kopie automatyczne','Nieaktywne'],['Ostatnia kopia',''],['Folder kopii','']]);
 u.getRange('D2:D13').setValues(['PLA','PLA+','PETG','ABS','ASA','TPU','PA','PC','PVA','HIPS','PET','Inne'].map(x=>[x]));u.getRange('B2:B3').setNumberFormat('0%');u.setColumnWidth(1,230);u.setColumnWidth(2,450);
 const shopping=tab('Lista zakupów',['ID','Nazwa','Materiał','Kolor','Pozostało (g)','Status'],201);
 tab('Historia cen',['Data','ID','Nazwa','Stara cena/kg','Nowa cena/kg','Źródło','Notatki'],1000);
 const stats=tab('Statystyki',['Wskaźnik','Wartość'],30);
 const calc=tab('Kalkulator wydruku',['Parametr','Wartość'],20);
 calc.getRange('A2:B9').setValues([['Masa (g)',0],['Cena/kg (PLN)',0],['Czas (h)',0],['Koszt filamentu',''],['Koszt całkowity',''],['Moc drukarki (W)',150],['Energia (PLN/kWh)',1],['Zużycie drukarki (PLN/h)',0]]);calc.getRange('B5').setFormula('=B2*B3/1000');calc.getRange('B6').setFormula('=B5+B4*(B7/1000*B8+B9)');
 const real=tab('Wydruki K1C',K1C_HEADERS.concat(['Parametry G-code (JSON)']),1000);const test=tab('Wydruki testowe',K1C_HEADERS.concat(['Parametry G-code (JSON)']),1000);
 for(const sh of [real,test]){sh.getRange('E2:F').setNumberFormat('yyyy-mm-dd hh:mm:ss');sh.getRange('Z2:Z').setNumberFormat('yyyy-mm-dd hh:mm:ss');sh.setColumnWidth(3,350);}
 const t=tab('Środowisko testowe',['ID','Nazwa','Stan początkowy (g)','Zużyto (g)','Pozostało (g)','Szpule'],1000);
 t.getRange('A2:F2').setValues([['F011','Zapas wyłącznie testowy',1000,'=SUM(C5:C)','=C2-D2',1]]);t.getRange('A4:F4').setValues([['Data','Klucz','Zużyto (g)','Przed (g)','Po (g)','Opis']]);
 const cols={};for(const c of [9,10,11,12,13,16,17,18,19,20])cols[c]=[];const qrRows=[];
 for(let r=2;r<=201;r++){
  const f=x=>'=IF(A'+r+'="","",'+x+')', sum=c=>'SUMIF(\'Zużycie\'!B:B,A'+r+',\'Zużycie\'!'+c+':'+c+')';
  const forms={9:f(sum('C')),10:f('G'+r+'+P'+r+'-I'+r+'+'+sum('M')),11:f('IFERROR(J'+r+'/(Q'+r+'*F'+r+'),IF(J'+r+'>0,1,0))'),12:f('REPT("█",MAX(0,MIN(10,ROUND(K'+r+'*10))))'),13:f('IF(J'+r+'<0,"BŁĄD",IF(J'+r+'=0,"Brak",IF(K'+r+'<=Ustawienia!$B$2,"Mało",IF(K'+r+'<=Ustawienia!$B$3,"Średnio","Dużo"))))'),16:f(sum('F')),17:f('O'+r+'+R'+r+'-S'+r+'+'+sum('N')),18:f(sum('G')),19:f(sum('H')),20:f('IF(ISNUMBER(H'+r+'),J'+r+'*H'+r+'/1000,"")')};
  for(const c in forms)cols[c].push([forms[c]]);
  qrRows.push(['=IF(Magazyn!A'+r+'="","",Magazyn!A'+r+')','=IF(A'+r+'="","",Magazyn!B'+r+')','=IF(OR(A'+r+'="",Ustawienia!$B$4=""),"",Ustawienia!$B$4&"?id="&A'+r+')']);
 }
 for(const c in cols)m.getRange(2,Number(c),200,1).setFormulas(cols[c]);qr.getRange(2,1,200,3).setFormulas(qrRows);
 m.getRange('K2:K201').setNumberFormat('0%');m.getRange('H2:H201').setNumberFormat('0.00');m.getRange('T2:T201').setNumberFormat('0.00');m.setColumnWidth(2,250);m.setColumnWidth(23,250);m.getRange('C2:C201').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInRange(u.getRange('D2:D13'),true).build());
 l.getRange('A2:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');
 summary.getRange('A2:B6').setValues([['Pozostało (g)','=SUM(Magazyn!J2:J201)'],['Szpule','=SUM(Magazyn!Q2:Q201)'],['Zużyto (g)','=SUM(Magazyn!I2:I201)'],['Wartość (PLN)','=SUM(Magazyn!T2:T201)'],['Liczba filamentów','=COUNTA(Magazyn!A2:A201)']]);
 stats.getRange('A2:B4').setValues([['Zużyto (g)','=SUM(Magazyn!I2:I201)'],['Koszt zużycia (PLN)',"=SUM('Zużycie'!J2:J)"],['Liczba dostaw',"=COUNTIF('Zużycie'!E2:E,\"Dostawa\")"]]);
 shopping.getRange('A2').setFormula('=IFERROR(FILTER({Magazyn!A2:D201,Magazyn!J2:J201,Magazyn!M2:M201},Magazyn!A2:A201<>"",Magazyn!K2:K201<=Ustawienia!B2),"")');
 SpreadsheetApp.flush();p.setProperty('M3_SHEET_ID',s.getId());securitySetup_();konfigurujK1C_();console.log('MAGAZYN GOTOWY. Zapisz klucz dostępu do magazynu z dziennika.');
}

// Read-only structural check for the first-installation wizard, after API authentication.
function m3SetupCheck_(){
 const s=ss_(),m=s.getSheetByName('Magazyn'),q=s.getSheetByName('Kody QR');
 const required=['Podsumowanie','Magazyn','Zużycie','Kody QR','Ustawienia','Lista zakupów','Historia cen','Statystyki','Kalkulator wydruku','Wydruki K1C','Wydruki testowe','Środowisko testowe','Bezpieczeństwo'];
 if(required.some(n=>!s.getSheetByName(n)))throw Error('Brakuje wymaganej zakładki');
 for(const c of [9,10,11,12,13,16,17,18,19,20])if(m.getRange(2,c,200,1).getFormulas().some(r=>!r[0]))throw Error('Niekompletne formuły magazynu');
 if(q.getRange('C2:C201').getFormulas().some(r=>!r[0]))throw Error('Niekompletne adresy kart QR');
 const rows=m.getRange(2,1,200,24).getValues();for(const r of rows){if(r[0]&&[8,9,10,16].some(i=>typeof r[i]!=='number'||!Number.isFinite(r[i])))throw Error('Błąd formuły w magazynie');}
 k1cSheet_();k1cTestSheet_();k1cTestStock_();return {ok:true,webapp:baza_(),schema:'starter-10.4.5'};
}
// v10.5.13 — separate Anycubic jobs and idempotent multi-filament settlement.
const ANYCUBIC_HEADERS=K1C_HEADERS.concat(['Parametry G-code (JSON)','Podział filamentów (JSON)']);
function anycubicSheet_(create){
  const book=ss_();let sheet=book.getSheetByName('Wydruki Anycubic');
  if(!sheet&&create){sheet=book.insertSheet('Wydruki Anycubic');if(sheet.getMaxColumns()<29)sheet.insertColumnsAfter(sheet.getMaxColumns(),29-sheet.getMaxColumns());sheet.getRange(1,1,1,29).setValues([ANYCUBIC_HEADERS]).setBackground('#263a50').setFontColor('#ffffff').setFontWeight('bold').setWrap(true);sheet.setFrozenRows(1);sheet.setColumnWidth(3,350);sheet.setColumnWidth(29,400);}
  if(sheet&&JSON.stringify(sheet.getRange(1,1,1,29).getValues()[0])!==JSON.stringify(ANYCUBIC_HEADERS))throw Error('Zakładka Wydruki Anycubic ma inny układ.');
  return sheet;
}
function anycubicKey_(j){const id=String(j.job_id||''),start=Number(j.start_time);if(!/^AC-[a-f0-9]{24}$/.test(id)||!Number.isInteger(start)||start<946684800)return '';return 'ANYCUBIC:'+id+':'+start;}
function anycubicRow_(j){const key=anycubicKey_(j);if(!key)return null;const row=k1cRow_(j);if(!row)return null;row[0]=key;row[26]='Pomiar łączny z drukarki (mm). Przypisz filamenty i masy z Anycubic Slicer Next.';row.push('');return row;}
function anycubicImport_(jobs){
  if(!Array.isArray(jobs)||jobs.length>25)throw Error('Niepoprawny import Anycubic');
  return blokada_(()=>{const sheet=anycubicSheet_(true),last=sheet.getLastRow(),seen=new Set(last>1?sheet.getRange(2,1,last-1,1).getValues().flat().map(String):[]),fresh=[];for(const j of jobs){const row=anycubicRow_(j);if(!row)throw Error('Niepoprawne zadanie Anycubic');if(!seen.has(row[0])){fresh.push(row);seen.add(row[0]);}}if(fresh.length){const end=last+fresh.length;if(end>sheet.getMaxRows())sheet.insertRowsAfter(sheet.getMaxRows(),end-sheet.getMaxRows());sheet.getRange(last+1,1,fresh.length,29).setValues(fresh);SpreadsheetApp.flush();}return {ok:true,inserted:fresh.length};});
}
function anycubicKnown_(jobs){if(!Array.isArray(jobs)||jobs.length>25)throw Error('Niepoprawna lista zadań');const sheet=anycubicSheet_(false),seen=new Set(sheet?studioRows_(sheet,1).map(r=>String(r[0])):[]);return {ok:true,known:jobs.map(j=>{const key=anycubicKey_(j);if(!key)throw Error('Niepoprawny identyfikator zadania Anycubic');return seen.has(key);})};}
function anycubicJobs_(){const sheet=anycubicSheet_(false);if(!sheet)return [];const reversed=new Set(studioRows_(ss_().getSheetByName('Zużycie'),12).map(r=>String(r[11]||'')));return studioRows_(sheet,29).reverse().filter(r=>r[0]).map(r=>({key:String(r[0]),source:'anycubic',file:String(r[2]),status:String(r[3]),timestamp:r[5] instanceof Date?r[5].toISOString():String(r[5]),date:r[5] instanceof Date?Utilities.formatDate(r[5],'Europe/Warsaw','dd.MM.yyyy HH:mm'):String(r[5]),duration:r[6],mm:r[8],plannedMm:r[9],plannedGrams:r[10],grams:r[11],profile:r[12],type:r[13],slicer:r[14]+' '+r[15],nozzle:r[16],layer:r[17],layers:r[18],temp:r[19],bed:r[20],chamber:r[21],state:[...reversed].some(op=>op.startsWith('PRINT:'+r[0]+':'))?'Cofnięto':r[22],fil:r[23],used:r[24],note:r[26],details:k1cDecode_(r[27]),allocations:(()=>{try{return JSON.parse(r[28]||'[]')}catch(e){return []}})()}));}
function anycubicAllocations_(allocations){
  if(!Array.isArray(allocations)||allocations.length<1||allocations.length>16)throw Error('Wybierz od 1 do 16 filamentów.');
  const seen=new Set(),out=[];
  for(const a of allocations){const slot=Number(a.slot),id=String(a.id||''),grams=Number(a.grams),expected=Number(a.expected);if(!Number.isInteger(slot)||slot<1||slot>16||seen.has(slot)||!/^F[0-9]{3,8}$/.test(id)||id==='F011'||!Number.isFinite(grams)||grams<0||grams>100000||Math.abs(Math.round(grams*100)-grams*100)>0.00001||!Number.isFinite(expected)||expected<0)throw Error('Niepoprawny podział filamentu.');seen.add(slot);out.push({slot,id,grams,expected});}
  return out.sort((a,b)=>a.slot-b.slot);
}
function anycubicOperation_(key,slot){return 'PRINT:'+key+':'+slot;}
function anycubicSettlementState_(key,allocations){
  const log=ss_().getSheetByName('Zużycie'),rows=studioRows_(log,12),existing=new Map();
  for(const r of rows){const op=String(r[10]||'');if(op.startsWith('PRINT:'+key+':')){if(existing.has(op))throw Error('Podwójna operacja w historii zużycia.');existing.set(op,r);}}
  for(const [op,r] of existing){const a=allocations.find(x=>anycubicOperation_(key,x.slot)===op);if(!a||String(r[1])!==a.id||Number(r[2])!==a.grams||r[11])throw Error('Konflikt wcześniejszego rozliczenia.');}
  const byId=new Map();for(const a of allocations){const x=byId.get(a.id)||{sum:0,expected:a.expected};if(x.expected!==a.expected)throw Error('Niespójny stan filamentu.');x.sum+=a.grams;byId.set(a.id,x);}
  return {log,existing,byId};
}
function anycubicResolve_(key,allocations,skip){return blokada_(()=>{
  if(!/^ANYCUBIC:AC-[a-f0-9]{24}:[0-9]+$/.test(String(key)))throw Error('Niepoprawny identyfikator wydruku.');
  const sheet=anycubicSheet_(false);if(!sheet)throw Error('Brak wydruków Anycubic.');const rows=studioRows_(sheet,29),i=rows.findIndex(r=>String(r[0])===key);if(i<0)throw Error('Nie znaleziono wydruku.');const row=rows[i];
  if(skip===true){if(row[22]!=='Oczekuje')throw Error('Wydruk już zamknięty.');if(studioRows_(ss_().getSheetByName('Zużycie'),11).some(r=>String(r[10]||'').startsWith('PRINT:'+key+':')))throw Error('Rozliczenie zostało już rozpoczęte.');sheet.getRange(i+2,23,1,4).setValues([['Pominięty','','',new Date()]]);SpreadsheetApp.flush();return 'Pominięto bez zmiany zapasu.';}
  const parts=anycubicAllocations_(allocations),state=anycubicSettlementState_(key,parts);
  if(row[22]!=='Oczekuje'&&row[22]!=='Rozliczony')throw Error('Wydruk już zamknięty.');
  if(row[22]==='Rozliczony'&&state.existing.size!==parts.length)throw Error('Niespójne rozliczenie wydruku.');
  if(row[22]==='Oczekuje')for(const [id,x] of state.byId){const d=dane_(id);if(!d.ready)throw Error('Filament '+id+' nie jest gotowy do rozliczenia.');let posted=0;for(const a of parts)if(a.id===id&&state.existing.has(anycubicOperation_(key,a.slot)))posted+=a.grams;if(Math.abs(d.stock+posted-x.expected)>0.001||x.sum>x.expected)throw Error('Stan '+id+' zmienił się. Odśwież listę.');}
  for(const a of parts){const op=anycubicOperation_(key,a.slot);if(state.existing.has(op))continue;const d=dane_(a.id);state.log.appendRow([new Date(),a.id,a.grams,'Import Anycubic '+key+' / filament '+a.slot,'Zużycie',0,0,0,d.price,typeof d.price==='number'?Math.round(a.grams*d.price/10)/100:'--',op,'']);SpreadsheetApp.flush();}
  const total=Math.round(parts.reduce((sum,a)=>sum+a.grams,0)*100)/100,ids=[...new Set(parts.map(a=>a.id))].join('+'),now=new Date();
  sheet.getRange(i+2,23,1,4).setValues([['Rozliczony',ids,total,now]]);sheet.getRange(i+2,29).setValue(JSON.stringify(parts));SpreadsheetApp.flush();
  return 'Rozliczono '+parts.length+' filamentów: '+total+' g.';
});}
function anycubicCommandStatus_(p){
  const key=String(p.key||''),answer=(ready,done,message)=>({ok:true,verifyVersion:2,ready,done,message});if(!/^ANYCUBIC:AC-[a-f0-9]{24}:[0-9]+$/.test(key))throw Error('Niepoprawny klucz.');
  const sheet=anycubicSheet_(false),row=sheet?studioRows_(sheet,29).find(r=>String(r[0])===key):null;if(!row)return answer(false,false,'Nie znaleziono wydruku.');
  if(p.skip===true){const ops=studioRows_(ss_().getSheetByName('Zużycie'),11).filter(r=>String(r[10]||'').startsWith('PRINT:'+key+':'));return answer(row[22]==='Oczekuje'&&ops.length===0,row[22]==='Pominięty'&&ops.length===0,'Kontrola pominięcia');}
  const parts=anycubicAllocations_(p.allocations),state=anycubicSettlementState_(key,parts),done=row[22]==='Rozliczony'&&state.existing.size===parts.length&&JSON.stringify(JSON.parse(row[28]||'[]'))===JSON.stringify(parts);
  let ready=false;if(row[22]==='Oczekuje'){try{for(const [id,x] of state.byId){const d=dane_(id);if(!d.ready)throw Error('Niegotowy filament.');let posted=0;for(const a of parts)if(a.id===id&&state.existing.has(anycubicOperation_(key,a.slot)))posted+=a.grams;if(Math.abs(d.stock+posted-x.expected)>0.001||x.sum>x.expected)throw Error('Stan zmieniony.');}ready=true;}catch(e){return answer(false,false,String(e.message||e));}}
  return answer(ready,done,done?'Potwierdzono podział i wszystkie odjęcia.':'Oczekuje na zapis pozostałych filamentów.');
}

// Creality jobs use the same verified multi-filament ledger as Anycubic.
// Existing single-filament K1C operations remain readable without migration.
function crealityExtra_(sheet){
  k1cExtra_(sheet);
  if(sheet.getMaxColumns()<29)sheet.insertColumnsAfter(sheet.getMaxColumns(),29-sheet.getMaxColumns());
  const cell=sheet.getRange(1,29),label=cell.getValue();
  if(!label)cell.setValue('Podział filamentów (JSON)');
  else if(label!=='Podział filamentów (JSON)')throw Error('Kolumna AC jest zajęta – nie nadpisano danych.');
  return sheet;
}
function crealityResolveMulti_(key,allocations,skip){return blokada_(()=>{
  if(!/^K1C:[a-zA-Z0-9_-]{1,80}:[0-9]+(?:\.[0-9]+)?$/.test(String(key))||k1cIsTest_(key))throw Error('Niepoprawny wydruk Creality.');
  const sheet=crealityExtra_(k1cSheet_()),rows=studioRows_(sheet,29),i=rows.findIndex(r=>String(r[0])===key);
  if(i<0)throw Error('Nie znaleziono wydruku.');
  const row=rows[i],log=ss_().getSheetByName('Zużycie'),history=studioRows_(log,12);
  if(history.some(r=>r[10]==='PRINT:'+key))throw Error('Ten wydruk ma już rozliczenie jednego filamentu.');
  if(skip===true){
    if(row[22]!=='Oczekuje'||history.some(r=>String(r[10]||'').startsWith('PRINT:'+key+':')))throw Error('Wydruk już zamknięty lub rozpoczęto rozliczenie.');
    sheet.getRange(i+2,23,1,4).setValues([['Pominięty','','',new Date()]]);SpreadsheetApp.flush();return 'Pominięto bez zmiany zapasu.';
  }
  const parts=anycubicAllocations_(allocations),state=anycubicSettlementState_(key,parts);
  if(row[22]!=='Oczekuje'&&row[22]!=='Rozliczony')throw Error('Wydruk już zamknięty.');
  if(row[22]==='Rozliczony'&&state.existing.size!==parts.length)throw Error('Niespójne rozliczenie.');
  if(row[22]==='Oczekuje')for(const [id,x] of state.byId){
    const d=dane_(id);if(!d.ready)throw Error('Filament '+id+' nie jest gotowy.');
    let posted=0;for(const a of parts)if(a.id===id&&state.existing.has(anycubicOperation_(key,a.slot)))posted+=a.grams;
    if(Math.abs(d.stock+posted-x.expected)>0.001||x.sum>x.expected)throw Error('Stan '+id+' zmienił się. Odśwież listę.');
  }
  for(const a of parts){
    const op=anycubicOperation_(key,a.slot);if(state.existing.has(op))continue;
    const d=dane_(a.id);log.appendRow([new Date(),a.id,a.grams,'Import Creality '+key+' / filament '+a.slot,'Zużycie',0,0,0,d.price,typeof d.price==='number'?Math.round(a.grams*d.price/10)/100:'--',op,'']);SpreadsheetApp.flush();
  }
  const total=Math.round(parts.reduce((sum,a)=>sum+a.grams,0)*100)/100,ids=[...new Set(parts.map(a=>a.id))].join('+');
  sheet.getRange(i+2,23,1,4).setValues([['Rozliczony',ids,total,new Date()]]);sheet.getRange(i+2,29).setValue(JSON.stringify(parts));SpreadsheetApp.flush();
  return 'Rozliczono '+parts.length+' filamentów: '+total+' g.';
});}
function crealityMultiCommandStatus_(p){
  const key=String(p.key||''),answer=(ready,done,message)=>({ok:true,verifyVersion:2,ready,done,message});
  if(!/^K1C:[a-zA-Z0-9_-]{1,80}:[0-9]+(?:\.[0-9]+)?$/.test(key)||k1cIsTest_(key))throw Error('Niepoprawny klucz.');
  const sheet=crealityExtra_(k1cSheet_()),row=studioRows_(sheet,29).find(r=>String(r[0])===key);
  if(!row)return answer(false,false,'Nie znaleziono wydruku.');
  const log=studioRows_(ss_().getSheetByName('Zużycie'),12);
  if(log.some(r=>r[10]==='PRINT:'+key))return answer(false,false,'Konflikt z rozliczeniem jednego filamentu.');
  if(p.skip===true){const ops=log.filter(r=>String(r[10]||'').startsWith('PRINT:'+key+':'));return answer(row[22]==='Oczekuje'&&ops.length===0,row[22]==='Pominięty'&&ops.length===0,'Kontrola pominięcia');}
  const parts=anycubicAllocations_(p.allocations),state=anycubicSettlementState_(key,parts);
  const done=row[22]==='Rozliczony'&&state.existing.size===parts.length&&JSON.stringify(JSON.parse(row[28]||'[]'))===JSON.stringify(parts);
  let ready=false;if(row[22]==='Oczekuje'){try{
    for(const [id,x] of state.byId){const d=dane_(id);if(!d.ready)throw Error('Niegotowy filament.');let posted=0;for(const a of parts)if(a.id===id&&state.existing.has(anycubicOperation_(key,a.slot)))posted+=a.grams;if(Math.abs(d.stock+posted-x.expected)>0.001||x.sum>x.expected)throw Error('Stan zmieniony.');}ready=true;
  }catch(e){return answer(false,false,String(e.message||e));}}
  return answer(ready,done,done?'Potwierdzono wszystkie odjęcia.':'Oczekuje na zapis pozostałych filamentów.');
}
