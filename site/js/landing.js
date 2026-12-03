/* Learnora home page: the reading demo, the class of 30, skill tabs, report language. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Hero: a child reads aloud, Learnora follows ---------- */
  var passage = document.getElementById('passage');
  var slot = document.getElementById('slot');
  var status = document.getElementById('status');
  var replay = document.getElementById('replay');
  var HARD = 'stream.';
  var COMPANION = { listen: 'assets/companion-listening.svg', help: 'assets/companion-listening.svg', done: 'assets/companion-cheer.svg' };

  var words = passage.textContent.trim().split(/\s+/);
  passage.innerHTML = words.map(function (w) { return '<span>' + w + '</span>'; }).join(' ');
  var spans = passage.querySelectorAll('span');
  var hardIdx = words.indexOf(HARD);
  var run = 0;

  function say(kind, html) {
    slot.className = 'slot' + (kind === 'help' ? ' help' : kind === 'done' ? ' result' : '');
    slot.innerHTML = '<img class="companion" src="' + COMPANION[kind] + '" alt=""><p>' + html + '</p>';
  }
  function setStatus(text, done) {
    status.classList.toggle('done', !!done);
    status.lastElementChild.textContent = text;
  }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function finish() {
    spans.forEach(function (s, i) { s.className = i === hardIdx ? 'ok was' : 'ok'; });
    setStatus('Done', true);
    say('done', '<b>26 of 27 words right first time.</b><br>Next lesson: more practice with the “str” blend.');
  }

  async function play() {
    var me = ++run;
    spans.forEach(function (s) { s.className = ''; });
    setStatus('Listening');
    say('listen', 'Read the story out loud. I’ll follow along.');
    if (reduce) { finish(); return; }
    await sleep(900);
    for (var i = 0; i < spans.length; i++) {
      if (me !== run) return;
      spans[i].className = 'cur';
      await sleep(i === hardIdx ? 700 : 330);
      if (me !== run) return;
      if (i === hardIdx) {
        spans[i].className = 'retry';
        setStatus('Try again');
        say('help', 'So close! Try it in parts:<span class="parts">str · <b>ea</b> · m</span>');
        await sleep(2600);
        if (me !== run) return;
        setStatus('Listening');
        say('listen', 'That’s it: <b>stream</b>. Keep going!');
      }
      spans[i].className = 'ok';
    }
    await sleep(300);
    if (me === run) finish();
  }
  replay.addEventListener('click', play);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(play); else play();

  /* ---------- A class of 30, two show signs ---------- */
  var cls = document.querySelector('.class30');
  var dots = '';
  for (var d = 0; d < 30; d++) dots += '<i' + (d === 7 || d === 22 ? ' class="sign"' : '') + '></i>';
  cls.innerHTML = dots;

  /* ---------- Skill tabs: the real lesson screen on the right ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var frame = document.getElementById('skillframe');
  var link = document.getElementById('skilllink');
  var open = document.getElementById('skillopen');
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
    });
    var src = tab.getAttribute('data-src'), label = tab.getAttribute('data-label');
    frame.src = src + '?embed';
    frame.title = 'Preview of ' + label;
    link.href = open.href = src;
    open.textContent = 'Open ' + label;
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var n = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (e.key === 'Home') n = -i; if (e.key === 'End') n = tabs.length - 1 - i;
      if (n === undefined) return;
      e.preventDefault();
      select(tabs[(i + n + tabs.length) % tabs.length], true);
    });
  });

  /* ---------- Pricing: schools or families ---------- */
  var segs = Array.prototype.slice.call(document.querySelectorAll('.seg [role="tab"]'));
  function pick(btn, focus) {
    segs.forEach(function (b) {
      var on = b === btn;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) btn.focus();
  }
  segs.forEach(function (b, i) {
    b.addEventListener('click', function () { pick(b); });
    b.addEventListener('keydown', function (e) {
      var n = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      pick(segs[(i + n + segs.length) % segs.length], true);
    });
  });

  /* ---------- Parent report: English or Bangla ---------- */
  var langBtns = document.querySelectorAll('[data-lang]');
  langBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-lang');
      langBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      document.querySelectorAll('[data-report]').forEach(function (r) { r.hidden = r.getAttribute('data-report') !== lang; });
    });
  });
})();
