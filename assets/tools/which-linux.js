/* Which Linux? picker — runs entirely in the browser, sends nothing anywhere.
   To tweak the advice: edit DISTROS (the write-ups) or the points in QUESTIONS. */
(function () {
  var DISTROS = {
    mint: {
      name: 'Linux Mint',
      line: 'The easiest jump from Windows.',
      about: 'Start menu, taskbar, everything roughly where you expect it. Huge community, loads of beginner help, and it just gets on with it. Grab the Cinnamon version for most computers, or the Xfce version for older ones.',
      url: 'https://linuxmint.com/'
    },
    mate: {
      name: 'Ubuntu MATE',
      line: 'What I run every day.',
      about: 'A simple, light desktop on top of Ubuntu. You get Ubuntu’s huge range of free software and help, and it stays quick on older computers. No surprises, no fuss.',
      url: 'https://ubuntu-mate.org/'
    },
    debian: {
      name: 'Debian',
      line: 'Changes slowly on purpose. Ubuntu and Mint are built on it.',
      about: 'Exactly what you want for a home server that you plan to set up once and forget about.',
      url: 'https://www.debian.org/'
    },
    fedora: {
      name: 'Fedora',
      line: 'Newer software than most. Good for coding and tinkering.',
      about: 'Gets new versions of things early, without being flaky. It’s backed by Red Hat, a big Linux company. Suits you if you like having the newest version of everything.',
      url: 'https://fedoraproject.org/'
    },
    pop: {
      name: 'Pop!_OS',
      line: 'Made by System76, who sell Linux PCs.',
      about: 'Friendly for gaming and creative work. There’s a ready-made download for computers with an Nvidia graphics card, with the software it needs already set up.',
      url: 'https://system76.com/pop/'
    },
    bazzite: {
      name: 'Bazzite',
      line: 'Set up for gaming, and easy to undo if an update goes wrong.',
      about: 'Steam (the game store), game controllers and graphics software are already set up, plus a big-screen mode like SteamOS. Updates arrive as one package that you can undo, so a bad update won’t wreck your setup.',
      url: 'https://bazzite.gg/'
    }
  };

  var QUESTIONS = [
    { id: 'pc', q: 'What are you putting it on?', a: [
      { t: 'A newer laptop or desktop', p: { mint: 2, fedora: 1, pop: 1, mate: 1 } },
      { t: 'An older or slower machine', p: { mate: 4, debian: 1, mint: 1 } },
      { t: 'A gaming PC', p: { bazzite: 3, pop: 2, fedora: 1 } },
      { t: 'A spare box for a home server', p: { debian: 4 } }
    ]},
    { id: 'use', q: 'What will you mostly do on it?', a: [
      { t: 'Web, email, documents', p: { mint: 3, mate: 2 } },
      { t: 'Gaming', p: { bazzite: 3, pop: 2 } },
      { t: 'Coding and tinkering', p: { fedora: 3, debian: 1, pop: 1 } },
      { t: 'Run a home server or my own apps', p: { debian: 4 } }
    ]},
    { id: 'term', q: 'How do you feel about typing commands into a terminal?', a: [
      { t: 'Never want to see it', p: { mint: 2, bazzite: 2, mate: 1 } },
      { t: 'Copy-paste is fine', p: { mate: 1, mint: 1, pop: 1, debian: 1 } },
      { t: 'Happy living in it', p: { debian: 2, fedora: 2 } }
    ]},
    { id: 'from', q: 'What are you coming from?', a: [
      { t: 'Windows', p: { mint: 2, mate: 1, bazzite: 1 } },
      { t: 'Mac', p: { fedora: 1, pop: 1 } },
      { t: 'Another Linux', p: { debian: 1, fedora: 1 } }
    ]},
    { id: 'upd', q: 'How do you like your updates?', a: [
      { t: 'Rock-solid and boring', p: { debian: 2, mint: 1, mate: 1 } },
      { t: 'Newest stuff, please', p: { fedora: 3, bazzite: 1 } },
      { t: 'Don’t care, just make it work', p: { mint: 2, bazzite: 1, pop: 1 } }
    ]},
    { id: 'gpu', q: 'Does your computer have an Nvidia graphics card? (Not sure? Pick “No idea”.)', a: [
      { t: 'Yes', p: { pop: 2, bazzite: 2, mint: 1 } },
      { t: 'No', p: {} },
      { t: 'No idea', p: {} }
    ]}
  ];

  var form = document.getElementById('picker');
  var result = document.getElementById('result');
  var progress = document.getElementById('progress');
  if (!form) return;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  QUESTIONS.forEach(function (Q, qi) {
    var fs = el('fieldset', 'q');
    var lg = el('legend'); lg.appendChild(el('span', 'qn', String(qi + 1).padStart(2, '0'))); lg.appendChild(document.createTextNode(Q.q));
    fs.appendChild(lg);
    var opts = el('div', 'opts');
    Q.a.forEach(function (A, ai) {
      var lab = el('label', 'opt');
      var inp = document.createElement('input'); inp.type = 'radio'; inp.name = Q.id; inp.value = String(ai);
      lab.appendChild(inp); lab.appendChild(el('span', null, A.t));
      opts.appendChild(lab);
    });
    fs.appendChild(opts);
    form.appendChild(fs);
  });

  function score() {
    var s = {}; Object.keys(DISTROS).forEach(function (k) { s[k] = 0; });
    var answered = 0, reasons = {};
    QUESTIONS.forEach(function (Q) {
      var c = form.querySelector('input[name="' + Q.id + '"]:checked');
      if (!c) return;
      answered++;
      var A = Q.a[Number(c.value)];
      Object.keys(A.p).forEach(function (k) {
        s[k] += A.p[k];
        if (A.p[k] >= 2) (reasons[k] = reasons[k] || []).push(A.t);
      });
    });
    return { s: s, answered: answered, reasons: reasons };
  }

  function card(key, reasons, top) {
    var D = DISTROS[key];
    var frag = document.createDocumentFragment();
    if (top) {
      frag.appendChild(el('span', 'kicker', 'My pick for you'));
      frag.appendChild(el('h2', null, D.name));
    } else {
      frag.appendChild(el('span', 'kicker', 'Also worth a look'));
      frag.appendChild(el('h3', null, D.name));
    }
    var p = el('p'); var b = el('strong', null, D.line + ' '); p.appendChild(b); p.appendChild(document.createTextNode(D.about)); frag.appendChild(p);
    if (top && reasons && reasons.length) {
      frag.appendChild(el('p', null, 'Why it fits what you told me:'));
      var ul = el('ul'); reasons.forEach(function (r) { ul.appendChild(el('li', null, r)); }); frag.appendChild(ul);
    }
    var a = el('a', top ? 'btn btn-teal' : 'read-more', top ? 'Get ' + D.name + '' : D.name + ' website');
    a.href = D.url; a.rel = 'noopener'; frag.appendChild(a);
    return frag;
  }

  function update() {
    var r = score();
    progress.textContent = r.answered + ' of ' + QUESTIONS.length + ' answered';
    if (r.answered < QUESTIONS.length) { result.hidden = true; return; }
    var order = Object.keys(r.s).sort(function (a, b) { return r.s[b] - r.s[a]; });
    result.textContent = '';
    result.appendChild(card(order[0], r.reasons[order[0]], true));
    var run = el('div', 'runner'); run.appendChild(card(order[1], null, false)); result.appendChild(run);
    var tip = el('p', 'note');
    tip.style.marginTop = '18px';
    tip.textContent = 'Try before you commit: put it on a USB stick and start your computer from it. It runs “live” without changing anything on your computer until you click Install.';
    result.appendChild(tip);
    var wasHidden = result.hidden;
    result.hidden = false;
    if (wasHidden) result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  form.addEventListener('change', update);
  document.getElementById('restart').addEventListener('click', function () {
    form.reset(); result.hidden = true; progress.textContent = '0 of ' + QUESTIONS.length + ' answered';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  progress.textContent = '0 of ' + QUESTIONS.length + ' answered';
})();
