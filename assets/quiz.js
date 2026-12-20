/* Check yourself: builds the three-question quizzes on the topic pages (guides/pi.html and others) from assets/quiz-data.js.
   Each question is a radio group with a "Check my answer" button (so arrowing through the options
   doesn't give the answer away). The result is announced to screen readers. Nothing is stored or sent anywhere. */
(function () {
  var data = window.DB_QUIZ;
  var boxes = document.querySelectorAll('details.quiz[data-quiz]');
  if (!data || !boxes.length) return;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function build(box, key, list) {
    var body = box.querySelector('.quiz-body');
    if (!body || !list) return;
    body.textContent = '';
    var right = {}, count = 0;
    var score = el('p', 'quiz-score'); score.setAttribute('role', 'status'); score.setAttribute('aria-live', 'polite');
    var again = el('button', 'btn btn-ghost quiz-again', 'Try again'); again.type = 'button'; again.hidden = true;

    function update() {
      var done = Object.keys(right).length;
      if (done === list.length) {
        score.textContent = 'All ' + list.length + ' answered. You got ' + count + ' right on your first try.';
        again.hidden = false;
      }
    }

    list.forEach(function (item, qi) {
      var fs = el('fieldset', 'quiz-q');
      var lg = el('legend', null, (qi + 1) + '. ' + item.q); fs.appendChild(lg);
      var name = 'quiz-' + key + '-' + qi;
      item.o.forEach(function (opt, oi) {
        var lab = el('label', 'quiz-opt');
        var inp = el('input'); inp.type = 'radio'; inp.name = name; inp.value = String(oi);
        lab.appendChild(inp); lab.appendChild(el('span', null, opt)); fs.appendChild(lab);
      });
      var btn = el('button', 'btn btn-ghost quiz-check', 'Check my answer'); btn.type = 'button';
      var fb = el('div', 'quiz-fb'); fb.setAttribute('role', 'status'); fb.setAttribute('aria-live', 'polite');
      btn.addEventListener('click', function () {
        var chosen = fs.querySelector('input:checked');
        fb.textContent = ''; fb.className = 'quiz-fb';
        if (!chosen) { fb.className = 'quiz-fb show'; fb.appendChild(el('p', null, 'Pick an answer first.')); return; }
        var ok = Number(chosen.value) === item.a;
        var first = !(qi in right);
        if (first) { right[qi] = ok; if (ok) count++; }
        fb.className = 'quiz-fb show ' + (ok ? 'is-right' : 'is-wrong');
        fb.appendChild(el('p', 'quiz-verdict', ok ? 'Correct.' : 'Not quite.'));
        fb.appendChild(el('p', null, (ok ? '' : 'The answer is: ' + item.o[item.a] + '. ') + item.why));
        var p = el('p', 'quiz-more'); var a = el('a', null, item.more); a.href = (box.getAttribute('data-base') || '') + item.href;
        p.appendChild(document.createTextNode('Read more: ')); p.appendChild(a); fb.appendChild(p);
        update();
      });
      fs.appendChild(btn); fs.appendChild(fb); body.appendChild(fs);
    });
    body.appendChild(score); body.appendChild(again);
    again.addEventListener('click', function () { build(box, key, list); var f = body.querySelector('input'); if (f) f.focus(); });
  }

  [].forEach.call(boxes, function (box) {
    var key = box.getAttribute('data-quiz');
    build(box, key, data[key]);
  });
})();
