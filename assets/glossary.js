/* Glossary page — search + category filter. Browser-only. */
(function () {
  var data = (window.DB_GLOSSARY || []).slice().sort(function (a, b) { return a.term.localeCompare(b.term); });
  var list = document.getElementById('glossList'), q = document.getElementById('glossSearch'), chips = document.getElementById('glossCats'), count = document.getElementById('glossCount');
  if (!list) return;
  var CATS = ['All', 'AI', 'Linux', 'Homelab', 'Privacy', 'Money'], active = 'All';
  function slug(t) { return t.toLowerCase().replace(/\(.*?\)/g, '').trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  CATS.forEach(function (c) {
    var b = el('button', c === 'All' ? 'chip' : 'chip gl-chip gl-' + c.toLowerCase()); b.type = 'button';
    if (c !== 'All') b.appendChild(el('span', 'dot'));
    b.appendChild(document.createTextNode(c)); b.setAttribute('aria-pressed', c === active ? 'true' : 'false');
    b.addEventListener('click', function () { active = c; chips.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); render(); });
    chips.appendChild(b);
  });
  function render() {
    var s = (q.value || '').trim().toLowerCase();
    list.textContent = '';
    var shown = data.filter(function (d) {
      if (active !== 'All' && d.cat !== active) return false;
      return !s || (d.term + ' ' + d.def + ' ' + (d.eg || '')).toLowerCase().indexOf(s) !== -1;
    });
    shown.forEach(function (d) {
      var card = el('article', 'gl gl-' + d.cat.toLowerCase()); card.id = slug(d.term);
      var top = el('div', 'gl-top');
      var h = el('h2', null, d.term); top.appendChild(h);
      top.appendChild(el('span', 'gl-cat', d.cat));
      card.appendChild(top);
      card.appendChild(el('p', null, d.def));
      if (d.eg) card.appendChild(el('p', 'gl-eg', d.eg));
      if (d.link) { var a = el('a', 'read-more', 'Learn more'); a.href = d.link; card.appendChild(a); }
      list.appendChild(card);
    });
    if (!shown.length) list.appendChild(el('div', 'empty', '// no match. Ask me and I’ll add it.'));
    count.textContent = shown.length + ' of ' + data.length + ' terms';
  }
  q.addEventListener('input', render);
  render();
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) { t.classList.add('hl'); t.scrollIntoView({ block: 'center' }); } }
})();
