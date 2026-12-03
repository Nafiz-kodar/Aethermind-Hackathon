/* Static-mockup helpers: icons, shared shell, screen nav, fit-to-window. No backend, no AI. */
(function () {
  var ICONS = {
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
    speaker: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    quiz: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    grip: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    sparkle: '<path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/>',
    settings: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    credit: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.4-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.6 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1.1 0-2-.5-2.5-1.5"/><path d="M12 6.5V8"/><path d="M12 16v1.5"/>',
    lock: '<rect width="16" height="11" x="4" y="11" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
    play: '<path d="m7 4 13 8-13 8z"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14"/><path d="M15 6v14"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
    star: 'STAR'
  };
  var STAR = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  function icon(name) {
    if (name === 'star') return STAR;
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  window.icon = icon;

  var SCREENS = [
    ['01', '01-create-classroom.html', 'Teacher · Create classroom'],
    ['01b', '01b-curriculum.html', 'Teacher · Curriculum map'],
    ['02', '02-lesson-library.html', 'Teacher · Lesson library'],
    ['03', '03-assign-term-check.html', 'Teacher · Assign + re-check'],
    ['04', '04-child-home.html', 'Child · Home'],
    ['05a', '05a-child-read.html', 'Child · Read'],
    ['05b', '05b-child-write.html', 'Child · Write'],
    ['05c', '05c-child-listen.html', 'Child · Listen'],
    ['05d', '05d-child-speak.html', 'Child · Speak'],
    ['05e', '05e-child-g1-sounds.html', 'Child · Grade 1 sound game'],
    ['06', '06-personalisation.html', 'Teacher · Two versions'],
    ['07', '07-teacher-insights.html', 'Teacher · Insights'],
    ['08', '08-parent-portal.html', 'Parent · Weekly report'],
    ['09', '09-plans.html', 'Plans · Playbook + free']
  ];
  window.SCREENS = SCREENS;

  function sidebar(el) {
    var active = el.getAttribute('data-active');
    var items = [['Classes', 'users'], ['Curriculum', 'map'], ['Library', 'book'], ['Assigned', 'copy'], ['Insights', 'chart'], ['Term check', 'clipboard'], ['Plan', 'credit']];
    var html = '<div class="logo"><img class="mark" src="../assets/companion-happy.svg" alt="">Learnora</div>';
    items.forEach(function (it) {
      html += '<div class="nav-item' + (it[0] === active ? ' active' : '') + '">' + icon(it[1]) + it[0] + '</div>';
    });
    html += '<div class="plan-pill">' + icon('credit') + '<span><b>Playbook+</b><br>212 of 300 students</span></div>';
    html += '<div class="profile"><div class="avatar">NS</div><div class="col gap-2xs"><span class="t-label-m">Ms Nusrat</span><span class="t-body-s c-3">Sunflower School, Mirpur</span></div></div>';
    el.innerHTML = html;
  }

  function stageBar() {
    var id = document.body.getAttribute('data-screen');
    if (!id) return;
    var idx = SCREENS.findIndex(function (s) { return s[0] === id; });
    var bar = document.createElement('header');
    bar.className = 'stage-bar';
    var nav = SCREENS.map(function (s) { return '<a href="' + s[1] + '"' + (s[0] === id ? ' class="on"' : '') + '>' + s[0] + '</a>'; }).join('');
    bar.innerHTML = '<a href="../index.html">' + icon('back') + ' Learnora home</a>' +
      '<span class="title">' + id + ' · ' + SCREENS[idx][2] + '</span><span class="spacer"></span><nav>' + nav + '</nav>';
    document.body.insertBefore(bar, document.body.firstChild);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' && idx < SCREENS.length - 1) location.href = SCREENS[idx + 1][1];
      if (e.key === 'ArrowLeft' && idx > 0) location.href = SCREENS[idx - 1][1];
    });
  }

  function fit() {
    var f = document.querySelector('.fit');
    if (!f) return;
    f.style.zoom = 1;
    var embed = document.body.classList.contains('embed');
    var availW = window.innerWidth - (embed ? 32 : 48);
    var availH = embed ? window.innerHeight - 32 : Infinity;
    var z = Math.min(1, availW / f.scrollWidth, availH / f.scrollHeight);
    f.style.zoom = z;
  }

  if (/[?&]embed\b/.test(location.search)) document.body.classList.add('embed');
  document.querySelectorAll('[data-icon]').forEach(function (el) { el.outerHTML = icon(el.getAttribute('data-icon')); });
  document.querySelectorAll('.sidebar[data-active]').forEach(sidebar);
  stageBar();
  fit();
  window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
