/* Homelab power cost calculator — browser-only. Remembers your devices in
   this browser (localStorage) so you don't retype them; nothing is sent anywhere. */
(function () {
  var KEY = 'db-power-v1';
  // Rough figures only — real draw depends on drives, load and power supply. Measure yours.
  var PRESETS = [
    { n: 'Raspberry Pi 5 + SSD', w: 5 },
    { n: 'Small mini PC', w: 10 },
    { n: 'Drive box (NAS) with 2 hard drives', w: 20 },
    { n: 'Network switch (extra ports for your router)', w: 5 },
    { n: 'Old desktop used as a server', w: 50 }
  ];
  var rowsEl = document.getElementById('rows');
  var rateEl = document.getElementById('rate');
  var presetEl = document.getElementById('preset');
  if (!rowsEl) return;

  var state = { rate: 30, rows: [{ n: 'Raspberry Pi 5 + SSD', w: 5, h: 24 }] };
  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved && saved.rows) state = saved; } catch (e) {}

  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function aud(v) { return v.toLocaleString('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function num(v, d) { var n = parseFloat(v); return isFinite(n) && n >= 0 ? n : d; }
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  function field(label, input, cls) {
    var f = el('div', 'field ' + (cls || '')); var l = el('label'); l.textContent = label;
    var id = 'f' + Math.random().toString(36).slice(2, 8); l.htmlFor = id; input.id = id;
    f.appendChild(l); f.appendChild(input); return f;
  }
  function input(type, value, attrs) {
    var i = el('input', 'inp'); i.type = type; i.value = value;
    Object.keys(attrs || {}).forEach(function (k) { i.setAttribute(k, attrs[k]); }); return i;
  }

  function render() {
    rowsEl.textContent = '';
    state.rows.forEach(function (r, idx) {
      var row = el('div', 'row-grid');
      var name = input('text', r.n, { 'aria-label': 'Device name' });
      var watts = input('number', r.w, { min: '0', step: '0.5', inputmode: 'decimal' });
      var hrs = input('number', r.h, { min: '0', max: '24', step: '0.5', inputmode: 'decimal' });
      name.addEventListener('input', function () { r.n = name.value; save(); });
      watts.addEventListener('input', function () { r.w = num(watts.value, 0); calc(); });
      hrs.addEventListener('input', function () { r.h = Math.min(24, num(hrs.value, 0)); calc(); });
      var del = el('button', 'icon-btn'); del.type = 'button'; del.textContent = '×';
      del.setAttribute('aria-label', 'Remove ' + (r.n || 'device'));
      del.addEventListener('click', function () { state.rows.splice(idx, 1); render(); });
      row.appendChild(field('Device', name, 'f-name'));
      row.appendChild(field('Watts', watts));
      row.appendChild(field('Hours / day', hrs));
      row.appendChild(del);
      rowsEl.appendChild(row);
    });
    calc();
  }

  function calc() {
    state.rate = num(rateEl.value, 0);
    var kwhDay = state.rows.reduce(function (t, r) { return t + num(r.w, 0) * num(r.h, 0) / 1000; }, 0);
    var watts = state.rows.reduce(function (t, r) { return t + num(r.w, 0); }, 0);
    var perYear = kwhDay * 365 * state.rate / 100;
    document.getElementById('o-watts').textContent = watts.toLocaleString('en-AU', { maximumFractionDigits: 1 }) + ' W';
    document.getElementById('o-kwh').textContent = (kwhDay * 365).toLocaleString('en-AU', { maximumFractionDigits: 0 }) + ' kWh';
    document.getElementById('o-year').textContent = aud(perYear);
    document.getElementById('o-month').textContent = aud(perYear / 12);
    document.getElementById('o-day').textContent = aud(perYear / 365);
    save();
  }

  PRESETS.forEach(function (p, i) { var o = el('option'); o.value = String(i); o.textContent = p.n + ' (roughly ' + p.w + ' W)'; presetEl.appendChild(o); });
  document.getElementById('add').addEventListener('click', function () {
    var p = presetEl.value === '' ? null : PRESETS[Number(presetEl.value)];
    state.rows.push(p ? { n: p.n, w: p.w, h: 24 } : { n: 'New device', w: 10, h: 24 });
    presetEl.value = ''; render();
  });
  rateEl.value = state.rate;
  rateEl.addEventListener('input', calc);
  document.getElementById('reset').addEventListener('click', function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    state = { rate: 30, rows: [{ n: 'Raspberry Pi 5 + SSD', w: 5, h: 24 }] }; rateEl.value = 30; render();
  });
  render();
})();
