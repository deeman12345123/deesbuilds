/* Tap a word: a link to glossary.html#word opens a small box with what the word means.
   The glossary words (glossary-data.js) are only fetched the first time someone taps a word.
   Escape, the close button, or a tap elsewhere closes it. Ctrl/Cmd/Shift-click, middle-click and the
   glossary page itself still behave like normal links. No libraries, nothing sent anywhere. */
(function () {
  if (/(^|\/)glossary\.html$/.test(location.pathname)) return;
  var here = (document.currentScript && document.currentScript.src) || '';
  var base = here.replace(/words\.js(\?.*)?$/, '');
  var pop = null, trigger = null, loading = null;

  function slug(t) { return t.toLowerCase().replace(/\(.*?\)/g, '').trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function wordLink(node) {
    var a = node && node.closest && node.closest('a[href]');
    if (!a) return null;
    var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { return null; }
    if (!/(^|\/)glossary\.html$/.test(u.pathname) || !/^#[a-z0-9-]+$/.test(u.hash)) return null;
    if (u.origin !== location.origin && location.protocol !== 'file:') return null;
    a.wordSlug = u.hash.slice(1);
    return a;
  }
  function find(s) {
    var list = window.DB_GLOSSARY || [];
    for (var i = 0; i < list.length; i++) if (slug(list[i].term) === s) return list[i];
    return null;
  }
  function load(cb) {                                   // cb(true) when the words are ready
    if (window.DB_GLOSSARY) return cb(true);
    if (loading) return loading.push(cb);
    loading = [cb];
    var s = document.createElement('script');
    s.src = base + 'glossary-data.js';
    s.onload = function () { var q = loading; loading = null; q.forEach(function (f) { f(!!window.DB_GLOSSARY); }); };
    s.onerror = function () { var q = loading; loading = null; q.forEach(function (f) { f(false); }); };
    document.head.appendChild(s);
  }

  function close(returnFocus) {
    if (!pop) return;
    var t = trigger;
    pop.parentNode.removeChild(pop);
    if (t) t.removeAttribute('aria-expanded');
    pop = null; trigger = null;
    if (returnFocus && t) t.focus();
  }

  function place() {
    if (!pop || !trigger) return;
    var vw = document.documentElement.clientWidth, sx = window.pageXOffset, sy = window.pageYOffset;
    var rects = trigger.getClientRects(), r = rects.length ? rects[0] : trigger.getBoundingClientRect();
    if (trigger.wordPoint) {                            // a link that wraps over two lines: use the line that was tapped
      for (var i = 0; i < rects.length; i++) if (trigger.wordPoint.y >= rects[i].top - 2 && trigger.wordPoint.y <= rects[i].bottom + 2) { r = rects[i]; break; }
    }
    var w = pop.offsetWidth, h = pop.offsetHeight, m = 8;
    var left = Math.min(Math.max(r.left, m), vw - w - m);
    if (left < m) left = m;
    var top = r.bottom + 6;
    var vh = window.innerHeight;
    if (top + h > vh - m && r.top - h - 6 > m) top = r.top - h - 6;      // no room below: go above
    pop.style.left = (left + sx) + 'px';
    pop.style.top = (top + sy) + 'px';
  }

  function open(a, entry, point) {
    close(false);
    trigger = a; a.wordPoint = point;
    a.setAttribute('aria-expanded', 'true');
    pop = el('div', 'word-pop');
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'What “' + entry.term + '” means');
    pop.tabIndex = -1;
    pop.appendChild(el('p', 'wp-term', entry.term));
    pop.appendChild(el('p', null, entry.def));
    if (entry.eg) pop.appendChild(el('p', 'wp-eg', entry.eg));
    var more = el('a', 'wp-more', 'More in the glossary');
    more.href = a.getAttribute('href');
    pop.appendChild(more);
    var x = el('button', 'wp-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
    x.addEventListener('click', function () { close(true); });
    pop.appendChild(x);
    document.body.appendChild(pop);
    place();
    pop.focus();
  }

  document.addEventListener('click', function (e) {
    var a = wordLink(e.target);
    if (pop && !pop.contains(e.target) && !(a && a === trigger)) close(false);      // a tap elsewhere closes it
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (pop && pop.contains(a)) return;                                              // "More in the glossary" is a normal link
    e.preventDefault();
    if (a === trigger && pop) { close(true); return; }                               // tap the word again to close
    var point = { x: e.clientX, y: e.clientY };
    load(function (ok) {
      var entry = ok && find(a.wordSlug);
      if (!entry) { location.href = a.href; return; }                                // no such word: just go to the glossary
      open(a, entry, point);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (!pop) return;
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(true); return; }
    if (e.key === 'Tab') {                                                           // keep Tab inside the box while it is open
      var f = pop.querySelectorAll("a[href], button"), last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === pop || document.activeElement === f[0])) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); f[0].focus(); }
    }
  });
  window.addEventListener('resize', place);
})();
