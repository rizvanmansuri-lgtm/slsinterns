/* indexnew1.html only: scroll-driven "What We Offer" (sticky stage, one domain per scroll step; chips jump). */
(function () {
  'use strict';
  var sec = document.querySelector('.o1');
  if (!sec) return;
  var track = sec.querySelector('.o1__track'), stage = sec.querySelector('.o1__stage');
  var chips = [].slice.call(sec.querySelectorAll('.o1__chip'));
  var panels = [].slice.call(sec.querySelectorAll('.o1__panel'));
  var bar = sec.querySelector('.o1__bar i'), hint = sec.querySelector('.o1__hinttext');
  var n = panels.length, cur = -1, ticking = false;

  function setActive(i) {
    if (i === cur) return;
    cur = i;
    panels.forEach(function (p, k) {
      var on = k === i;
      p.classList.toggle('is-active', on);
      p.setAttribute('aria-hidden', on ? 'false' : 'true');
      var a = p.querySelector('a'); if (a) a.tabIndex = on ? 0 : -1;
    });
    chips.forEach(function (c, k) {
      c.classList.toggle('is-active', k === i);
      c.setAttribute('aria-selected', k === i ? 'true' : 'false');
    });
    var c = chips[i];
    if (c && c.parentNode.scrollWidth > c.parentNode.clientWidth) {
      var box = c.parentNode;
      box.scrollTo({ left: c.offsetLeft - (box.clientWidth - c.offsetWidth) / 2, behavior: 'smooth' });
    }
    if (hint) hint.textContent = i === n - 1 ? 'You made it! 🎉' : 'Keep scrolling ↓';
  }

  function range() { return Math.max(1, track.offsetHeight - stage.offsetHeight); }
  var mq = window.matchMedia('(max-width:800px)');
  function update() {
    ticking = false;
    if (mq.matches) return;
    var r = track.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, -(r.top - stage.offsetTop + 0) / range()));
    p = Math.min(1, Math.max(0, (-r.top) / range()));
    setActive(Math.min(n - 1, Math.floor(p * n)));
    if (bar) bar.style.width = (p * 100) + '%';
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  chips.forEach(function (c, i) {
    c.setAttribute('role', 'tab');
    c.addEventListener('click', function () {
      if (mq.matches) { setActive(i); return; }
      var top = track.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: top + (i + 0.5) / n * range(), behavior: 'smooth' });
    });
  });
  // Mobile: no scroll-jacking; prev/next buttons under the card
  var nav = document.createElement('div'); nav.className = 'o1__nav';
  nav.innerHTML = '<button type="button" data-d="-1">← Prev</button><span></span><button type="button" data-d="1">Next →</button>';
  sec.querySelector('.o1__panels').appendChild(nav);
  var bp = nav.querySelector('[data-d="-1"]'), bn = nav.querySelector('[data-d="1"]'), lab = nav.querySelector('span');
  function sync() { lab.textContent = (cur + 1) + ' / ' + n; bp.disabled = cur <= 0; bn.disabled = cur >= n - 1; }
  nav.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    setActive(Math.max(0, Math.min(n - 1, cur + (+b.getAttribute('data-d'))))); sync();
    var top = sec.querySelector('.o1__chips').getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top: top, behavior: 'smooth' });
  });
  chips.forEach(function (c) { c.addEventListener('click', function () { setTimeout(sync, 0); }); });
  // swipe left/right on the card (touch or mouse drag) to change domain on mobile
  var pn = sec.querySelector('.o1__panels'), sx = 0, sy = 0, down = false;
  pn.style.touchAction = 'pan-y';
  pn.addEventListener('pointerdown', function (e) { if (!mq.matches || e.target.closest('a,button')) return; down = true; sx = e.clientX; sy = e.clientY; });
  function end(e) {
    if (!down) return; down = false;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      setActive(Math.max(0, Math.min(n - 1, cur + (dx < 0 ? 1 : -1)))); sync();
      var ch = chips[cur]; if (ch && ch.scrollIntoView) ch.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
  }
  pn.addEventListener('pointerup', end); pn.addEventListener('pointercancel', function () { down = false; });
  function onMq() { if (mq.matches) { if (cur < 0) setActive(0); sync(); } else { cur = -1; update(); } }
  (mq.addEventListener ? mq.addEventListener('change', onMq) : mq.addListener(onMq));
  update(); if (mq.matches) { setActive(0); sync(); }
})();
