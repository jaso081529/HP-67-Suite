const STORE_KEY = 'hp67_business_app_v1';

const modules = [
  { id: 'dashboard', label: 'Start' },
  { id: 'orders', label: 'Aufträge' },
  { id: 'accounting', label: 'Buchhaltung' },
  { id: 'calculator', label: 'Rechner' },
  { id: 'products', label: 'Produkte' },
  { id: 'data', label: 'Daten' }
];

const brand = {
  shop: 'HooDPlaka67',
  website: 'hoodplaka67.store',
  tax: 'Kleinunternehmer nach §19 UStG, MwSt. wird nicht ausgewiesen.',
  channels: ['HooDPlaka67', 'Red Devils Division', 'Pfalzflow', 'Shopify', 'TikTok Shop', 'PayPal', 'Barverkauf'],
  audiences: ['Privatkunden', 'FCK-/Fußballfans', 'Red Devils Division Umfeld', 'Kaiserslautern / Pfalz', 'Rapper / Musiker / kleine Marken', 'Gewerbliche Kleinabnehmer']
};

const incomeCategories = ['Aufkleber Verkauf','Textil Verkauf','Hoodie Verkauf','Windbreaker Verkauf','Schluesselanhaenger','Bundle Verkauf','Sonderauftrag','Versand Einnahme','Sonstige Einnahme'];
const expenseCategories = ['Material / Rohlinge','Aufkleberfolie','Textil Rohlinge','Siser / DTV / Flex','Versandmaterial','Drucker / Tinte','Plattformgebuehren','Werkzeug / Geraete','Werbung','Sonstige Ausgabe'];
const accountingQuickTemplates = [
  {name:'T-Shirt', info:'17,00 EUR Einnahme', type:'Einnahme', amount:17, category:'Textil Verkauf', description:'T-Shirt Verkauf'},
  {name:'Hoodie', info:'49,99 EUR Einnahme', type:'Einnahme', amount:49.99, category:'Hoodie Verkauf', description:'Hoodie Verkauf'},
  {name:'Windbreaker', info:'49,99 EUR Einnahme', type:'Einnahme', amount:49.99, category:'Windbreaker Verkauf', description:'Windbreaker Verkauf'},
  {name:'Sticker', info:'10,00 EUR Einnahme', type:'Einnahme', amount:10, category:'Aufkleber Verkauf', description:'Aufkleber Verkauf'},
  {name:'Material', info:'25,00 EUR Ausgabe', type:'Ausgabe', amount:25, category:'Material / Rohlinge', description:'Material Einkauf'},
  {name:'Versand', info:'15,00 EUR Ausgabe', type:'Ausgabe', amount:15, category:'Versandmaterial', description:'Versandmaterial Einkauf'},
  {name:'Folie/Tinte', info:'30,00 EUR Ausgabe', type:'Ausgabe', amount:30, category:'Drucker / Tinte', description:'Drucker / Folien Einkauf'}
];
let accountingTab = 'overview';
let accountingEditId = null;

const stickerPrices = {
  'A4': {
    Glossy: [[1,1.90],[2,3.70],[5,9.30],[10,18.50],[20,29.60]],
    Transparent: [[1,2.00],[2,4.00],[5,10.00],[10,20.00],[20,32.00]],
    Holographic: [[1,3.70],[2,7.40],[5,18.40],[10,32.70],[20,50.80]],
    'Weiß Matt': [[1,2.00],[2,4.00],[5,9.90],[10,19.80],[20,31.80]]
  },
  'A5': {
    Glossy: [[2,2.10],[4,4.20],[10,10.50],[20,16.80],[40,30.40]],
    Transparent: [[2,2.40],[4,4.80],[10,12.00],[20,19.20],[40,35.60]],
    Holographic: [[2,4.20],[4,8.40],[10,19.80],[20,30.40],[40,54.40]],
    'Weiß Matt': [[2,2.30],[4,4.50],[10,11.20],[20,18.00],[40,32.70]]
  },
  'A7': {
    Glossy: [[8,1.70],[16,2.70],[40,6.30],[80,9.80]],
    Transparent: [[8,2.90],[16,4.70],[40,10.70],[80,15.80]],
    Holographic: [[8,3.30],[16,5.20],[40,12.40],[80,19.40]],
    'Weiß Matt': [[8,1.80],[16,2.90],[40,6.70],[80,10.50]]
  },
  '9,5 x 9,5 cm': {
    Glossy: [[6,1.60],[12,2.50],[30,5.80],[60,9.10]],
    Transparent: [[6,2.50],[12,4.00],[30,9.20],[60,13.60]],
    Holographic: [[6,3.10],[12,5.00],[30,11.40],[60,18.00]],
    'Weiß Matt': [[6,1.70],[12,2.70],[30,6.20],[60,9.80]]
  },
  '6,5 x 6,5 cm': {
    Glossy: [[12,1.70],[24,3.40],[60,5.40],[120,10.80]],
    Transparent: [[12,2.30],[24,4.60],[60,7.30],[120,14.60]],
    Holographic: [[12,3.40],[24,6.70],[60,10.70],[120,21.40]],
    'Weiß Matt': [[12,1.80],[24,3.60],[60,5.80],[120,11.60]]
  },
  '20 x 5 cm': {
    Glossy: [[5,1.60],[10,3.20],[25,6.40],[50,11.80]],
    Transparent: [[5,2.40],[10,4.70],[25,9.40],[50,17.40]],
    Holographic: [[5,3.20],[10,6.30],[25,12.70],[50,23.40]],
    'Weiß Matt': [[5,1.70],[10,3.40],[25,6.80],[50,12.60]]
  },
  '7 x 5 cm': {
    Glossy: [[15,1.70],[30,2.80],[75,5.70],[150,13.40]],
    Transparent: [[15,3.80],[30,6.90],[75,12.80],[150,27.60]],
    Holographic: [[15,3.20],[30,5.50],[75,11.40],[150,24.70]],
    'Weiß Matt': [[15,1.80],[30,3.00],[75,6.10],[150,14.20]]
  },
  '10 x 3 cm': {
    Glossy: [[18,1.80],[36,3.10],[90,6.40],[180,14.70]],
    Transparent: [[18,4.40],[36,8.00],[90,14.90],[180,31.70]],
    Holographic: [[18,3.60],[36,6.00],[90,12.60],[180,27.10]],
    'Weiß Matt': [[18,1.90],[36,3.30],[90,6.80],[180,15.50]]
  },
  'A3': {
    Glossy: [[10,34.00],[25,65.00],[50,100.00],[100,140.00]],
    Transparent: [[10,39.00],[25,77.50],[50,120.00],[100,170.00]],
    Holographic: [[10,42.00],[25,85.00],[50,135.00],[100,190.00]],
    'Weiß Matt': [[10,35.00],[25,70.00],[50,105.00],[100,150.00]]
  }
};

const baseProducts = [
  ['TXT-TS-001','T-Shirt einseitig bedruckt','T-Shirt','B&C','1 Motiv auf einer Seite',17.00],
  ['TXT-TS-002','T-Shirt beidseitig bedruckt','T-Shirt','B&C','2 Motive vorne und hinten',24.90],
  ['TXT-TS-ADD','T-Shirt weiteres Motiv','T-Shirt','B&C','Aufpreis pro weiteres Motiv',4.00],
  ['TXT-HOD-001','Pullover / Hoodie beidseitig bedruckt','Hoodie','Russell Athletics','beidseitig bedruckt',49.99],
  ['TXT-ZIP-001','Zip Hoodie beidseitig bedruckt','Zip Hoodie','B&C','beidseitig bedruckt',49.99],
  ['TXT-WIN-001','Windbreaker beidseitig bedruckt','Windbreaker','Eigenmarke','beidseitig bedruckt',49.99],
  ['SCH-NEW-001','Neuer Schlauchschal ohne Druck','Schlauchschal','Beechfield','1 Stück, Schwarz/Weiß/Rot',6.99],
  ['SCH-NEW-002','Neue Schlauchschals Doppelpack','Schlauchschal','Beechfield','2 Stück ohne Druck',11.99],
  ['SCH-DIK-001','Dicker Schlauchschal ohne Druck','Schlauchschal','nicht angegeben','ohne Druck',12.99],
  ['SCH-DIK-002','Dicker Schlauchschal mit Druck','Schlauchschal','nicht angegeben','mit Druck',14.99],
  ['SCH-DIK-003','Dicker Schlauchschal mit großem Druck','Schlauchschal','nicht angegeben','mit großem Druck',16.99],
  ['HUT-KLE-001','Kleiner Anglerhut ohne Druck','Anglerhut','nicht angegeben','klein',7.99],
  ['HUT-KLE-002','Kleiner Anglerhut mit 1 Motiv','Anglerhut','nicht angegeben','klein, 1 Motiv',10.00],
  ['HUT-KLE-003','Kleiner Anglerhut großer Druck','Anglerhut','nicht angegeben','klein, 2 Motive',14.99],
  ['HUT-GRO-001','Großer Anglerhut ohne Druck','Anglerhut','nicht angegeben','groß',9.49],
  ['HUT-GRO-002','Großer Anglerhut mit 1 Motiv','Anglerhut','nicht angegeben','groß, 1 Motiv',11.50],
  ['HUT-GRO-003','Großer Anglerhut großer Druck','Anglerhut','nicht angegeben','groß, 2 Motive',16.49]
];

let state = loadState();
let activeModule = localStorage.getItem('hp67_active_module') || 'dashboard';

function defaultState() {
  return {
    orders: [],
    bookings: [],
    products: productTemplates(),
    createdAt: new Date().toISOString()
  };
}

function productTemplates() {
  const products = baseProducts.map((p) => ({
    id: uid(),
    sku: p[0],
    name: p[1],
    category: p[2],
    supplier: p[3],
    detail: p[4],
    vk: p[5],
    ek: 0,
    fees: 0,
    stock: 0,
    channel: p[2] === 'Schlauchschal' ? 'Red Devils Division' : 'HooDPlaka67',
    notes: 'Templatepreis. Einkaufspreis, Bestand und Gebühren noch ergänzen.'
  }));

  Object.entries(stickerPrices).forEach(([format, mats]) => {
    Object.entries(mats).forEach(([material, rows]) => {
      rows.forEach(([qty, price]) => {
        products.push({
          id: uid(),
          sku: `STK-${format.replaceAll(' ', '').replaceAll(',', '').replaceAll('x', 'X')}-${material.slice(0,3).toUpperCase()}-${qty}`,
          name: `${format} Sticker ${material} ${qty} Stück`,
          category: 'Sticker',
          supplier: 'Vinyl, 110 µm',
          detail: `${format} · ${material}`,
          vk: price,
          ek: 0,
          fees: 0,
          stock: 0,
          channel: 'HooDPlaka67',
          notes: `Templatepreis: ${qty} Stück = ${money(price)}.`
        });
      });
    });
  });
  return products;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : productTemplates(),
      createdAt: parsed.createdAt || new Date().toISOString()
    };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function money(value) {
  return Number(value || 0).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

function showToast(text) {
  const el = document.getElementById('toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => el.classList.remove('show'), 1800);
}

function setActive(moduleId) {
  activeModule = moduleId;
  localStorage.setItem('hp67_active_module', moduleId);
  document.querySelectorAll('.view').forEach((view) => view.classList.remove('active'));
  document.getElementById(`${moduleId}View`).classList.add('active');
  renderNav();
  renderCurrent();
}

function renderNav() {
  document.getElementById('moduleNav').innerHTML = modules.map((m) => `
    <button class="nav-button ${m.id === activeModule ? 'active' : ''}" type="button" data-module="${m.id}">${m.label}</button>
  `).join('');
}

function renderCurrent() {
  const renderers = {
    dashboard: renderDashboard,
    orders: renderOrders,
    accounting: renderAccounting,
    calculator: renderCalculator,
    products: renderProducts,
    data: renderData
  };
  renderers[activeModule]();
}

function statCards(items) {
  return `<div class="stats">${items.map((item) => `
    <article class="stat"><span>${escapeHtml(item.label)}</span><strong>${escapeHtml(item.value)}</strong></article>
  `).join('')}</div>`;
}

function renderDashboard() {
  const paidIncome = state.bookings.filter((b) => b.type === 'Einnahme' && b.status === 'Bezahlt').reduce((s,b) => s + Number(b.amount || 0), 0);
  const paidExpense = state.bookings.filter((b) => b.type === 'Ausgabe' && b.status === 'Bezahlt').reduce((s,b) => s + Number(b.amount || 0), 0);
  const openOrders = state.orders.filter((o) => o.status !== 'Erledigt').length;
  const missingEk = state.products.filter((p) => Number(p.ek || 0) === 0).length;
  document.getElementById('dashboardView').innerHTML = `
    <section class="hero">
      <div>
        <h2>HP67 Business Zentrale</h2>
        <p>${brand.website} · ${brand.tax}</p>
      </div>
      <div class="hero-actions">
        <button class="button primary" data-module-shortcut="orders">Auftrag erfassen</button>
        <button class="button" data-module-shortcut="calculator">Preis berechnen</button>
        <button class="button" data-module-shortcut="data">Backup</button>
      </div>
    </section>
    ${statCards([
      {label:'Offene Aufträge', value:String(openOrders)},
      {label:'Gewinn bezahlt', value:money(paidIncome - paidExpense)},
      {label:'Produkte / Preise', value:String(state.products.length)},
      {label:'EK fehlt', value:String(missingEk)}
    ])}
    <div class="grid two">
      <section class="card">
        <h3>Module</h3>
        <p>Alle Bereiche sind direkt in dieser App gebaut und speichern lokal im Browser.</p>
        <div class="toolbar" style="margin-top:12px">
          ${modules.filter(m => m.id !== 'dashboard').map(m => `<button class="button small" data-module-shortcut="${m.id}">${m.label}</button>`).join('')}
        </div>
      </section>
      <section class="card">
        <h3>Fehlende Daten für echte Gewinnrechnung</h3>
        <p>EK Rohlinge, Folie, DTF-Material, Verpackung, Versand, Gebühren, Lagerbestand je Größe/Farbe.</p>
      </section>
    </div>
  `;
}

function renderOrders() {
  const q = document.getElementById('orderSearch')?.value?.toLowerCase() || '';
  const status = document.getElementById('orderStatus')?.value || '';
  const filtered = state.orders.filter((o) => {
    const text = [o.customer, o.product, o.channel, o.notes, o.status].join(' ').toLowerCase();
    return (!q || text.includes(q)) && (!status || o.status === status);
  });
  document.getElementById('ordersView').innerHTML = `
    <section class="hero">
      <div><h2>Aufträge</h2><p>Kunden, Produkte, Zahlung, Status und Deadline verwalten.</p></div>
      <div class="hero-actions">
        <button class="button primary" data-action="new-order">Neuer Auftrag</button>
        <button class="button" data-action="export-orders">CSV</button>
        <button class="button" onclick="window.print()">Drucken</button>
      </div>
    </section>
    ${statCards([
      {label:'Gesamt', value:String(state.orders.length)},
      {label:'Offen', value:String(state.orders.filter(o => o.status === 'Offen').length)},
      {label:'Produktion', value:String(state.orders.filter(o => o.status === 'Produktion').length)},
      {label:'Erledigt', value:String(state.orders.filter(o => o.status === 'Erledigt').length)}
    ])}
    <div class="filters">
      <input id="orderSearch" placeholder="Suche Kunde, Produkt, Notiz ..." value="${escapeHtml(q)}">
      <select id="orderStatus">
        <option value="">Alle Status</option>
        ${['Offen','Angezahlt','Bezahlt','Produktion','Versand','Erledigt'].map(s => `<option ${status===s?'selected':''}>${s}</option>`).join('')}
      </select>
      <button class="button" data-action="add-demo-orders">Demo</button>
      <button class="button danger" data-action="clear-orders">Leeren</button>
    </div>
    <section class="card">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Kunde</th><th>Produkt</th><th>Betrag</th><th>Status</th><th>Deadline</th><th>Kanal</th><th></th></tr></thead>
          <tbody>${filtered.length ? filtered.map(orderRow).join('') : `<tr><td colspan="7" class="empty">Keine Aufträge gefunden.</td></tr>`}</tbody>
        </table>
      </div>
    </section>
  `;
  document.getElementById('orderSearch').addEventListener('input', renderOrders);
  document.getElementById('orderStatus').addEventListener('input', renderOrders);
}

function orderRow(o) {
  return `<tr>
    <td><strong>${escapeHtml(o.customer)}</strong><div class="muted">${escapeHtml(o.payment || '')}</div></td>
    <td>${escapeHtml(o.product)}<div class="muted">${escapeHtml(o.notes || '')}</div></td>
    <td>${money(o.price)}</td>
    <td><span class="pill">${escapeHtml(o.status)}</span></td>
    <td>${escapeHtml(o.deadline || '')}</td>
    <td>${escapeHtml(o.channel || '')}</td>
    <td class="row-actions"><button class="button small" data-action="edit-order" data-id="${o.id}">Bearbeiten</button></td>
  </tr>`;
}

function renderAccounting() {
  const filtered = getAccountingFiltered();
  const allStats = accountingStats(state.bookings);
  const filteredStats = accountingStats(filtered);
  document.getElementById('accountingView').innerHTML = `
    <section class="hero">
      <div><h2>Buchhaltung V3</h2><p>Direkt integriert: Einnahmen, Ausgaben, offene Posten, Druckbericht, CSV und JSON-Backup.</p></div>
      <div class="hero-actions">
        <button class="button primary" data-action="set-accounting-tab" data-value="entry">Neue Buchung</button>
        <button class="button" data-action="print-accounting">Druckbericht</button>
        <button class="button" data-action="export-bookings">CSV</button>
        <button class="button" data-action="backup-accounting">Backup JSON</button>
        <button class="button" data-action="import-accounting">Import</button>
      </div>
    </section>
    ${statCards([
      {label:'Einnahmen bezahlt', value:money(allStats.income)},
      {label:'Ausgaben bezahlt', value:money(allStats.expense)},
      {label:'Gewinn bezahlt', value:money(allStats.profit)},
      {label:'Offen gesamt', value:money(allStats.open)}
    ])}
    <nav class="subtabs">
      ${[
        ['overview','Uebersicht'],
        ['entry','Neue Buchung'],
        ['bookings','Buchungen'],
        ['reports','Berichte']
      ].map(([id,label]) => `<button class="button small ${accountingTab === id ? 'primary' : ''}" data-action="set-accounting-tab" data-value="${id}" type="button">${label}</button>`).join('')}
    </nav>
    ${accountingTab === 'entry' ? renderAccountingEntry() : ''}
    ${accountingTab === 'bookings' || accountingTab === 'overview' ? renderAccountingList(filtered) : ''}
    ${accountingTab === 'reports' || accountingTab === 'overview' ? renderAccountingReports(filtered, filteredStats) : ''}
    <input class="hidden-file" id="accountingImportFile" type="file" accept=".json,application/json">
  `;
  bindAccountingControls();
}

function getAccountingFiltered() {
  const q = document.getElementById('bookingSearch')?.value?.toLowerCase().trim() || '';
  const month = document.getElementById('bookingMonth')?.value || new Date().toISOString().slice(0, 7);
  const type = document.getElementById('bookingTypeFilter')?.value || 'all';
  const status = document.getElementById('bookingStatusFilter')?.value || 'all';
  const category = document.getElementById('bookingCategoryFilter')?.value || 'all';
  return state.bookings.filter((b) => {
    const text = [b.description, b.contact, b.receipt, b.category, b.payment, b.status, b.note].join(' ').toLowerCase();
    return (!q || text.includes(q))
      && (!month || String(b.date || '').startsWith(month))
      && (type === 'all' || b.type === type)
      && (status === 'all' || b.status === status)
      && (category === 'all' || b.category === category);
  });
}

function accountingStats(list) {
  const income = list.filter((b) => b.type === 'Einnahme' && b.status === 'Bezahlt').reduce((sum, b) => sum + Number(b.amount || 0), 0);
  const expense = list.filter((b) => b.type === 'Ausgabe' && b.status === 'Bezahlt').reduce((sum, b) => sum + Number(b.amount || 0), 0);
  const open = list.filter((b) => b.status === 'Offen').reduce((sum, b) => sum + Number(b.amount || 0), 0);
  return { income, expense, profit: income - expense, open, count: list.length };
}

function renderAccountingEntry() {
  const booking = accountingEditId ? state.bookings.find((b) => b.id === accountingEditId) || {} : {};
  const type = booking.type || 'Einnahme';
  const categories = type === 'Ausgabe' ? expenseCategories : incomeCategories;
  return `
    <section class="card accounting-entry-card">
      <div class="section-head">
        <div>
          <h3>${accountingEditId ? 'Buchung bearbeiten' : 'Neue Buchung'}</h3>
          <p>Alles wird lokal im Browser gespeichert. Exportiere regelmaessig ein JSON-Backup.</p>
        </div>
        ${accountingEditId ? '<button class="button ghost" data-action="cancel-accounting-edit" type="button">Bearbeiten abbrechen</button>' : ''}
      </div>
      <div class="accounting-type-row">
        <button class="button small ${type === 'Einnahme' ? 'primary' : ''}" data-action="set-accounting-form-type" data-value="Einnahme" type="button">Einnahme</button>
        <button class="button small ${type === 'Ausgabe' ? 'primary' : ''}" data-action="set-accounting-form-type" data-value="Ausgabe" type="button">Ausgabe</button>
      </div>
      <div class="form-grid" id="accountingForm">
        <input type="hidden" id="bookingId" value="${escapeHtml(booking.id || '')}">
        <input type="hidden" id="bookingType" value="${escapeHtml(type)}">
        <div><label>Datum</label><input id="bookingDate" type="date" value="${escapeHtml(booking.date || today())}"></div>
        <div><label>Betrag</label><input id="bookingAmount" type="number" min="0" step="0.01" value="${escapeHtml(booking.amount || '')}" placeholder="0.00"></div>
        <div><label>Kategorie</label><select id="bookingCategory">${categories.map((c) => `<option ${booking.category === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}</select></div>
        <div><label>Status</label><select id="bookingStatus"><option ${booking.status !== 'Offen' ? 'selected' : ''}>Bezahlt</option><option ${booking.status === 'Offen' ? 'selected' : ''}>Offen</option></select></div>
        <div class="full"><label>Beschreibung</label><input id="bookingDescription" value="${escapeHtml(booking.description || '')}" placeholder="z.B. Hoodie Verkauf / Material Einkauf"></div>
        <div><label>Kunde / Lieferant</label><input id="bookingContact" value="${escapeHtml(booking.contact || '')}"></div>
        <div><label>Beleg / Rechnung</label><input id="bookingReceipt" value="${escapeHtml(booking.receipt || '')}"></div>
        <div><label>Zahlungsart</label><select id="bookingPayment">${['PayPal','Bar','Ueberweisung','Shopify','TikTok Shop','Karte','Sonstiges'].map((p) => `<option ${booking.payment === p ? 'selected' : ''}>${p}</option>`).join('')}</select></div>
        <div><label>Steuer-Hinweis</label><select id="bookingTax">${['Kleinunternehmer §19 UStG','Brutto erfasst','Netto erfasst','Privat / nicht betrieblich'].map((p) => `<option ${booking.taxNote === p ? 'selected' : ''}>${p}</option>`).join('')}</select></div>
        <div class="full"><label>Notiz</label><textarea id="bookingNote">${escapeHtml(booking.note || '')}</textarea></div>
      </div>
      <div class="toolbar" style="margin-top:12px">
        <button class="button primary" data-action="save-accounting-booking" type="button">${accountingEditId ? 'Aenderung speichern' : 'Eintrag hinzufuegen'}</button>
      </div>
      <h3 style="margin-top:18px">Schnell-Eintraege</h3>
      <div class="quick-grid">
        ${accountingQuickTemplates.map((t, i) => `<button class="quick-card" data-action="apply-accounting-template" data-index="${i}" type="button"><strong>${escapeHtml(t.name)}</strong><span>${escapeHtml(t.info)}</span></button>`).join('')}
      </div>
    </section>
  `;
}

function renderAccountingList(filtered) {
  const q = document.getElementById('bookingSearch')?.value || '';
  const month = document.getElementById('bookingMonth')?.value || new Date().toISOString().slice(0, 7);
  const type = document.getElementById('bookingTypeFilter')?.value || 'all';
  const status = document.getElementById('bookingStatusFilter')?.value || 'all';
  const category = document.getElementById('bookingCategoryFilter')?.value || 'all';
  const allCategories = incomeCategories.concat(expenseCategories).sort((a,b) => a.localeCompare(b, 'de'));
  return `
    <section class="card">
      <div class="section-head">
        <div>
          <h3>Buchungen</h3>
          <p>${filtered.length} von ${state.bookings.length} Eintraegen angezeigt.</p>
        </div>
        <div class="toolbar">
          <button class="button small" data-action="mark-visible-paid" type="button">Gefilterte offene bezahlen</button>
          <button class="button small" data-action="add-demo-bookings" type="button">Demo-Daten</button>
          <button class="button small danger" data-action="clear-bookings" type="button">Leeren</button>
        </div>
      </div>
      <div class="filters accounting-filters">
        <input id="bookingSearch" type="search" placeholder="Suche Beschreibung, Kunde, Beleg, Notiz ..." value="${escapeHtml(q)}">
        <input id="bookingMonth" type="month" value="${escapeHtml(month)}">
        <select id="bookingTypeFilter"><option value="all">Alle Typen</option><option ${type === 'Einnahme' ? 'selected' : ''}>Einnahme</option><option ${type === 'Ausgabe' ? 'selected' : ''}>Ausgabe</option></select>
        <select id="bookingStatusFilter"><option value="all">Alle Status</option><option ${status === 'Bezahlt' ? 'selected' : ''}>Bezahlt</option><option ${status === 'Offen' ? 'selected' : ''}>Offen</option></select>
        <select id="bookingCategoryFilter"><option value="all">Alle Kategorien</option>${allCategories.map((c) => `<option ${category === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}</select>
      </div>
      <div class="booking-list">
        ${filtered.length ? filtered.slice().sort((a,b) => String(b.date).localeCompare(String(a.date))).map(accountingBookingCard).join('') : '<div class="empty">Keine Buchungen im aktuellen Filter.</div>'}
      </div>
    </section>
  `;
}

function renderAccountingReports(filtered, stats) {
  const avgIncome = filtered.filter((b) => b.type === 'Einnahme').length ? stats.income / filtered.filter((b) => b.type === 'Einnahme').length : 0;
  const avgExpense = filtered.filter((b) => b.type === 'Ausgabe').length ? stats.expense / filtered.filter((b) => b.type === 'Ausgabe').length : 0;
  const costRate = stats.income > 0 ? (stats.expense / stats.income) * 100 : 0;
  return `
    <section class="card">
      <div class="section-head">
        <div>
          <h3>Berichte & Druck</h3>
          <p>Auswertung des aktuellen Filters. Druckbericht oeffnet eine druckbare HTML-Ansicht.</p>
        </div>
        <div class="toolbar"><button class="button small primary" data-action="print-accounting" type="button">Druckbericht</button></div>
      </div>
      <div class="report-grid">
        <article class="report-card"><span>Einnahmen bezahlt</span><strong>${money(stats.income)}</strong></article>
        <article class="report-card"><span>Ausgaben bezahlt</span><strong>${money(stats.expense)}</strong></article>
        <article class="report-card"><span>Gewinn bezahlt</span><strong>${money(stats.profit)}</strong></article>
        <article class="report-card"><span>Offen im Filter</span><strong>${money(stats.open)}</strong></article>
        <article class="report-card"><span>Buchungen</span><strong>${stats.count}</strong></article>
        <article class="report-card"><span>Durchschnitt Einnahme</span><strong>${money(avgIncome)}</strong></article>
        <article class="report-card"><span>Durchschnitt Ausgabe</span><strong>${money(avgExpense)}</strong></article>
        <article class="report-card"><span>Kostenquote</span><strong>${Math.round(costRate * 10) / 10} %</strong></article>
      </div>
      <h3 style="margin-top:16px">Kategorie-Auswertung</h3>
      <div class="category-report">${accountingCategoryReport(filtered)}</div>
    </section>
  `;
}

function accountingBookingCard(b) {
  const sign = b.type === 'Einnahme' ? '+' : '-';
  return `
    <article class="booking-card ${b.type === 'Einnahme' ? 'income' : 'expense'}">
      <div>
        <strong>${escapeHtml(b.description)}</strong>
        <div class="booking-meta">
          <span class="pill">${escapeHtml(b.date || '')}</span>
          <span class="pill">${escapeHtml(b.type)}</span>
          <span class="pill">${escapeHtml(b.status)}</span>
          <span class="pill">${escapeHtml(b.category || '')}</span>
          ${b.contact ? `<span class="pill">Kontakt: ${escapeHtml(b.contact)}</span>` : ''}
          ${b.receipt ? `<span class="pill">Beleg: ${escapeHtml(b.receipt)}</span>` : ''}
        </div>
        ${b.note ? `<p class="muted">${escapeHtml(b.note)}</p>` : ''}
      </div>
      <div class="booking-side">
        <strong class="${b.type === 'Einnahme' ? 'ok-text' : 'bad-text'}">${sign} ${money(b.amount)}</strong>
        <div class="row-actions">
          <button class="button small" data-action="toggle-booking-paid" data-id="${b.id}" type="button">${b.status === 'Bezahlt' ? 'Offen' : 'Bezahlt'}</button>
          <button class="button small" data-action="edit-booking" data-id="${b.id}" type="button">Bearbeiten</button>
          <button class="button small" data-action="duplicate-booking" data-id="${b.id}" type="button">Duplizieren</button>
          <button class="button small danger" data-action="delete-booking" data-id="${b.id}" type="button">Loeschen</button>
        </div>
      </div>
    </article>
  `;
}

function accountingCategoryReport(list) {
  const map = new Map();
  list.forEach((b) => {
    const key = `${b.type}|${b.category}`;
    const item = map.get(key) || { type: b.type, category: b.category, count: 0, amount: 0 };
    item.count += 1;
    item.amount += Number(b.amount || 0);
    map.set(key, item);
  });
  const rows = [...map.values()].sort((a,b) => b.amount - a.amount);
  return rows.length ? rows.map((r) => `<div class="category-row"><span>${escapeHtml(r.category)} · ${escapeHtml(r.type)} · ${r.count}x</span><strong>${money(r.amount)}</strong></div>`).join('') : '<div class="empty">Keine Kategorie-Daten im aktuellen Filter.</div>';
}

function bindAccountingControls() {
  ['bookingSearch','bookingMonth','bookingTypeFilter','bookingStatusFilter','bookingCategoryFilter'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', renderAccounting);
  });
  const importInput = document.getElementById('accountingImportFile');
  if (importInput) {
    importInput.addEventListener('change', () => {
      importAccountingJson(importInput.files[0]);
      importInput.value = '';
    });
  }
}

function setAccountingFormType(type) {
  const normalized = type === 'Ausgabe' ? 'Ausgabe' : 'Einnahme';
  const hidden = document.getElementById('bookingType');
  const select = document.getElementById('bookingCategory');
  if (!hidden || !select) return;
  hidden.value = normalized;
  const categories = normalized === 'Ausgabe' ? expenseCategories : incomeCategories;
  select.innerHTML = categories.map((category) => `<option>${escapeHtml(category)}</option>`).join('');
  document.querySelectorAll('.accounting-type-row [data-action="set-accounting-form-type"]').forEach((button) => {
    button.classList.toggle('primary', button.dataset.value === normalized);
  });
}

function collectAccountingForm() {
  const amount = Number(document.getElementById('bookingAmount')?.value || 0);
  const description = document.getElementById('bookingDescription')?.value.trim() || '';
  if (!amount || amount < 0) {
    alert('Bitte einen gueltigen Betrag eintragen.');
    return null;
  }
  if (!description) {
    alert('Bitte eine Beschreibung eintragen.');
    return null;
  }
  return {
    id: document.getElementById('bookingId')?.value || uid(),
    type: document.getElementById('bookingType')?.value || 'Einnahme',
    date: document.getElementById('bookingDate')?.value || today(),
    amount,
    category: document.getElementById('bookingCategory')?.value || 'Sonstige Einnahme',
    status: document.getElementById('bookingStatus')?.value || 'Bezahlt',
    description,
    contact: document.getElementById('bookingContact')?.value.trim() || '',
    receipt: document.getElementById('bookingReceipt')?.value.trim() || '',
    payment: document.getElementById('bookingPayment')?.value || 'PayPal',
    taxNote: document.getElementById('bookingTax')?.value || brand.tax,
    note: document.getElementById('bookingNote')?.value.trim() || ''
  };
}

function saveAccountingBooking() {
  const booking = collectAccountingForm();
  if (!booking) return;
  const index = state.bookings.findIndex((item) => item.id === booking.id);
  if (index >= 0) state.bookings[index] = booking;
  else state.bookings.unshift(booking);
  accountingEditId = null;
  accountingTab = 'bookings';
  saveState();
  renderAccounting();
  showToast('Buchung gespeichert');
}

function applyAccountingTemplate(index) {
  const template = accountingQuickTemplates[Number(index)];
  if (!template) return;
  setAccountingFormType(template.type);
  const fields = {
    bookingAmount: template.amount,
    bookingDescription: template.description,
    bookingCategory: template.category,
    bookingDate: today(),
    bookingStatus: 'Bezahlt',
    bookingPayment: 'PayPal',
    bookingTax: brand.tax
  };
  Object.entries(fields).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el) el.value = value;
  });
}

function normalizeAccountingBooking(raw) {
  const type = raw.type === 'Ausgabe' || raw.art === 'Ausgabe' ? 'Ausgabe' : 'Einnahme';
  const fallbackCategory = type === 'Ausgabe' ? 'Sonstige Ausgabe' : 'Sonstige Einnahme';
  return {
    id: raw.id || uid(),
    type,
    date: raw.date || raw.datum || today(),
    amount: Number(raw.amount ?? raw.betrag ?? raw.price ?? 0),
    category: raw.category || raw.kategorie || fallbackCategory,
    status: raw.status || 'Bezahlt',
    description: raw.description || raw.beschreibung || raw.produkt || 'Importierte Buchung',
    contact: raw.contact || raw.kontakt || raw.kunde || raw.lieferant || '',
    receipt: raw.receipt || raw.beleg || raw.rechnung || '',
    payment: raw.payment || raw.zahlungsart || 'PayPal',
    taxNote: raw.taxNote || raw.steuerHinweis || brand.tax,
    note: raw.note || raw.notiz || ''
  };
}

function importAccountingJson(file) {
  if (!file) return;
  file.text().then((text) => {
    const imported = JSON.parse(text);
    const rows = Array.isArray(imported) ? imported : imported.bookings;
    if (!Array.isArray(rows)) throw new Error('Keine Buchungen gefunden');
    state.bookings = rows.map(normalizeAccountingBooking).filter((booking) => booking.amount >= 0);
    accountingEditId = null;
    accountingTab = 'bookings';
    saveState();
    renderAccounting();
    showToast('Buchhaltung importiert');
  }).catch(() => alert('Import fehlgeschlagen. Bitte eine gueltige JSON-Datei mit Buchungen waehlen.'));
}

function markVisiblePaid() {
  const ids = new Set(getAccountingFiltered().filter((booking) => booking.status === 'Offen').map((booking) => booking.id));
  if (!ids.size) {
    showToast('Keine offenen Buchungen im Filter');
    return;
  }
  state.bookings.forEach((booking) => {
    if (ids.has(booking.id)) booking.status = 'Bezahlt';
  });
  saveState();
  renderAccounting();
  showToast(`${ids.size} Buchungen als bezahlt markiert`);
}

function accountingCsvRows(rows) {
  return [
    ['Datum','Art','Beschreibung','Kategorie','Status','Betrag','Kontakt','Zahlung','Beleg','Steuerhinweis','Notiz'],
    ...rows.map((b) => [b.date, b.type, b.description, b.category, b.status, b.amount, b.contact, b.payment, b.receipt, b.taxNote, b.note])
  ];
}

function accountingBackup() {
  const payload = {
    app: 'HP67 Business App',
    module: 'Buchhaltung V3 direkt integriert',
    version: 4,
    exportedAt: new Date().toISOString(),
    bookings: state.bookings
  };
  download(`hp67-buchhaltung-backup-${today()}.json`, JSON.stringify(payload, null, 2), 'application/json');
  showToast('Backup erstellt');
}

function accountingReportHtml(rows) {
  const stats = accountingStats(rows);
  const generated = new Date().toLocaleString('de-DE');
  const rowHtml = rows.slice().sort((a,b) => String(a.date).localeCompare(String(b.date))).map((b) => `
    <tr>
      <td>${escapeHtml(b.date)}</td>
      <td>${escapeHtml(b.type)}</td>
      <td>${escapeHtml(b.description)}</td>
      <td>${escapeHtml(b.category)}</td>
      <td>${escapeHtml(b.status)}</td>
      <td>${escapeHtml(b.contact || '')}</td>
      <td>${money(b.amount)}</td>
    </tr>
  `).join('');
  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>HP67 Buchhaltung Druckbericht</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111; margin: 24px; }
    h1 { margin: 0 0 4px; }
    p { margin: 0 0 16px; color: #555; }
    .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 18px 0; }
    .stat { border: 1px solid #bbb; padding: 10px; }
    .stat span { display: block; color: #555; font-size: 12px; }
    .stat strong { font-size: 18px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th, td { text-align: left; border-bottom: 1px solid #ddd; padding: 7px; vertical-align: top; }
    th { background: #f1f1f1; }
    @media print { body { margin: 12mm; } }
  </style>
</head>
<body>
  <h1>HooDPlaka67 Buchhaltung</h1>
  <p>${brand.tax}<br>Erstellt am ${escapeHtml(generated)}</p>
  <div class="stats">
    <div class="stat"><span>Einnahmen bezahlt</span><strong>${money(stats.income)}</strong></div>
    <div class="stat"><span>Ausgaben bezahlt</span><strong>${money(stats.expense)}</strong></div>
    <div class="stat"><span>Gewinn bezahlt</span><strong>${money(stats.profit)}</strong></div>
    <div class="stat"><span>Offen</span><strong>${money(stats.open)}</strong></div>
  </div>
  <table>
    <thead><tr><th>Datum</th><th>Art</th><th>Beschreibung</th><th>Kategorie</th><th>Status</th><th>Kontakt</th><th>Betrag</th></tr></thead>
    <tbody>${rowHtml || '<tr><td colspan="7">Keine Buchungen im aktuellen Filter.</td></tr>'}</tbody>
  </table>
  <script>window.addEventListener('load', () => setTimeout(() => window.print(), 250));</script>
</body>
</html>`;
}

function printAccountingReport() {
  const rows = getAccountingFiltered();
  const report = accountingReportHtml(rows);
  const popup = window.open('', '_blank');
  if (!popup) {
    download(`hp67-buchhaltung-druckbericht-${today()}.html`, report, 'text/html');
    showToast('Druckbericht als HTML gespeichert');
    return;
  }
  popup.document.open();
  popup.document.write(report);
  popup.document.close();
}

function bookingRow(b) {
  return `<tr>
    <td>${escapeHtml(b.date)}</td>
    <td><span class="pill">${escapeHtml(b.type)}</span></td>
    <td><strong>${escapeHtml(b.description)}</strong><div class="muted">${escapeHtml(b.contact || '')}</div></td>
    <td>${escapeHtml(b.category)}</td>
    <td>${escapeHtml(b.status)}</td>
    <td class="${b.type === 'Einnahme' ? 'ok-text' : 'bad-text'}">${money(b.amount)}</td>
    <td><button class="button small" data-action="edit-booking" data-id="${b.id}">Bearbeiten</button></td>
  </tr>`;
}

function renderCalculator() {
  document.getElementById('calculatorView').innerHTML = `
    <section class="hero">
      <div><h2>Sticker Rechner</h2><p>Berechnet anhand deiner Templatepreise automatisch die passende Staffel.</p></div>
      <div class="hero-actions"><button class="button" onclick="window.print()">Angebot drucken</button></div>
    </section>
    <div class="calculator-layout">
      <section class="card">
        <div class="form-grid">
          <div><label>Format</label><select id="calcFormat">${Object.keys(stickerPrices).map(f => `<option>${f}</option>`).join('')}</select></div>
          <div><label>Material</label><select id="calcMaterial">${Object.keys(stickerPrices.A4).map(m => `<option>${m}</option>`).join('')}</select></div>
          <div><label>Menge</label><input id="calcQty" type="number" min="1" step="1" value="100"></div>
          <div><label>Kunde</label><input id="calcCustomer" placeholder="optional"></div>
          <div><label>Laminat pro Stück</label><input id="calcLam" type="number" min="0" step="0.01" value="0"></div>
          <div><label>Schnitt pro Stück</label><input id="calcCut" type="number" min="0" step="0.01" value="0"></div>
        </div>
        <div class="toolbar" style="margin-top:12px">
          <button class="button primary" data-action="calc-offer">In Auftrag übernehmen</button>
        </div>
      </section>
      <section class="card" id="calcResult"></section>
    </div>
  `;
  ['calcFormat','calcMaterial','calcQty','calcLam','calcCut','calcCustomer'].forEach(id => {
    document.getElementById(id).addEventListener('input', updateCalculator);
  });
  updateCalculator();
}

function calculateSticker() {
  const format = document.getElementById('calcFormat').value;
  const material = document.getElementById('calcMaterial').value;
  const qty = Math.max(1, Math.round(Number(document.getElementById('calcQty').value || 1)));
  const lam = Number(document.getElementById('calcLam').value || 0);
  const cut = Number(document.getElementById('calcCut').value || 0);
  const rows = stickerPrices[format][material];
  const tier = rows.find(([q]) => q >= qty);
  let billedQty, base, note;
  if (tier) {
    billedQty = tier[0];
    base = tier[1];
    note = `nächste Staffel: ${billedQty} Stück`;
  } else {
    const [maxQty, maxPrice] = rows[rows.length - 1];
    const unit = maxPrice / maxQty;
    billedQty = qty;
    base = unit * qty;
    note = `Großmenge aus letzter Staffel (${money(unit)} pro Stück)`;
  }
  const extras = (lam + cut) * billedQty;
  const total = base + extras;
  return { format, material, qty, billedQty, base, lam, cut, extras, total, note };
}

function updateCalculator() {
  const r = calculateSticker();
  document.getElementById('calcResult').innerHTML = `
    <h3>Dein Angebot</h3>
    <div class="result-price">${money(r.total)}</div>
    <p>${escapeHtml(r.format)} · ${escapeHtml(r.material)} · ${r.qty} Wunschmenge</p>
    <div class="breakdown">
      <div class="break-row"><span>Abgerechnete Menge</span><strong>${r.billedQty} Stück</strong></div>
      <div class="break-row"><span>Grundpreis</span><strong>${money(r.base)}</strong></div>
      <div class="break-row"><span>Laminat</span><strong>${money(r.lam * r.billedQty)}</strong></div>
      <div class="break-row"><span>Schnitt</span><strong>${money(r.cut * r.billedQty)}</strong></div>
      <div class="break-row total"><span>Gesamt</span><strong>${money(r.total)}</strong></div>
    </div>
    <p class="muted">${escapeHtml(r.note)} · ${brand.tax}</p>
  `;
}

function renderProducts() {
  const q = document.getElementById('productSearch')?.value?.toLowerCase() || '';
  const cat = document.getElementById('productCat')?.value || '';
  const cats = [...new Set(state.products.map(p => p.category).filter(Boolean))].sort();
  const filtered = state.products.filter((p) => {
    const text = [p.sku, p.name, p.category, p.supplier, p.detail, p.channel, p.notes].join(' ').toLowerCase();
    return (!q || text.includes(q)) && (!cat || p.category === cat);
  });
  const avg = state.products.length ? state.products.reduce((s,p) => s + Number(p.vk || 0), 0) / state.products.length : 0;
  const missingEk = state.products.filter(p => Number(p.ek || 0) === 0).length;
  document.getElementById('productsView').innerHTML = `
    <section class="hero">
      <div><h2>Produkte & Preise</h2><p>Templatepreise, EK, Gebühren, Bestand, Lieferanten und Kanäle.</p></div>
      <div class="hero-actions">
        <button class="button primary" data-action="new-product">Neues Produkt</button>
        <button class="button" data-action="export-products">CSV</button>
        <button class="button warn" data-action="reset-products">Templates neu laden</button>
      </div>
    </section>
    ${statCards([
      {label:'Produkte', value:String(state.products.length)},
      {label:'Ø VK', value:money(avg)},
      {label:'EK fehlt', value:String(missingEk)},
      {label:'Kanäle', value:String(brand.channels.length)}
    ])}
    <div class="filters">
      <input id="productSearch" placeholder="Suche Produkt, SKU, Material ..." value="${escapeHtml(q)}">
      <select id="productCat"><option value="">Alle Kategorien</option>${cats.map(c => `<option ${cat===c?'selected':''}>${escapeHtml(c)}</option>`).join('')}</select>
      <button class="button" onclick="window.print()">Drucken</button>
      <button class="button" data-action="show-price-list">Stickerlisten</button>
    </div>
    <section class="card">
      <div class="table-wrap">
        <table>
          <thead><tr><th>SKU</th><th>Produkt</th><th>Kategorie</th><th>Hersteller</th><th>VK</th><th>Gewinn</th><th>Bestand</th><th></th></tr></thead>
          <tbody>${filtered.length ? filtered.map(productRow).join('') : `<tr><td colspan="8" class="empty">Keine Produkte gefunden.</td></tr>`}</tbody>
        </table>
      </div>
    </section>
  `;
  document.getElementById('productSearch').addEventListener('input', renderProducts);
  document.getElementById('productCat').addEventListener('input', renderProducts);
}

function productRow(p) {
  const profit = Number(p.vk || 0) - Number(p.ek || 0) - Number(p.fees || 0);
  return `<tr>
    <td class="sku">${escapeHtml(p.sku)}</td>
    <td><strong>${escapeHtml(p.name)}</strong><div class="muted">${escapeHtml(p.detail || '')}</div></td>
    <td>${escapeHtml(p.category)}</td>
    <td>${escapeHtml(p.supplier)}</td>
    <td>${money(p.vk)}</td>
    <td class="${profit >= 0 ? 'ok-text' : 'bad-text'}">${money(profit)}</td>
    <td>${Number(p.stock || 0)}</td>
    <td><button class="button small" data-action="edit-product" data-id="${p.id}">Bearbeiten</button></td>
  </tr>`;
}

function renderData() {
  document.getElementById('dataView').innerHTML = `
    <section class="hero">
      <div><h2>Daten & GitHub</h2><p>Backup, Import, Export und Hinweise für Handy/iPad.</p></div>
      <div class="hero-actions">
        <button class="button primary" data-action="backup-all">JSON Backup</button>
        <button class="button" data-action="import-all">JSON Import</button>
      </div>
    </section>
    <div class="grid two">
      <section class="card">
        <h3>Shopdaten</h3>
        <p><strong>${brand.shop}</strong><br>${brand.website}<br>${brand.tax}</p>
        <p class="muted">Kanäle: ${brand.channels.join(', ')}</p>
      </section>
      <section class="card">
        <h3>Was diese App nicht braucht</h3>
        <p>Keine React-Dateien, kein Vite-Build, kein node_modules, keine alten ZIPs, keine getrennten Einzelapps im Root.</p>
        <p class="muted">Für GitHub brauchst du nur diese statischen Dateien: index.html, app.js, styles.css, manifest, Icons und .nojekyll.</p>
      </section>
    </div>
  `;
}

function openEditor(title, fields, onSave) {
  const dialog = document.getElementById('editorDialog');
  const form = document.getElementById('editorForm');
  document.getElementById('editorTitle').textContent = title;
  document.getElementById('editorBody').innerHTML = `<div class="form-grid">${fields.map(fieldHtml).join('')}</div>`;
  form.onsubmit = (event) => {
    if (event.submitter?.value === 'cancel') return;
    event.preventDefault();
    const values = {};
    fields.forEach((field) => {
      const el = document.getElementById(`edit_${field.name}`);
      values[field.name] = field.type === 'number' ? Number(el.value || 0) : el.value;
    });
    onSave(values);
    saveState();
    dialog.close();
    renderCurrent();
    showToast('Gespeichert');
  };
  dialog.showModal();
}

function fieldHtml(field) {
  const value = escapeHtml(field.value ?? '');
  const cls = field.full ? 'full' : '';
  if (field.kind === 'select') {
    return `<div class="${cls}"><label>${escapeHtml(field.label)}</label><select id="edit_${field.name}">${field.options.map(o => `<option ${String(field.value)===String(o)?'selected':''}>${escapeHtml(o)}</option>`).join('')}</select></div>`;
  }
  if (field.kind === 'textarea') {
    return `<div class="${cls}"><label>${escapeHtml(field.label)}</label><textarea id="edit_${field.name}">${value}</textarea></div>`;
  }
  return `<div class="${cls}"><label>${escapeHtml(field.label)}</label><input id="edit_${field.name}" type="${field.type || 'text'}" value="${value}" ${field.step ? `step="${field.step}"` : ''}></div>`;
}

function orderFields(o = {}) {
  return [
    {name:'customer', label:'Kunde', value:o.customer || ''},
    {name:'product', label:'Produkt', value:o.product || ''},
    {name:'price', label:'Betrag', type:'number', step:'0.01', value:o.price || 0},
    {name:'status', label:'Status', kind:'select', value:o.status || 'Offen', options:['Offen','Angezahlt','Bezahlt','Produktion','Versand','Erledigt']},
    {name:'payment', label:'Zahlungsart', kind:'select', value:o.payment || 'PayPal', options:['PayPal','Bar','Überweisung','Shopify','TikTok Shop','Karte','Sonstiges']},
    {name:'deadline', label:'Deadline', type:'date', value:o.deadline || today()},
    {name:'channel', label:'Kanal', kind:'select', value:o.channel || 'HooDPlaka67', options:brand.channels},
    {name:'notes', label:'Notizen', kind:'textarea', full:true, value:o.notes || ''}
  ];
}

function bookingFields(b = {}) {
  return [
    {name:'type', label:'Art', kind:'select', value:b.type || 'Einnahme', options:['Einnahme','Ausgabe']},
    {name:'date', label:'Datum', type:'date', value:b.date || today()},
    {name:'amount', label:'Betrag', type:'number', step:'0.01', value:b.amount || 0},
    {name:'category', label:'Kategorie', value:b.category || 'Sonstige Einnahme'},
    {name:'status', label:'Status', kind:'select', value:b.status || 'Bezahlt', options:['Bezahlt','Offen']},
    {name:'payment', label:'Zahlungsart', kind:'select', value:b.payment || 'PayPal', options:['PayPal','Bar','Überweisung','Shopify','TikTok Shop','Karte','Sonstiges']},
    {name:'contact', label:'Kunde / Lieferant', value:b.contact || ''},
    {name:'description', label:'Beschreibung', kind:'textarea', full:true, value:b.description || ''}
  ];
}

function productFields(p = {}) {
  return [
    {name:'sku', label:'SKU', value:p.sku || ''},
    {name:'name', label:'Produktname', value:p.name || ''},
    {name:'category', label:'Kategorie', value:p.category || 'Sticker'},
    {name:'supplier', label:'Hersteller / Lieferant', value:p.supplier || ''},
    {name:'detail', label:'Material / Größe / Detail', value:p.detail || ''},
    {name:'channel', label:'Kanal', kind:'select', value:p.channel || 'HooDPlaka67', options:brand.channels},
    {name:'vk', label:'Verkaufspreis', type:'number', step:'0.01', value:p.vk || 0},
    {name:'ek', label:'Einkaufspreis', type:'number', step:'0.01', value:p.ek || 0},
    {name:'fees', label:'Gebühren / Versand / Verpackung', type:'number', step:'0.01', value:p.fees || 0},
    {name:'stock', label:'Bestand', type:'number', step:'1', value:p.stock || 0},
    {name:'notes', label:'Notizen', kind:'textarea', full:true, value:p.notes || ''}
  ];
}

function download(filename, text, type = 'text/plain') {
  const blob = new Blob([text], {type});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 800);
}

function csv(rows) {
  const escape = (value) => {
    const s = String(value ?? '');
    return /[;"\n]/.test(s) ? `"${s.replaceAll('"','""')}"` : s;
  };
  return rows.map((row) => row.map(escape).join(';')).join('\n');
}

document.addEventListener('click', (event) => {
  const moduleButton = event.target.closest('[data-module], [data-module-shortcut]');
  if (moduleButton) {
    setActive(moduleButton.dataset.module || moduleButton.dataset.moduleShortcut);
    return;
  }

  const action = event.target.closest('[data-action]')?.dataset.action;
  const id = event.target.closest('[data-id]')?.dataset.id;
  if (!action) return;

  if (action === 'new-order') {
    openEditor('Neuer Auftrag', orderFields(), (values) => state.orders.unshift({...values, id: uid()}));
  }
  if (action === 'edit-order') {
    const order = state.orders.find(o => o.id === id);
    openEditor('Auftrag bearbeiten', orderFields(order), (values) => Object.assign(order, values));
  }
  if (action === 'add-demo-orders') {
    state.orders.unshift({id:uid(), customer:'Marco', product:'T-Shirt beidseitig', price:24.90, status:'Offen', payment:'PayPal', deadline:today(), channel:'HooDPlaka67', notes:'Demoauftrag'});
    saveState(); renderOrders();
  }
  if (action === 'clear-orders' && confirm('Alle Aufträge löschen?')) {
    state.orders = []; saveState(); renderOrders();
  }
  if (action === 'export-orders') {
    download('hp67-auftraege.csv', csv([['Kunde','Produkt','Betrag','Status','Zahlung','Deadline','Kanal','Notiz'], ...state.orders.map(o => [o.customer,o.product,o.price,o.status,o.payment,o.deadline,o.channel,o.notes])]), 'text/csv;charset=utf-8');
  }

  if (action === 'set-accounting-tab') {
    accountingTab = event.target.closest('[data-action]').dataset.value || 'overview';
    if (accountingTab === 'entry') accountingEditId = null;
    renderAccounting();
  }
  if (action === 'new-booking') {
    accountingEditId = null;
    accountingTab = 'entry';
    renderAccounting();
  }
  if (action === 'edit-booking') {
    accountingEditId = id;
    accountingTab = 'entry';
    renderAccounting();
  }
  if (action === 'cancel-accounting-edit') {
    accountingEditId = null;
    accountingTab = 'bookings';
    renderAccounting();
  }
  if (action === 'set-accounting-form-type') {
    setAccountingFormType(event.target.closest('[data-action]').dataset.value);
  }
  if (action === 'save-accounting-booking') {
    saveAccountingBooking();
  }
  if (action === 'apply-accounting-template') {
    applyAccountingTemplate(event.target.closest('[data-index]')?.dataset.index);
  }
  if (action === 'toggle-booking-paid') {
    const booking = state.bookings.find(b => b.id === id);
    if (booking) {
      booking.status = booking.status === 'Bezahlt' ? 'Offen' : 'Bezahlt';
      saveState(); renderAccounting();
    }
  }
  if (action === 'duplicate-booking') {
    const booking = state.bookings.find(b => b.id === id);
    if (booking) {
      state.bookings.unshift({...booking, id: uid(), date: today(), receipt: '', status: 'Offen'});
      saveState(); renderAccounting(); showToast('Buchung dupliziert');
    }
  }
  if (action === 'delete-booking' && confirm('Diese Buchung loeschen?')) {
    state.bookings = state.bookings.filter((booking) => booking.id !== id);
    saveState(); renderAccounting();
  }
  if (action === 'mark-visible-paid') {
    markVisiblePaid();
  }
  if (action === 'add-demo-bookings') {
    state.bookings.unshift(
      {id:uid(), type:'Einnahme', date:today(), amount:24.90, category:'Textil Verkauf', status:'Bezahlt', payment:'PayPal', contact:'Marco', receipt:'R-1001', description:'Demo T-Shirt Verkauf', taxNote:brand.tax, note:''},
      {id:uid(), type:'Einnahme', date:today(), amount:18.50, category:'Aufkleber Verkauf', status:'Offen', payment:'Shopify', contact:'Lisa', receipt:'SHOP-204', description:'Demo Sticker Auftrag', taxNote:brand.tax, note:'Noch nicht bezahlt'},
      {id:uid(), type:'Ausgabe', date:today(), amount:8.50, category:'Material / Rohlinge', status:'Bezahlt', payment:'PayPal', contact:'Lieferant', receipt:'EK-55', description:'Demo Material Einkauf', taxNote:'Brutto erfasst', note:''}
    );
    saveState(); renderAccounting(); showToast('Demo-Buchungen hinzugefuegt');
  }
  if (action === 'clear-bookings' && confirm('Alle Buchungen löschen?')) {
    state.bookings = []; saveState(); renderAccounting();
  }
  if (action === 'export-bookings') {
    download('hp67-buchhaltung.csv', csv(accountingCsvRows(state.bookings)), 'text/csv;charset=utf-8');
  }
  if (action === 'backup-accounting') {
    accountingBackup();
  }
  if (action === 'import-accounting') {
    const input = document.getElementById('accountingImportFile');
    if (input) input.click();
  }
  if (action === 'print-accounting') {
    printAccountingReport();
  }

  if (action === 'calc-offer') {
    const r = calculateSticker();
    const customer = document.getElementById('calcCustomer').value || 'Kunde';
    state.orders.unshift({id:uid(), customer, product:`${r.format} Sticker ${r.material} ${r.qty} Stück`, price:Number(r.total.toFixed(2)), status:'Offen', payment:'PayPal', deadline:today(), channel:'HooDPlaka67', notes:'Aus Rechner übernommen'});
    saveState();
    showToast('Als Auftrag übernommen');
  }

  if (action === 'new-product') {
    openEditor('Neues Produkt', productFields(), (values) => state.products.unshift({...values, id: uid()}));
  }
  if (action === 'edit-product') {
    const product = state.products.find(p => p.id === id);
    openEditor('Produkt bearbeiten', productFields(product), (values) => Object.assign(product, values));
  }
  if (action === 'reset-products' && confirm('Produkt-Templates neu laden? Bestehende Produktliste wird ersetzt.')) {
    state.products = productTemplates(); saveState(); renderProducts();
  }
  if (action === 'export-products') {
    download('hp67-produkte.csv', csv([['SKU','Name','Kategorie','Hersteller','Detail','VK','EK','Gebühren','Bestand','Kanal','Notizen'], ...state.products.map(p => [p.sku,p.name,p.category,p.supplier,p.detail,p.vk,p.ek,p.fees,p.stock,p.channel,p.notes])]), 'text/csv;charset=utf-8');
  }
  if (action === 'show-price-list') {
    setActive('calculator');
  }

  if (action === 'backup-all') {
    download(`hp67-backup-${today()}.json`, JSON.stringify(state, null, 2), 'application/json');
  }
  if (action === 'import-all') {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;
      try {
        const imported = JSON.parse(await file.text());
        state = {
          orders: Array.isArray(imported.orders) ? imported.orders : [],
          bookings: Array.isArray(imported.bookings) ? imported.bookings : [],
          products: Array.isArray(imported.products) ? imported.products : productTemplates(),
          createdAt: imported.createdAt || new Date().toISOString()
        };
        saveState();
        renderCurrent();
        showToast('Import fertig');
      } catch {
        alert('Import fehlgeschlagen.');
      }
    };
    input.click();
  }
});

document.getElementById('editorDialog').addEventListener('click', (event) => {
  if (event.target.id === 'editorDialog') event.target.close();
});

renderNav();
setActive(activeModule);
