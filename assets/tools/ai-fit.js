/* Which AI fits my computer? Browser-only, nothing is sent anywhere.
   Sizes are the standard download sizes from the Ollama library, checked 26 Oct 2026.
   Update MODELS every few months: new models come out all the time. */
(function () {
  // size = download size in GB. good = what it's good for, in plain words.
  var MODELS = [
    { name: 'Llama 3.2 3B', size: 2.0, good: 'Quick everyday chat and simple questions.' },
    { name: 'Qwen 3.5 4B', size: 3.3, good: 'Small but smart all-rounder.' },
    { name: 'Gemma 3 4B', size: 3.4, good: 'Good at writing, and it can look at pictures.' },
    { name: 'Gemma 4 E2B', size: 4.6, good: "Google's newer small model, made for laptops." },
    { name: 'DeepSeek R1 8B', size: 5.2, good: 'A "thinking" model. Slower, but it works through maths and logic step by step.' },
    { name: 'Qwen 3.5 9B', size: 6.6, good: 'Great all-rounder. Squeezes onto an 8 GB card, roomy on 12 GB.' },
    { name: 'Gemma 4 E4B', size: 6.6, good: "A step up from Google's E2B." },
    { name: 'Gemma 4 12B', size: 7.7, good: 'Strong all-rounder that can also read pictures.' },
    { name: 'DeepSeek R1 14B', size: 9.0, good: 'A thinking model for harder problems.' },
    { name: 'gpt-oss 20B', size: 14, good: "OpenAI's free model you can run at home. Good at working things out." },
    { name: 'Mistral Small 3.2 24B', size: 15, good: 'Strong all-rounder, good at following instructions.' },
    { name: 'Gemma 4 26B', size: 16, good: "One of Google's bigger home models." },
    { name: 'Qwen 3.6 27B', size: 18, good: 'One of the best home models right now.' },
    { name: 'Qwen3 Coder 30B', size: 19, good: 'Made for writing code.' },
    { name: 'Gemma 4 31B', size: 19, good: "Google's biggest home model in this list." },
    { name: 'Qwen 3.5 35B', size: 22, good: 'Big all-rounder. Needs about 24 GB.' },
    { name: 'DeepSeek R1 70B', size: 43, good: 'Needs about 48 GB: two big cards or a big Mac.' },
    { name: 'gpt-oss 120B', size: 65, good: 'Needs about 80 GB. Serious hardware only.' }
  ];
  var EASY = 1.5;   // GB spare for the chat itself: fits easily
  var TIGHT = 0.5;  // GB spare: fits, but only just

  var CARDS = [
    { k: 'none', label: 'No graphics card' }, { k: 4, label: '4 GB' }, { k: 6, label: '6 GB' },
    { k: 8, label: '8 GB' }, { k: 12, label: '12 GB' }, { k: 16, label: '16 GB' },
    { k: 24, label: '24 GB' }, { k: 32, label: '32 GB' }, { k: 48, label: '48 GB or more' },
    { k: 'mac', label: 'Mac (Apple chip)' }
  ];
  var RAMS = [8, 16, 32, 64];

  var cardRow = document.getElementById('cards');
  var ramWrap = document.getElementById('ramWrap');
  var ramRow = document.getElementById('rams');
  var out = document.getElementById('fitOut');
  if (!cardRow || !out) return;

  var state = { card: 8, ram: 16 };
  try { var s = JSON.parse(localStorage.getItem('db-aifit-v1')); if (s) state = s; } catch (e) {}
  function save() { try { localStorage.setItem('db-aifit-v1', JSON.stringify(state)); } catch (e) {} }

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function chips(row, items, current, onPick) {
    row.textContent = '';
    items.forEach(function (it) {
      var b = el('button', 'chip', it.label); b.type = 'button';
      b.setAttribute('aria-pressed', String(it.k === current));
      b.addEventListener('click', function () { onPick(it.k); });
      row.appendChild(b);
    });
  }

  // How much memory the model can actually use.
  function budget() {
    if (state.card === 'none') return { gb: Math.max(state.ram - 4, 1), slow: true,
      where: 'your computer\'s memory (' + state.ram + ' GB, minus about 4 GB the computer needs for itself)' };
    if (state.card === 'mac') return { gb: Math.round(state.ram * 0.7), slow: false,
      where: 'your Mac\'s shared memory (about 70% of ' + state.ram + ' GB can go to AI)' };
    return { gb: state.card, slow: false, where: 'your graphics card\'s memory' };
  }

  function bar(m, gb) {
    var wrap = el('div', 'fit-bar'); wrap.setAttribute('aria-hidden', 'true');
    var fill = el('div', 'fit-fill'); fill.style.width = Math.min(100, (m.size / gb) * 100) + '%';
    wrap.appendChild(fill); return wrap;
  }

  function group(title, note, list, gb, cls) {
    if (!list.length) return null;
    var sec = el('section', 'fit-group ' + cls);
    sec.appendChild(el('h2', null, title));
    if (note) sec.appendChild(el('p', 'note', note));
    var ul = el('ul', 'fit-list');
    list.forEach(function (m) {
      var li = el('li');
      var top = el('div', 'fit-top');
      top.appendChild(el('b', null, m.name));
      top.appendChild(el('span', 'fit-size', m.size + ' GB'));
      li.appendChild(top);
      if (cls !== 'too-big') li.appendChild(bar(m, gb));
      li.appendChild(el('p', null, m.good));
      ul.appendChild(li);
    });
    sec.appendChild(ul); return sec;
  }

  function render() {
    var cards = CARDS.slice();
    if (typeof state.card === 'number' && !cards.some(function (c) { return c.k === state.card; })) {
      var at = cards.findIndex(function (c) { return typeof c.k === 'number' && c.k > state.card; });
      cards.splice(at === -1 ? cards.length - 1 : at, 0, { k: state.card, label: state.card + ' GB' });
    }
    chips(cardRow, cards, state.card, function (k) { state.card = k; save(); render(); });
    var needRam = state.card === 'none' || state.card === 'mac';
    ramWrap.hidden = !needRam;
    if (needRam) chips(ramRow, RAMS.map(function (r) { return { k: r, label: r + ' GB' }; }), state.ram,
      function (k) { state.ram = k; save(); render(); });

    var b = budget(), gb = b.gb;
    var easy = MODELS.filter(function (m) { return m.size + EASY <= gb; });
    var tight = MODELS.filter(function (m) { return m.size + EASY > gb && m.size + TIGHT <= gb; });
    var big = MODELS.filter(function (m) { return m.size + TIGHT > gb; }).slice(0, 3);

    out.textContent = '';
    var sum = el('div', 'result');
    sum.appendChild(el('p', 'fit-summary', 'You have about ' + gb + ' GB for AI, in ' + b.where + '.'));
    sum.appendChild(el('p', 'note', b.slow
      ? 'Without a graphics card it still works, just slower: answers appear a few words at a time.'
      : 'When a model fits, answers come out about as fast as you can read them.'));
    out.appendChild(sum);
    var best = easy.slice().reverse().slice(0, 6), more = easy.length - best.length;
    [group('Fits easily', 'Room to spare for long chats.' + (more > 0 ? ' Showing the 6 biggest. ' + more + ' smaller ones fit too.' : ''), best, gb, 'easy'),
     group('Tight fit', 'Works, but close other programs and keep chats shorter.', tight, gb, 'tight'),
     group('Too big for this one', 'These need more memory. They\'d spill over and slow right down, or not start at all.', big, gb, 'too-big')]
      .forEach(function (s) { if (s) out.appendChild(s); });
    if (!easy.length && !tight.length) {
      var none = el('div', 'result');
      if (typeof state.card === 'number') {
        none.appendChild(el('p', null, 'This graphics card is too small for AI models. Good news: you can still run small ones using your computer\'s normal memory instead. It\'s slower, but it works.'));
        var sw = el('button', 'btn btn-teal', 'Use my computer\'s memory instead'); sw.type = 'button';
        sw.addEventListener('click', function () { state.card = 'none'; save(); render(); ramRow.querySelector('button') && ramRow.querySelector('button').focus(); });
        none.appendChild(sw);
      } else {
        none.appendChild(el('p', null, 'Nothing in this list fits comfortably. A computer with 16 GB of memory is a good place to start.'));
      }
      out.insertBefore(none, out.children[1] || null);
    }
  }
  // ---------- "I don't know, check for me" ----------
  // Only ever suggests: the visitor confirms with a click, or picks it themselves.
  var checkBtn = document.getElementById('checkMine');
  var detectOut = document.getElementById('detectOut');
  function pick(card, ram) {
    state.card = card; if (ram) state.ram = ram; save(); render();
    detectOut.textContent = '';
    var done = el('p', 'detect-done', 'Done. Your results are below.'); detectOut.appendChild(done);
    out.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function btn(label, onClick, solid) {
    var b = el('button', solid ? 'btn btn-teal' : 'btn btn-ghost', label); b.type = 'button';
    b.addEventListener('click', onClick); return b;
  }
  function say(lines, buttons) {
    detectOut.textContent = '';
    var box = el('div', 'detect-box');
    lines.forEach(function (l) { var p = el('p'); p.innerHTML = l; box.appendChild(p); });
    if (buttons && buttons.length) { var row = el('div', 'detect-btns'); buttons.forEach(function (b) { row.appendChild(b); }); box.appendChild(row); }
    detectOut.appendChild(box);
    var first = box.querySelector('button'); if (first) first.focus();
  }
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  function letMePick() {
    detectOut.textContent = '';
    detectOut.appendChild(el('p', 'detect-done', 'No worries. Pick it from the buttons above.'));
    cardRow.querySelector('button').focus();
  }
  function ramGuess(r) { return r >= 8 ? 16 : (r >= 4 ? 8 : 8); }
  if (checkBtn && detectOut && window.DB_GPU) {
    checkBtn.addEventListener('click', function () {
      var r = window.DB_GPU.check(), n = esc(r.name || '');
      var nope = btn('Not right? I\'ll pick it', letMePick);
      if (r.kind === 'card' && r.sizes.length === 1) {
        var g = r.sizes[0];
        say(['Looks like you\'ve got an <strong>' + n + '</strong>.', 'That card has <strong>' + g + ' GB</strong> of memory.'],
          [btn('Yes, use ' + g + ' GB', function () { pick(g); }, true), nope]);
      } else if (r.kind === 'card') {
        var lo = r.sizes[0], hi = r.sizes[1];
        say(['Looks like you\'ve got an <strong>' + n + '</strong>.',
             'This card was sold with <strong>' + lo + ' GB</strong> or <strong>' + hi + ' GB</strong>. Which is yours? If you\'re not sure, we\'ll go with ' + lo + ' GB to be safe.'],
          [btn(lo + ' GB', function () { pick(lo); }, true), btn(hi + ' GB', function () { pick(hi); }, true), btn('Not sure', function () { pick(lo); }), nope]);
      } else if (r.kind === 'builtin' || r.kind === 'mac') {
        var mac = r.kind === 'mac';
        var ramLine = r.ram ? (r.ram >= 8 ? 'Your browser says the computer has <strong>at least 8 GB</strong> of memory. If you know it\'s more, pick it once you\'ve clicked okay.' : 'Your browser says the computer has about <strong>' + r.ram + ' GB</strong> of memory.')
                            : 'Your browser doesn\'t say how much memory the computer has, so pick it once you\'ve clicked okay.';
        say([mac ? 'This looks like a <strong>Mac</strong>' + (n ? ' (' + n + ')' : '') + '. Macs share their memory between everything, AI included.'
                 : 'Your computer uses <strong>built-in graphics</strong>' + (n ? ' (' + n + ')' : '') + ', not a separate graphics card. That\'s normal for most laptops. AI will use your normal memory instead.', ramLine],
          [btn('Okay', function () { pick(mac ? 'mac' : 'none', r.ram ? (r.ram >= 8 ? (mac ? 8 : 8) : 8) : state.ram); ramRow.querySelector('button') && ramRow.querySelector('button').focus(); }, true), nope]);
      } else if (r.kind === 'rough') {
        say(['Your browser only gives a rough answer (something like <strong>' + n + '</strong>), so we can\'t be sure which card you have.',
             'Pick it from the buttons above. The tip under them shows where to find it.'], [btn('Okay, I\'ll pick it', letMePick, true)]);
      } else {
        say([n ? 'We couldn\'t match this one: <strong>' + n + '</strong>.' : 'Your browser didn\'t tell us which graphics card you have.',
             'No worries. Pick it from the buttons above. The tip under them shows where to find it.'], [btn('Okay, I\'ll pick it', letMePick, true)]);
      }
    });
  }
  render();
})();
