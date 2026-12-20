/* Which retro consoles can my Pi play? Browser-only, nothing is sent anywhere.
   Every rating comes from Batocera's own published information, checked 26 Oct 2026:
     - the compatibility list (https://batocera.org/compatibility.php), which says which emulators each Batocera build has
     - Batocera's wiki: "Choose a single board computer" (notes for Pi 3 and Pi 4), "USFF/NUC/Mini PCs", and the PSP, PS2 and Dreamcast pages.
   A console is left out of a machine's list ("Not rated") when Batocera doesn't say how well it runs there.
   Re-check every few months: Batocera brings out new versions often. When you change a rating, change the source note with it. */
(function () {
  var CHECKED = '26 Oct 2026';

  var MACHINES = [
    { k: 'pi3', label: 'Raspberry Pi 3' },
    { k: 'pi4', label: 'Raspberry Pi 4' },
    { k: 'pi5', label: 'Raspberry Pi 5' },
    { k: 'mini', label: 'Mini PC' }
  ];

  var SRC = {
    matrix: { t: 'Batocera compatibility list', u: 'https://batocera.org/compatibility.php' },
    sbc: { t: 'Batocera wiki: single board computers', u: 'https://wiki.batocera.org/choose_a_single_board_computer' },
    mini: { t: 'Batocera wiki: mini PCs', u: 'https://wiki.batocera.org/usff_nuc_mini_pcs' },
    psp: { t: 'Batocera wiki: PSP', u: 'https://wiki.batocera.org/systems:psp' },
    ps2: { t: 'Batocera wiki: PS2', u: 'https://wiki.batocera.org/systems:ps2' },
    dc: { t: 'Batocera wiki: Dreamcast', u: 'https://wiki.batocera.org/systems:dreamcast' },
    mame: { t: 'Batocera wiki: MAME', u: 'https://wiki.batocera.org/systems:mame' },
    dl: { t: 'Batocera download page', u: 'https://batocera.org/download' }
  };

  // r: 'great' | 'mostly' | 'too' | (left out = not rated). why = one or two plain sentences. src = which sources it rests on.
  var GREAT = 'great', MOSTLY = 'mostly', TOO = 'too';
  var PI5_FOLLOWS = '';   // the Pi 5 note is shown once, at the top of the Pi 5 results (see render)

  function oldConsole(name, pi3why) {
    return { name: name, cells: {
      pi3: { r: GREAT, why: pi3why || 'Batocera\'s wiki says a Pi 3 plays everything up to the 5th generation of consoles. This one is older than that.', src: ['sbc', 'matrix'] },
      pi4: { r: GREAT, why: 'Batocera\'s wiki says a Pi 4 plays up to the 5th generation "near perfectly".', src: ['sbc', 'matrix'] },
      pi5: { r: GREAT, why: 'This is an older console, and the Pi 4 plays those near perfectly.' + PI5_FOLLOWS, src: ['sbc', 'matrix'] },
      mini: { r: GREAT, why: 'Batocera\'s wiki says most modern mini PCs run the 5th generation and older at full speed.', src: ['mini'] }
    } };
  }

  var HEAVY_HANDHELD = 'Batocera\'s wiki says a Pi 3 plays up to the 5th generation, and handhelds need less power than home consoles from the same time.';

  var CONSOLES = [
    oldConsole('NES'),
    oldConsole('SNES'),
    oldConsole('Mega Drive'),
    oldConsole('Master System'),
    oldConsole('Game Boy, Game Boy Color and Game Boy Advance', HEAVY_HANDHELD),
    { name: 'Arcade (MAME and FinalBurn Neo)', cells: {
      pi3: { r: MOSTLY, why: 'Batocera has arcade emulators for the Pi 3. Its wiki says some arcade games can lag even on the tiny Pi Zero, and that MAME favours accuracy over speed, so weaker computers should use its older versions.', src: ['sbc', 'mame', 'matrix'] },
      pi4: { r: MOSTLY, why: 'Batocera has arcade emulators for the Pi 4. Its wiki says MAME favours accuracy over speed, and it doesn\'t give a game-by-game list, so the heaviest arcade games may lag.', src: ['mame', 'matrix'] },
      pi5: { r: MOSTLY, why: 'Same as the Pi 4: the emulators are there, but Batocera doesn\'t give a game-by-game list.' + PI5_FOLLOWS, src: ['mame', 'matrix'] },
      mini: { r: GREAT, why: 'Batocera\'s wiki says most modern mini PCs run the 5th generation and older at full speed, which covers the classic arcade games. The heaviest, newest arcade boards need more.', src: ['mini', 'mame'] }
    } },
    { name: 'PlayStation 1', cells: {
      pi3: { r: MOSTLY, why: 'Batocera\'s wiki says a Pi 3 plays up to the 5th generation, but that generation may need a fan to stop it slowing down from heat.', src: ['sbc', 'matrix'] },
      pi4: { r: GREAT, why: 'Batocera\'s wiki says a Pi 4 plays up to the 5th generation "near perfectly".', src: ['sbc', 'matrix'] },
      pi5: { r: GREAT, why: 'The PlayStation 1 is a 5th generation console, which the Pi 4 plays near perfectly.' + PI5_FOLLOWS, src: ['sbc', 'matrix'] },
      mini: { r: GREAT, why: 'Batocera\'s wiki says a basic mini PC (a Celeron J4105) runs all PlayStation 1 games at full speed on a 720p screen.', src: ['mini'] }
    } },
    { name: 'Nintendo 64', cells: {
      pi3: { r: MOSTLY, why: 'Batocera\'s wiki says a Pi 3 plays up to the 5th generation, but that generation may need a fan. Batocera\'s list also marks one of its N64 emulators as slow with some games on the Pi 3.', src: ['sbc', 'matrix'] },
      pi4: { r: GREAT, why: 'Batocera\'s wiki says a Pi 4 plays up to the 5th generation "near perfectly".', src: ['sbc', 'matrix'] },
      pi5: { r: GREAT, why: 'The Nintendo 64 is a 5th generation console, which the Pi 4 plays near perfectly.' + PI5_FOLLOWS, src: ['sbc', 'matrix'] },
      mini: { r: GREAT, why: 'Batocera\'s wiki says mini PCs of this kind run the 5th generation at full speed. It lists a basic thin-client PC running N64 at full speed on a 720p screen.', src: ['mini'] }
    } },
    { name: 'Dreamcast', cells: {
      pi3: { r: TOO, why: 'Batocera\'s wiki says a Pi 3 can play only the easy Dreamcast games at decent speed, and most are unplayable. Its Dreamcast page adds that Windows CE games don\'t seem to run on a Pi 3B+.', src: ['sbc', 'dc'] },
      pi4: { r: MOSTLY, why: 'Batocera\'s wiki says a Pi 4 can play the easy-to-run Dreamcast games.', src: ['sbc', 'matrix'] },
      pi5: { r: MOSTLY, why: 'The Pi 4 plays the easy-to-run Dreamcast games.' + PI5_FOLLOWS, src: ['sbc', 'matrix'] },
      mini: { r: GREAT, why: 'Batocera\'s wiki says a basic mini PC (a Celeron J4105) runs all Dreamcast games at full speed on a 720p screen. A few of the biggest games are too much at 1080p.', src: ['mini'] }
    } },
    { name: 'PSP', cells: {
      pi3: { r: TOO, why: 'Batocera\'s wiki says a Pi 3 can play only the easy PSP games at decent speed, and most are unplayable.', src: ['sbc'] },
      pi4: { r: MOSTLY, why: 'Batocera\'s PSP page says a lot of PSP games run at or near full speed on a Pi 4. Its Pi 4 notes say the easy-to-run ones.', src: ['psp', 'sbc'] },
      pi5: { r: MOSTLY, why: 'A lot of PSP games run at or near full speed on a Pi 4.' + PI5_FOLLOWS, src: ['psp', 'sbc'] },
      mini: { r: GREAT, why: 'Batocera\'s wiki says a basic mini PC (a Celeron J4105) runs all PSP games at full speed on a 720p screen.', src: ['mini'] }
    } },
    { name: 'Nintendo DS', cells: {
      pi4: { r: MOSTLY, why: 'Batocera has DS emulators for the Pi 4. Its wiki puts the DS in the same group as the PSP, and says the Pi 4 plays the easy-to-run PSP games.', src: ['sbc', 'matrix'] },
      pi5: { r: MOSTLY, why: 'Batocera has DS emulators for the Pi 5, and it groups the DS with the PSP.' + PI5_FOLLOWS, src: ['sbc', 'matrix'] },
      mini: { r: GREAT, why: 'Batocera\'s wiki puts the DS in the same group as the PSP, and a basic mini PC runs all PSP games at full speed.', src: ['sbc', 'mini'] }
    }, gap: { pi3: 'Batocera has a DS emulator for the Pi 3 but doesn\'t say how well it runs.' } },
    { name: 'GameCube', cells: {
      pi3: { r: TOO, why: 'Batocera doesn\'t have a GameCube emulator for the Pi 3.', src: ['matrix'] },
      pi4: { r: TOO, why: 'Batocera doesn\'t have a GameCube emulator for the Pi 4.', src: ['matrix'] },
      mini: { r: MOSTLY, why: 'Batocera\'s wiki says some mini PCs play GameCube games well, and others slow down on the demanding ones. It depends on the mini PC.', src: ['mini'] }
    }, gap: { pi5: 'Batocera has a GameCube emulator for the Pi 5 (it needs a processor of 2 GHz or faster), but doesn\'t say how well it runs.' } },
    { name: 'PlayStation 2', cells: {
      pi3: { r: TOO, why: 'Batocera\'s PS2 page says its PS2 emulator only works on x86 computers (PCs and mini PCs), so there isn\'t one for the Pi.', src: ['ps2', 'matrix'] },
      pi4: { r: TOO, why: 'Batocera\'s PS2 page says its PS2 emulator only works on x86 computers (PCs and mini PCs), so there isn\'t one for the Pi.', src: ['ps2', 'matrix'] },
      pi5: { r: TOO, why: 'Batocera\'s PS2 page says its PS2 emulator only works on x86 computers (PCs and mini PCs), so there isn\'t one for the Pi.', src: ['ps2', 'matrix'] },
      mini: { r: MOSTLY, why: 'Batocera\'s PS2 page says it needs a fairly good processor and graphics. Its mini PC notes are mixed, so it depends on the mini PC.', src: ['ps2', 'mini'] }
    } }
  ];

  var GROUPS = [
    { r: GREAT, cls: 'easy', title: 'Plays great', note: 'Batocera\'s own notes say these run at or near full speed.' },
    { r: MOSTLY, cls: 'tight', title: 'Mostly works', note: 'The easy ones run well. The heaviest games may stutter.' },
    { r: TOO, cls: 'too-big', title: 'Too much for it', note: 'Batocera has no emulator for these here, or says most games won\'t run well.' }
  ];

  var row = document.getElementById('machines');
  var out = document.getElementById('retroOut');
  if (!row || !out) return;

  var state = { m: 'pi4' };
  try { var s = JSON.parse(localStorage.getItem('db-retrofit-v1')); if (s && MACHINES.some(function (x) { return x.k === s.m; })) state = { m: s.m }; } catch (e) {}
  function save() { try { localStorage.setItem('db-retrofit-v1', JSON.stringify(state)); } catch (e) {} }

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function srcLine(keys) {
    var p = el('p', 'note rf-src');
    p.appendChild(document.createTextNode('Source: '));
    keys.forEach(function (k, i) {
      if (i) p.appendChild(document.createTextNode(', '));
      var a = el('a', null, SRC[k].t); a.href = SRC[k].u; a.rel = 'noopener'; p.appendChild(a);
    });
    return p;
  }

  function render() {
    row.textContent = '';
    MACHINES.forEach(function (m) {
      var b = el('button', 'chip', m.label); b.type = 'button';
      b.setAttribute('aria-pressed', String(m.k === state.m));
      b.addEventListener('click', function () { state.m = m.k; save(); render(); });
      row.appendChild(b);
    });

    var m = MACHINES.filter(function (x) { return x.k === state.m; })[0];
    out.textContent = '';
    var sum = el('div', 'result');
    sum.appendChild(el('p', 'fit-summary', 'Here\'s what a ' + m.label + ' can play with Batocera.'));
    if (state.m === 'pi5') sum.appendChild(el('p', 'note', 'Batocera has no separate speed notes for the Pi 5, so these ratings follow its notes for the Pi 4. Its compatibility list gives the Pi 5 the same emulators as the Pi 4, and more.'));
    sum.appendChild(el('p', 'note', state.m === 'mini'
      ? 'This is for a normal modern mini PC. Very old or very basic ones may manage less, and a strong one may manage more.'
      : 'Checked against Batocera\'s own published information on ' + CHECKED + '.'));
    out.appendChild(sum);

    GROUPS.forEach(function (g) {
      var list = CONSOLES.filter(function (c) { return c.cells[state.m] && c.cells[state.m].r === g.r; });
      if (!list.length) return;
      var sec = el('section', 'fit-group ' + g.cls);
      sec.appendChild(el('h2', null, g.title));
      sec.appendChild(el('p', 'note', g.note));
      var ul = el('ul', 'fit-list');
      list.forEach(function (c) {
        var cell = c.cells[state.m];
        var li = el('li');
        var top = el('div', 'fit-top'); top.appendChild(el('b', null, c.name)); li.appendChild(top);
        li.appendChild(el('p', null, cell.why));
        li.appendChild(srcLine(cell.src));
        ul.appendChild(li);
      });
      sec.appendChild(ul); out.appendChild(sec);
    });

    var gaps = CONSOLES.filter(function (c) { return !c.cells[state.m]; });
    if (gaps.length) {
      var gs = el('section', 'fit-group too-big');
      gs.appendChild(el('h2', null, 'Not rated'));
      gs.appendChild(el('p', 'note', 'Batocera doesn\'t say how well these run on this one, so we haven\'t guessed.'));
      var gl = el('ul', 'fit-list');
      gaps.forEach(function (c) {
        var li = el('li'); var top = el('div', 'fit-top'); top.appendChild(el('b', null, c.name)); li.appendChild(top);
        if (c.gap && c.gap[state.m]) li.appendChild(el('p', null, c.gap[state.m]));
        gl.appendChild(li);
      });
      gs.appendChild(gl); out.appendChild(gs);
    }
  }
  render();
})();
