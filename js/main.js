(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- placeholder buttons：準備中トースト --- */
  var toast = document.getElementById('toast');
  var timer = null;
  function showToast() {
    toast.classList.add('show');
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('show'); }, 3200);
  }
  var buttons = document.querySelectorAll('.js-placeholder');
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', showToast);
  }

  /* --- fixed bar --- */
  var bar = document.querySelector('.fixed-bar');
  function onBarScroll() {
    if (window.scrollY > 140) bar.classList.add('show');
    else bar.classList.remove('show');
  }
  window.addEventListener('scroll', onBarScroll, { passive: true });
  onBarScroll();

  /* --- hamburger menu --- */
  var menuBtn = document.getElementById('menu-btn');
  var menu = document.getElementById('site-menu');
  var menuLabel = document.getElementById('menu-label');
  function setMenu(open) {
    menu.hidden = !open;
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    menuLabel.textContent = open ? '閉じる' : 'メニュー';
  }
  menuBtn.addEventListener('click', function () {
    setMenu(!menu.classList.contains('open'));
  });
  var menuLinks = menu.querySelectorAll('a');
  for (var m = 0; m < menuLinks.length; m++) {
    menuLinks[m].addEventListener('click', function () { setMenu(false); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      menuBtn.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (menu.classList.contains('open') && !e.target.closest('header.site')) {
      setMenu(false);
    }
  });

  if (reduceMotion) return;

  /* --- scroll reveal（ふわりと現れる） --- */
  var revealEls = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('anim');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* --- 理由1のスタッフ：画面にしっかり入ってから下から飛び出す --- */
  var riseEls = document.querySelectorAll('.reason--hero figure');
  if ('IntersectionObserver' in window && riseEls.length) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('up');
          rio.unobserve(e.target);
        }
      });
    }, { threshold: 0.75 });
    riseEls.forEach(function (el) { rio.observe(el); });
  }

  /* --- blob parallax（スクロールでゆっくり漂う） --- */
  var paras = Array.prototype.slice.call(document.querySelectorAll('.para[data-speed]'));
  if (paras.length) {
    var ticking = false;
    function updateParallax() {
      ticking = false;
      var vh = window.innerHeight;
      paras.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var progress = (r.top + r.height / 2 - vh / 2) * parseFloat(el.getAttribute('data-speed'));
        el.style.transform = 'translate3d(0,' + progress.toFixed(1) + 'px,0)';
      });
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(updateParallax); }
    }, { passive: true });
    window.addEventListener('resize', updateParallax);
    updateParallax();
  }
})();
