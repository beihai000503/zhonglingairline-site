(function () {
  'use strict';

  var root = document.documentElement;
  var themeToggle = document.getElementById('themeToggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var themeColors = { light: '#F3F3F3', dark: '#202020' };
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeMeta) themeMeta.setAttribute('content', themeColors[theme] || '#F3F3F3');
  }

  var storedTheme = null;
  try { storedTheme = localStorage.getItem('personal-site-theme'); } catch (e) {}
  applyTheme(storedTheme === 'light' || storedTheme === 'dark'
    ? storedTheme
    : (prefersDark.matches ? 'dark' : 'light'));

  prefersDark.addEventListener('change', function (event) {
    var saved = null;
    try { saved = localStorage.getItem('personal-site-theme'); } catch (e) {}
    if (!saved) applyTheme(event.matches ? 'dark' : 'light');
  });

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('personal-site-theme', next); } catch (e) {}
    });
  }

  /* ---- Navigation ---- */
  var navItems = Array.prototype.slice.call(document.querySelectorAll('.nav__item'));
  var sections = navItems.map(function (item) {
    return document.getElementById(item.getAttribute('data-target'));
  }).filter(Boolean);
  var content = document.querySelector('.content');
  var navview = document.querySelector('.navview');
  var mobileNav = window.matchMedia('(max-width: 860px)');
  var activeId = '';

  /* 移动端底部导航不再横向滚动，只在真的可滚动时才自动定位 */
  function revealActiveTab() {
    if (!mobileNav.matches || !navview) return;
    if (navview.scrollWidth <= navview.clientWidth + 4) return;
    var active = navview.querySelector('.nav__item.is-active');
    if (!active) return;
    var itemRect = active.getBoundingClientRect();
    var boxRect = navview.getBoundingClientRect();
    var pad = 18;
    if (itemRect.left < boxRect.left + pad) {
      navview.scrollBy({ left: itemRect.left - boxRect.left - pad, behavior: 'smooth' });
    } else if (itemRect.right > boxRect.right - pad) {
      navview.scrollBy({ left: itemRect.right - boxRect.right + pad, behavior: 'smooth' });
    }
  }

  function setActive(id) {
    if (id === activeId) return;
    activeId = id;
    navItems.forEach(function (item) {
      item.classList.toggle('is-active', item.getAttribute('data-target') === id);
    });
    revealActiveTab();
  }

  navItems.forEach(function (item) {
    item.addEventListener('click', function (event) {
      var id = item.getAttribute('data-target');
      var section = document.getElementById(id);
      if (!section) return;
      event.preventDefault();
      setActive(id);
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      /* 移动端不写锚点，避免下次打开直接落在别的 section */
      if (history.replaceState && !mobileNav.matches) {
        history.replaceState(null, '', '#' + id);
      }
    });
  });

  /* 桌面端由 .content 滚动，移动端由文档滚动，两种都要判断 */
  var spyTicking = false;
  function contentScrolls() {
    return !!(content && content.scrollHeight - content.clientHeight > 4);
  }
  function updateSpy() {
    spyTicking = false;
    var desktopScroller = contentScrolls();
    var line = desktopScroller
      ? content.getBoundingClientRect().top + 130
      : (mobileNav.matches ? 112 : 130);

    var currentId = sections.length ? sections[0].id : '';
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= line) currentId = section.id;
    });

    if (sections.length) {
      var top, viewH, total;
      if (desktopScroller) {
        top = content.scrollTop;
        viewH = content.clientHeight;
        total = content.scrollHeight;
      } else {
        var doc = document.scrollingElement || document.documentElement;
        top = window.pageYOffset || doc.scrollTop || 0;
        viewH = window.innerHeight;
        total = doc.scrollHeight;
      }
      // 触底时最后一个 section 的顶部永远越不过阈值线，强制激活
      if (top + viewH >= total - 8) currentId = sections[sections.length - 1].id;
    }
    if (currentId) setActive(currentId);
  }
  function requestSpy() {
    if (spyTicking) return;
    spyTicking = true;
    window.requestAnimationFrame(updateSpy);
  }
  if (content) content.addEventListener('scroll', requestSpy, { passive: true });
  window.addEventListener('scroll', requestSpy, { passive: true });
  window.addEventListener('resize', requestSpy);
  window.addEventListener('resize', revealActiveTab);
  if (mobileNav.addEventListener) mobileNav.addEventListener('change', revealActiveTab);
  /* 切换语言后文案宽度变了，重新计算高亮与横向位置 */
  document.addEventListener('langchange', requestSpy);
  document.addEventListener('langchange', revealActiveTab);
  updateSpy();
  revealActiveTab();

  /* 移动端打开即停在首页 */
  if (mobileNav.matches) {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setActive('home');
  }

  /* ---- Reveal on scroll ---- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---- Fluent reveal highlight ---- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (canHover.matches && !reduceMotion.matches) {
    Array.prototype.forEach.call(document.querySelectorAll('.card'), function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (event.clientY - rect.top) + 'px');
      });
    });
  }

  /* ---- M3 ripple（触屏） ---- */
  var coarsePointer = window.matchMedia('(pointer: coarse)');
  if (coarsePointer.matches && !reduceMotion.matches) {
    var rippleEls = document.querySelectorAll('.nav__item, .btn, .icon-btn, .contact-link');
    Array.prototype.forEach.call(rippleEls, function (el) {
      el.addEventListener('pointerdown', function (event) {
        var rect = el.getBoundingClientRect();
        var x = event.clientX - rect.left;
        var y = event.clientY - rect.top;
        var radius = Math.hypot(
          Math.max(x, rect.width - x),
          Math.max(y, rect.height - y)
        );
        var span = document.createElement('span');
        span.className = 'ripple';
        span.style.width = span.style.height = (radius * 2) + 'px';
        span.style.left = (x - radius) + 'px';
        span.style.top = (y - radius) + 'px';
        el.appendChild(span);
        window.setTimeout(function () {
          if (span.parentNode) span.parentNode.removeChild(span);
        }, 520);
      });
    });
  }

  /* ---- Copy text ---- */
  var copyBtns = document.querySelectorAll('[data-copy]');
  var toast = document.getElementById('toast');
  var toastText = document.getElementById('toastText');
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    if (toastText) toastText.textContent = message;
    toast.classList.add('is-open');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-open');
    }, 2200);
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  Array.prototype.forEach.call(copyBtns, function (button) {
    button.addEventListener('click', function () {
      var value = button.getAttribute('data-copy') || '';
      if (value === 'page') value = window.location.href;
      var message = button.getAttribute('data-toast') || ('已复制：' + value);
      var fallback = '复制失败，请手动选择复制';

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(function () {
          showToast(message);
        }).catch(function () {
          showToast(legacyCopy(value) ? message : fallback);
        });
      } else {
        showToast(legacyCopy(value) ? message : fallback);
      }
    });
  });

  /* ---------- QQ QR Lightbox ---------- */
  var qrTrigger = document.querySelector('[data-open-qr]');
  var qrLightbox = document.getElementById('qrLightbox');
  if (qrTrigger && qrLightbox) {
    function openQr() { qrLightbox.hidden = false; }
    function closeQr() { qrLightbox.hidden = true; }
    qrTrigger.addEventListener('click', openQr);
    qrLightbox.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-close-qr')) closeQr();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !qrLightbox.hidden) closeQr();
    });
  }
})();
