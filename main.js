// The Crafty Cookie concept site
(function () {
  // mobile nav
  var t = document.querySelector('.menutoggle');
  var nav = document.getElementById('navmain');
  if (t && nav) {
    t.addEventListener('click', function () {
      var on = nav.classList.toggle('on');
      t.setAttribute('aria-expanded', on ? 'true' : 'false');
      t.textContent = on ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && window.innerWidth <= 720) {
        nav.classList.remove('on'); t.textContent = 'Menu'; t.setAttribute('aria-expanded','false');
      }
    });
  }

  // reveal on scroll
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
  // safety: never leave a section hidden if the observer misses it
  setTimeout(function () {
    items.forEach(function (el) { el.classList.add('in'); });
  }, 2500);

  // lightbox
  var lb = document.getElementById('lb');
  if (lb) {
    var big = lb.querySelector('img');
    var buttons = Array.prototype.slice.call(document.querySelectorAll('#gal button'));
    var i = 0;
    function show(n) {
      i = (n + buttons.length) % buttons.length;
      var b = buttons[i];
      big.src = b.getAttribute('data-full');
      var inner = b.querySelector('img');
      big.alt = inner ? inner.alt : 'Photo from The Crafty Cookie';
      lb.classList.add('on');
    }
    function close() { lb.classList.remove('on'); big.removeAttribute('src'); }
    buttons.forEach(function (b, n) { b.addEventListener('click', function () { show(n); }); });
    lb.querySelector('.x').addEventListener('click', close);
    lb.querySelector('.p').addEventListener('click', function (e) { e.stopPropagation(); show(i - 1); });
    lb.querySelector('.n').addEventListener('click', function (e) { e.stopPropagation(); show(i + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('on')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'ArrowRight') show(i + 1);
    });
  }

  // menu board: hover peek + tap to reveal photo
  var peek = null;
  document.querySelectorAll('.item').forEach(function (it) {
    var src = it.getAttribute('data-img');
    if (!src) return;
    it.addEventListener('mouseenter', function () {
      if (window.matchMedia('(hover:none)').matches) return;
      if (!peek) { peek = document.createElement('img'); peek.className = 'peek'; peek.alt = ''; document.body.appendChild(peek); }
      peek.src = src; peek.style.opacity = '1';
    });
    it.addEventListener('mousemove', function (e) {
      if (!peek) return;
      peek.style.left = Math.min(window.innerWidth - 200, e.clientX + 24) + 'px';
      peek.style.top = (e.clientY + window.scrollY - 90) + 'px';
    });
    it.addEventListener('mouseleave', function () { if (peek) peek.style.opacity = '0'; });
    it.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      if (window.matchMedia('(hover:none)').matches) it.classList.toggle('open');
    });
  });
})();
