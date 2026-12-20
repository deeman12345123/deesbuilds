/* Search page: looks through assets/search-data.js (made by scripts/build-search.py). Runs in the browser; nothing is sent anywhere. */
(function () {
  var DB = window.DB_SEARCH || [];
  var box = document.getElementById('q'), out = document.getElementById('results'), count = document.getElementById('searchCount'), form = document.getElementById('bigSearch');
  if (!box || !out) return;
  var SUGGEST = ['Raspberry Pi', 'Jellyfin', 'AI', 'Linux'];
  var KIND_ORDER = { Project: 4, Guide: 3, Tool: 2, Page: 1, Word: 0 };   // small tie-breaker: projects first, then guides

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function norm(s) {
    return s.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[^a-z0-9' +#.-]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  // "tokens" should find "token": drop one trailing s. Very short words must match a whole word ("pi" is not "pie").
  function matcher(word) {
    var w = word.length > 3 && /[^s]s$/.test(word) ? word.slice(0, -1) : word;
    var tail = w.length <= 2 ? "(?![a-z0-9])" : '';
    return new RegExp("(^|[^a-z0-9])" + esc(w) + tail);
  }
  function wholeWord(word) { return new RegExp("(^|[^a-z0-9])" + esc(word.replace(/s$/, '')) + "s?(?![a-z0-9])"); }

  var prepared = DB.map(function (e) {
    return { e: e, title: norm(e.t), desc: norm(e.d), topic: norm(e.p || ''), body: e.b || '' };
  });

  function search(q) {
    var phrase = norm(q), words = phrase.split(' ').filter(Boolean);
    if (!words.length) return [];
    var ms = words.map(matcher), whole = words.map(wholeWord), hits = [];
    prepared.forEach(function (p) {
      var score = 0;
      for (var i = 0; i < ms.length; i++) {
        var s = 0;
        if (ms[i].test(p.title)) s = 40 + (whole[i].test(p.title) ? 20 : 0);
        else if (ms[i].test(p.topic)) s = 12;
        if (ms[i].test(p.desc)) s = Math.max(s, 15);
        if (!s && ms[i].test(p.body)) s = 5;
        else if (s && ms[i].test(p.body)) s += 2;
        if (!s) return;                                   // every word has to be found somewhere
        score += s;
      }
      if (p.title === phrase) score += 100;
      else if (p.title.indexOf(phrase) === 0) score += 40;
      else if (p.title.indexOf(phrase) !== -1) score += 25;
      score += KIND_ORDER[p.e.k] || 0;
      hits.push({ e: p.e, score: score });
    });
    hits.sort(function (a, b) { return b.score - a.score || (KIND_ORDER[b.e.k] || 0) - (KIND_ORDER[a.e.k] || 0) || a.e.t.localeCompare(b.e.t); });
    return hits.slice(0, 40).map(function (h) { return h.e; });
  }

  function oneLine(text) {
    var t = text.replace(/\s+/g, ' ').trim();
    if (t.length <= 160) return t;
    var cut = t.slice(0, 160), sp = cut.lastIndexOf(' ');
    return cut.slice(0, sp > 100 ? sp : 160).replace(/[ ,;:.-]+$/, '') + '…';
  }

  function chips() {
    var row = el('div', 'chip-row');
    SUGGEST.forEach(function (w) {
      var a = el('a', 'chip', w); a.href = 'search.html?q=' + encodeURIComponent(w);
      a.addEventListener('click', function (ev) { ev.preventDefault(); box.value = w; render(true); box.focus(); });
      row.appendChild(a);
    });
    return row;
  }

  function render(updateUrl) {
    var q = box.value.trim();
    out.textContent = '';
    if (updateUrl && window.history && history.replaceState) {
      try { history.replaceState(null, '', q ? '?q=' + encodeURIComponent(q) : location.pathname); } catch (e) { /* fine */ }
    }
    if (!q) {
      count.textContent = '';
      var hint = el('div', 'res-empty');
      hint.appendChild(el('p', null, 'Type a word above, or try one of these.'));
      hint.appendChild(chips());
      out.appendChild(hint);
      return;
    }
    var hits = search(q);
    if (!hits.length) {
      count.textContent = '';
      var none = el('div', 'res-empty empty');
      var p = el('p', null, 'Nothing found for “' + q + '”. Try a simpler word, or browse the ');
      var g = el('a', null, 'Guides'); g.href = 'guides.html'; p.appendChild(g); p.appendChild(document.createTextNode('.'));
      none.appendChild(p); none.appendChild(chips());
      out.appendChild(none);
      return;
    }
    count.textContent = hits.length + (hits.length === 1 ? ' result' : ' results') + ' for “' + q + '”';
    var list = el('div', 'res-list');
    hits.forEach(function (e) {
      var a = el('a', 'res-card'); a.href = e.u;
      var top = el('div', 'res-top'); top.appendChild(el('span', 'res-badge', e.k));
      if (e.p) top.appendChild(el('span', 'res-topic', e.p));
      a.appendChild(top); a.appendChild(el('h2', null, e.t)); a.appendChild(el('p', null, oneLine(e.d)));
      list.appendChild(a);
    });
    out.appendChild(list);
  }

  box.value = new URLSearchParams(location.search).get('q') || '';
  box.addEventListener('input', function () { render(true); });
  form.addEventListener('submit', function (ev) { ev.preventDefault(); render(true); });
  render(false);
})();
