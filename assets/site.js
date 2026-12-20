/* Dee's Builds — shared behaviour: home page topics, scroll-to-top, copy buttons, recently updated, display options. */

/* Home page: the line under the headline, the topic buttons and the "On the bench now" panel.
   Hover or keyboard focus on a topic button previews its line and photo; clicking goes to that topic's page (guides/<key>.html).
   Each photo is a file in assets/photos/ (named after the topic key; credit is the photographer, shown under it). It is only fetched the first time its topic is previewed. */
(function () {
  var TOPICS = {                                   // keys match data-topic on the buttons and the file names in guides/
    pi: { name: 'Raspberry Pi & home servers', photo: 'assets/photos/pi.jpg', credit: 'Jainath Ponnala',
          desc: 'Build your own home server on a Raspberry Pi, step by step. Music, movies and photos from one small box, all yours.' },
    retro: { name: 'Retro games', photo: 'assets/photos/retro.jpg', credit: 'Phil Strahl',
          desc: 'Turn a Raspberry Pi or a mini PC into a retro games console for the TV. Play the games you grew up with.' },
    print3d: { name: '3D printing', photo: 'assets/photos/print3d.jpg', credit: 'Christian Englmeier',
          desc: 'Make things you can hold: spare parts, toys, gadgets and gifts. Start with a small print and build from there.' },
    ai: { name: 'AI made simple', photo: 'assets/photos/ai.jpg', credit: 'Alex Knight',
          desc: 'Try AI on your own computer. What it is, and what it can do for you.' },
    computer: { name: 'Your computer & Linux', photo: 'assets/photos/computer.jpg', credit: 'Brina Blum',
          desc: 'Try Linux and pick the right version for you.' }
  };
  var tagline = document.getElementById('dbTagline');
  var benchStack = document.getElementById('benchStack');
  if (!tagline || !benchStack) return;      // not the home page
  var defaultTagline = tagline.textContent;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function setTagline(text) { tagline.textContent = text || defaultTagline; }

  // Keep the hero still: the line under the headline gets the height of its LONGEST possible
  // wording (the default or any topic's), measured at the current screen width. Hovering a
  // topic then never pushes the buttons up or down.
  function fitTagline() {
    if (!tagline.parentNode || !tagline.clientWidth) return;
    var probe = tagline.cloneNode(false);               // hidden copy: same parent, same classes
    probe.removeAttribute('id'); probe.removeAttribute('aria-live');
    probe.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;min-height:0;width:' + tagline.clientWidth + 'px';
    tagline.parentNode.appendChild(probe);
    var tallest = 0;
    [defaultTagline].concat(Object.keys(TOPICS).map(function (k) { return TOPICS[k].desc; })).forEach(function (txt) {
      probe.textContent = txt;
      tallest = Math.max(tallest, probe.getBoundingClientRect().height);
    });
    tagline.parentNode.removeChild(probe);
    tagline.style.minHeight = Math.ceil(tallest) + 'px';
  }
  fitTagline();
  window.addEventListener('resize', fitTagline);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTagline);

  // Every topic's view sits in the SAME grid cell as the default list (see .bench-stack in site.css), so the
  // panel is always as big as the tallest view and never changes size when the view swaps. Only one is visible.
  // Each view holds an empty picture frame (a fixed 16:10 box) and a caption. The photo itself is added on the
  // first preview, so the page does not fetch all seven up front.
  var benchViews = {};
  var benchNow = document.getElementById('benchDefault');
  Object.keys(TOPICS).forEach(function (k) {
    var t = TOPICS[k];
    var v = el('div', 'bench-view bench-topic');
    var fig = el('figure', 'bench-photo');
    fig.appendChild(el('div', 'bench-photo-frame'));
    fig.appendChild(el('figcaption', null, 'Photo: ' + t.credit + ' / Unsplash'));
    v.appendChild(fig);
    v.appendChild(el('h3', 'bench-name', t.name));
    v.appendChild(el('p', 'bench-desc', t.desc));
    benchStack.appendChild(v);
    benchViews[k] = v;
  });
  function loadPhoto(k) {
    var frame = benchViews[k] && benchViews[k].querySelector('.bench-photo-frame');
    if (!frame || frame.firstChild) return;
    var img = new Image();
    img.width = 1000; img.height = 625; img.alt = '';           // the topic name and line sit right beside it
    img.loading = 'lazy'; img.decoding = 'async';
    img.src = TOPICS[k].photo;
    frame.appendChild(img);
  }
  function showView(k) {
    var next = (k && benchViews[k]) || document.getElementById('benchDefault');
    if (!next || next === benchNow) return;
    if (benchNow) benchNow.classList.remove('is-on');
    next.classList.add('is-on');
    benchNow = next;
  }

  // Hover or keyboard focus (desktop) previews the line and the panel.
  // Touch screens have no hover, so the first tap previews and the second tap opens the topic.
  // A tap anywhere else puts everything back, so a phone never gets stuck half-way.
  var touch = window.matchMedia && window.matchMedia('(hover: none)').matches;
  var peeked = null;
  var restTimer = null;
  var tileHint = document.getElementById('tileHint');
  if (touch && tileHint) tileHint.textContent = 'Tap a topic to preview · tap again to open';
  function preview(k) { clearTimeout(restTimer); setTagline(TOPICS[k].desc); showView(k); loadPhoto(k); }
  function rest() {                                               // a short pause so moving between two buttons doesn't flash the default
    clearTimeout(restTimer);
    restTimer = setTimeout(function () { setTagline(); showView(null); }, 60);
  }
  function unpeek() { if (peeked) { peeked.classList.remove('peek'); peeked = null; } }
  if (touch) document.addEventListener('click', function (e) {
    if (peeked && !(e.target.closest && e.target.closest('.bubble'))) { unpeek(); rest(); }
  });
  document.querySelectorAll('.bubble[data-topic]').forEach(function (b) {
    var k = b.getAttribute('data-topic');
    if (!TOPICS[k]) return;
    if (!touch) {
      b.addEventListener('mouseenter', function () { preview(k); });
      b.addEventListener('mouseleave', rest);
      b.addEventListener('focus', function () { preview(k); });
      b.addEventListener('blur', rest);
    }
    b.addEventListener('click', function (e) {
      if (touch && peeked !== b) {
        e.preventDefault();
        unpeek();
        peeked = b; b.classList.add('peek'); preview(k);
      }
    });
  });
})();

/* scroll-to-top — used on every page */
(function () {
  var b = document.getElementById('scrollToTop');
  if (!b) return;
  window.addEventListener('scroll', function () { b.classList.toggle('show', window.pageYOffset > 300); }, { passive: true });
  b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
})();

/* copy buttons on every code box */
(function () {
  function copy(text, btn) {
    function ok() { btn.textContent = 'Copied ✓'; btn.classList.add('done'); setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1800); }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(ok, fallback); } else { fallback(); }
    function fallback() {
      var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) { btn.textContent = 'Select + Ctrl+C'; } document.body.removeChild(t);
    }
  }
  document.querySelectorAll('pre').forEach(function (pre) {
    if (pre.parentNode.classList.contains('code-wrap')) return;
    var wrap = document.createElement('div'); wrap.className = 'code-wrap';
    pre.parentNode.insertBefore(wrap, pre); wrap.appendChild(pre);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'copy-btn'; b.textContent = 'Copy';
    b.setAttribute('aria-label', 'Copy this code');
    b.addEventListener('click', function () { copy(pre.innerText.replace(/\n$/, ''), b); });
    wrap.appendChild(b);
  });
})();

/* Recently updated (home page). Reads assets/updates-data.js (window.DB_UPDATES); shows the 3 newest. Guide upkeep, not news. */
(function () {
  var box = document.getElementById('updates'), list = document.getElementById('updList');
  var data = window.DB_UPDATES;
  if (!box || !list || !data || !data.length) return;
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function nice(d) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ''); return m ? (+m[3]) + ' ' + MONTHS[+m[2] - 1] + ' ' + m[1] : (d || ''); }
  var items = data.map(function (u, i) { return { u: u, i: i }; });
  items.sort(function (a, b) { return (a.u.date < b.u.date ? 1 : a.u.date > b.u.date ? -1 : a.i - b.i); });   // newest first; same day keeps file order
  items.slice(0, 3).forEach(function (x) {
    var u = x.u, li = document.createElement('li'), a = document.createElement('a'), t = document.createElement('time'), w = document.createElement('span');
    a.href = u.url; a.textContent = u.title;
    t.textContent = nice(u.date); t.setAttribute('datetime', u.date);
    w.textContent = u.what || '';
    li.appendChild(a); li.appendChild(t); li.appendChild(w);
    list.appendChild(li);
  });
  box.hidden = false;
})();

// "On this page": a plain jump list, only on long guides (over about 1,300 words, with at least 3 sections), placed after the opening lines, before the first section.
(function () {
  var body = document.querySelector('.post-body');
  if (!body || document.querySelector('.on-page') || body.querySelector('.short')) return;   // a guide with a short version doesn't need a jump list too
  var heads = [].slice.call(body.querySelectorAll('h2')).filter(function (h) { return !h.closest('.on-page, .trouble'); });
  if (heads.length < 3) return;
  var words = 0;                                           // the words you read: code boxes don't count
  [].slice.call(body.childNodes).forEach(function (n) {
    if (n.nodeType === 1 && n.tagName !== 'PRE' && !(n.classList && n.classList.contains('code-wrap'))) words += (n.textContent || '').split(/\s+/).filter(Boolean).length;
  });
  if (words < 1300) return;
  var nav = document.createElement('nav'); nav.className = 'on-page'; nav.setAttribute('aria-labelledby', 'onPageHead');
  var t = document.createElement('p'); t.id = 'onPageHead'; t.className = 'on-page-h'; t.textContent = 'On this page'; nav.appendChild(t);
  var ul = document.createElement('ul');
  heads.forEach(function (h, i) {
    if (!h.id) h.id = (h.textContent || 'section').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section-' + (i + 1);
    var li = document.createElement('li'); var a = document.createElement('a'); a.href = '#' + h.id; a.textContent = h.textContent; li.appendChild(a); ul.appendChild(li);
  });
  nav.appendChild(ul);
  heads[0].parentNode.insertBefore(nav, heads[0]);                 // after the opening lines, just before the first section
})();

/* Printing: open every folded <details> first (so the page prints in full), then put them back as they were. */
(function () {
  var opened = [];
  window.addEventListener('beforeprint', function () {
    opened = [].slice.call(document.querySelectorAll('details:not([open])'));
    opened.forEach(function (d) { d.setAttribute('open', ''); });
  });
  window.addEventListener('afterprint', function () {
    opened.forEach(function (d) { d.removeAttribute('open'); });
    opened = [];
  });
})();

/* "Print this page" buttons (data-print). Hidden until this script switches them on, so they never show without working. */
(function () {
  var btns = document.querySelectorAll('[data-print]');
  if (!btns.length || typeof window.print !== 'function') return;
  btns.forEach(function (b) { b.hidden = false; b.addEventListener('click', function () { window.print(); }); });
})();
