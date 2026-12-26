/* ============================
   UDRUS ACADEMY — main.js
   ============================ */

document.addEventListener('DOMContentLoaded', () => {

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ============================
  // 1. Custom Cursor
  // ============================
  const cursorDot = document.getElementById('cursorDot');
  const cursorGlow = document.getElementById('cursorGlow');

  if (cursorDot && cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    }, { passive: true });

    const animateGlow = () => {
      glowX += (mouseX - glowX) * 0.12;
      glowY += (mouseY - glowY) * 0.12;
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top = glowY + 'px';
      requestAnimationFrame(animateGlow);
    };
    animateGlow();

    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorGlow.style.width = '70px';
        cursorGlow.style.height = '70px';
      });
      el.addEventListener('mouseleave', () => {
        cursorGlow.style.width = '40px';
        cursorGlow.style.height = '40px';
      });
    });
  }

  // ============================
  // 2. Sticky Nav Scroll
  // ============================
  const nav = document.getElementById('mainNav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
  }

  // ============================
  // 3. Hamburger Menu
  // ============================
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (isOpen) {
        const firstLink = mobileMenu.querySelector('a');
        if (firstLink) firstLink.focus();
      }
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('click', e => {
      if (!nav.contains(e.target) && !mobileMenu.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && hamburger.classList.contains('open')) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        hamburger.focus();
      }

      if (e.key === 'Tab' && hamburger.classList.contains('open')) {
        const menuLinks = Array.from(mobileMenu.querySelectorAll('a'));
        const lastLink = menuLinks[menuLinks.length - 1];
        if (e.shiftKey && document.activeElement === hamburger) {
          e.preventDefault();
          lastLink.focus();
        } else if (!e.shiftKey && document.activeElement === lastLink) {
          e.preventDefault();
          hamburger.focus();
        }
      }
    });
  }

  // ============================
  // 4. IntersectionObserver — Scroll Animations
  // ============================
  const animatedEls = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .scale-in');

  if (animatedEls.length) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    animatedEls.forEach(el => observer.observe(el));
  }

  // ============================
  // 5. Kinetic Text (Hero)
  // ============================
  const kineticEl = document.getElementById('heroTitle');
  if (kineticEl) {
    const text = kineticEl.textContent;
    kineticEl.innerHTML = '';

    text.split('').forEach((char, i) => {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = char;
      span.style.animationDelay = (0.35 + i * 0.045) + 's';
      kineticEl.appendChild(span);
    });
  }

  // ============================
  // 6. Horizontal Scroll — Lessons
  // ============================
  const track = document.getElementById('lessonsTrack');
  const btnLeft = document.getElementById('lessonsLeft');
  const btnRight = document.getElementById('lessonsRight');

  if (track && btnLeft && btnRight) {
    const cardWidth = () => {
      const card = track.querySelector('.lesson-card');
      if (!card) return 344;
      return card.offsetWidth + 24;
    };

    btnRight.addEventListener('click', () => {
      track.scrollBy({ left: cardWidth(), behavior: reducedMotion ? 'auto' : 'smooth' });
    });

    btnLeft.addEventListener('click', () => {
      track.scrollBy({ left: -cardWidth(), behavior: reducedMotion ? 'auto' : 'smooth' });
    });

    let startX = 0;
    let scrollStart = 0;
    let isDragging = false;
    let hasDragged = false;

    track.addEventListener('mousedown', e => {
      isDragging = true;
      hasDragged = false;
      startX = e.pageX;
      scrollStart = track.scrollLeft;
      track.style.cursor = 'grabbing';
    });

    document.addEventListener('mousemove', e => {
      if (!isDragging) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 5) hasDragged = true;
      track.scrollLeft = scrollStart - dx;
    }, { passive: true });

    document.addEventListener('mouseup', () => {
      isDragging = false;
      track.style.cursor = '';
    });

    track.addEventListener('click', e => {
      if (hasDragged) e.preventDefault();
    }, true);
  }

  // ============================
  // 7. Archive Filter Tabs
  // ============================
  const filterTabs = document.querySelectorAll('.filter-tab');
  const archiveCards = document.querySelectorAll('.archive-full-card');

  if (filterTabs.length && archiveCards.length) {
    const cardTimers = new WeakMap();

    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-pressed', 'false'); });
        tab.classList.add('active');
        tab.setAttribute('aria-pressed', 'true');

        const filter = tab.dataset.filter;

        let visibleCount = 0;
        archiveCards.forEach(card => {
          clearTimeout(cardTimers.get(card));
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            const tid = setTimeout(() => { card.style.opacity = '1'; card.style.transform = ''; }, 10);
            cardTimers.set(card, tid);
            visibleCount++;
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
            const tid = setTimeout(() => { card.style.display = 'none'; }, 300);
            cardTimers.set(card, tid);
          }
        });

        const liveRegion = document.getElementById('filterStatus');
        if (liveRegion) {
          const suffix = visibleCount === 1 ? 'курс' : (visibleCount >= 2 && visibleCount <= 4) ? 'курса' : 'курсов';
          liveRegion.textContent = `Показано ${visibleCount} ${suffix}`;
        }
      });
    });
  }

  // ============================
  // 8. Smooth Scroll for anchor links
  // ============================
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = document.getElementById('mainNav')?.offsetHeight || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  // ============================
  // 9. Active nav link on scroll
  // ============================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a[href^="#"], .nav__mobile a[href^="#"]');

  if (sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(link => {
              link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach(section => sectionObserver.observe(section));
  }

  // ============================
  // 10. Scroll Progress Bar
  // ============================
  const scrollBar = document.getElementById('scrollProgress');
  if (scrollBar) {
    window.addEventListener('scroll', () => {
      const total = document.body.scrollHeight - window.innerHeight;
      if (total > 0) scrollBar.style.width = (window.scrollY / total * 100) + '%';
    }, { passive: true });
  }

  // ============================
  // 11. Scroll-to-top Button
  // ============================
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    const syncScrollTop = () => {
      const hidden = window.scrollY <= 400;
      scrollTopBtn.classList.toggle('visible', !hidden);
      scrollTopBtn.setAttribute('aria-hidden', hidden ? 'true' : 'false');
      scrollTopBtn.tabIndex = hidden ? -1 : 0; // скрытая кнопка не должна ловить Tab
    };
    syncScrollTop();
    window.addEventListener('scroll', syncScrollTop, { passive: true });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }

  // ============================
  // 12. Magnetic Hover — desktop only
  // ============================
  if (window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
    document.querySelectorAll('.btn, .lesson-card, .teacher-card, .archive-full-card').forEach(el => {
      el.addEventListener('mousemove', e => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
        el.style.transition = 'transform 0.1s ease-out';
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
        el.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
      });
    });
  }

  // ============================
  // 13. Split Text Reveal
  // ============================
  if (!reducedMotion) {
    document.querySelectorAll('.split-reveal').forEach(el => {
      const words = el.textContent.trim().split(' ');
      el.innerHTML = words.map((word, i) =>
        `<span style="display:inline-block;opacity:0;transform:translateY(30px);transition:opacity 0.6s cubic-bezier(0.22,1,0.36,1) ${i * 0.08}s,transform 0.6s cubic-bezier(0.22,1,0.36,1) ${i * 0.08}s">${word}</span>`
      ).join(' ');
    });

    const splitObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('span').forEach(span => {
            span.style.opacity = '1';
            span.style.transform = 'translateY(0)';
          });
          splitObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.split-reveal').forEach(el => splitObserver.observe(el));
  }

});

document.addEventListener('DOMContentLoaded', function() {
  const banner = document.getElementById('cookieBanner');
  const btn = document.getElementById('cookieAccept');
  if (!banner || !btn) return;
  if (localStorage.getItem('cookieAccepted')) {
    banner.classList.add('hidden');
  }
  btn.addEventListener('click', function() {
    localStorage.setItem('cookieAccepted', '1');
    banner.classList.add('hidden');
  });
});

// УРОКИ ПО НАПРАВЛЕНИЯМ (главная): вкладки + автопереключение
(function initDirections() {
  const root = document.querySelector('[data-directions]');
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const tablist = root.querySelector('[role="tablist"]');
  const INTERVAL = 4200;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true');
  let timer = null;
  let stopped = reduceMotion;
  let visible = false;

  function select(index, { focus = false, animate = true } = {}) {
    if (index === current) return;
    const prev = tabs[current];
    const next = tabs[index];
    prev.setAttribute('aria-selected', 'false');
    prev.tabIndex = -1;
    document.getElementById(prev.getAttribute('aria-controls')).hidden = true;
    next.setAttribute('aria-selected', 'true');
    next.tabIndex = 0;
    const panel = document.getElementById(next.getAttribute('aria-controls'));
    panel.hidden = false;
    if (animate && !reduceMotion) {
      panel.classList.remove('is-entering');
      void panel.offsetWidth;
      panel.classList.add('is-entering');
    }
    // на телефоне вкладки в горизонтальной ленте: держим активную в поле зрения
    if (tablist.scrollWidth > tablist.clientWidth) {
      tablist.scrollTo({ left: next.offsetLeft - 16, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    if (focus) next.focus();
    current = index;
  }

  function stopAuto() {
    stopped = true;
    clearInterval(timer);
    timer = null;
  }

  function syncAuto() {
    if (stopped || !visible || document.hidden) {
      clearInterval(timer);
      timer = null;
    } else if (!timer) {
      timer = setInterval(() => select((current + 1) % tabs.length), INTERVAL);
    }
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => { stopAuto(); select(i); });
    tab.addEventListener('keydown', e => {
      let to = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') to = 0;
      if (e.key === 'End') to = tabs.length - 1;
      if (to === null) return;
      e.preventDefault();
      stopAuto();
      select(to, { focus: true });
    });
  });
  // прокрутка ленты вкладок пальцем тоже считается выбором пользователя
  tablist.addEventListener('touchstart', stopAuto, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      syncAuto();
    }, { rootMargin: '0px 0px -25% 0px' }).observe(root);
  }
  document.addEventListener('visibilitychange', syncAuto);
})();

// LESSONS PAGE TABS
const lessonsPageTabs = document.querySelectorAll('#lessons-page-tabs .lessons-tab');
const lessonsPageCards = document.querySelectorAll('.lessons-page-grid .lesson-preview-card');

lessonsPageTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    lessonsPageTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    lessonsPageCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Переход с главной: lessons.html?cat=kabair#v-ID — открыть раздел и показать нужный урок
(function openLessonFromLink() {
  if (!lessonsPageTabs.length) return;
  const cat = new URLSearchParams(location.search).get('cat');
  const tab = cat && document.querySelector(`#lessons-page-tabs .lessons-tab[data-filter="${CSS.escape(cat)}"]`);
  if (tab) tab.click();
  const id = decodeURIComponent(location.hash.slice(1));
  const card = id && document.getElementById(id);
  if (!card) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // ждём раскладку сетки после фильтра, затем прокручиваем к карточке
  requestAnimationFrame(() => {
    card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    card.classList.add('is-target');
    setTimeout(() => card.classList.remove('is-target'), 2600);
  });
})();

// ЛЕНТА ОБЛОЖЕК: дублируем набор для бесшовной прокрутки, крутим только когда лента на экране
(function initCovers() {
  const root = document.querySelector('[data-covers]');
  if (!root) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tracks = Array.from(root.querySelectorAll('.covers__track'));

  function build() {
    tracks.forEach(track => {
      track.querySelectorAll('[data-clone]').forEach(el => el.remove());
      if (reduceMotion) return;
      const originals = Array.from(track.children);
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const setWidth = originals.reduce((w, li) => w + li.getBoundingClientRect().width + gap, 0);
      if (!setWidth) return;
      // копий столько, чтобы лента всегда была шире экрана на один набор
      const copies = Math.ceil(window.innerWidth / setWidth) + 1;
      for (let c = 0; c < copies; c++) {
        originals.forEach(li => {
          const clone = li.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          clone.dataset.clone = '';
          clone.querySelectorAll('a').forEach(a => { a.tabIndex = -1; });
          track.appendChild(clone);
        });
      }
      track.style.setProperty('--covers-shift', setWidth + 'px');
    });
  }

  build();
  let resizeTimer;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(build, 250); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      root.classList.toggle('is-visible', entries[0].isIntersecting);
    }).observe(root);
  } else {
    root.classList.add('is-visible');
  }
})();

// ЯНДЕКС.МЕТРИКА: цели — переходы в Telegram и на YouTube (один общий обработчик)
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a || typeof window.ym !== 'function') return;
  const href = a.getAttribute('href');
  if (/^https?:\/\/(t\.me|telegram\.me)\//i.test(href)) window.ym(113719707, 'reachGoal', 'tg_click');
  else if (/^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(href)) window.ym(113719707, 'reachGoal', 'yt_click');
});

/* ============================================================
   Прогресс прослушивания аудиоуроков: продолжить с места остановки,
   отметка «прослушано», только одно аудио играет одновременно.
   Данные хранятся только в браузере слушателя (localStorage).
   ============================================================ */
(function () {
  var audios = Array.prototype.slice.call(document.querySelectorAll('.seminar-lesson-card audio'));
  if (!audios.length) return;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var page = location.pathname.split('/').pop() || 'index.html';
  function srcOf(a) { var s = a.querySelector('source'); var u = (s && s.getAttribute('src')) || a.getAttribute('src') || ''; var i = u.indexOf('audio/'); return i >= 0 ? u.slice(i) : u; }
  function fmt(sec) { sec = Math.floor(sec); var m = Math.floor(sec / 60), s = sec % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  function cardOf(a) { return a.closest('.seminar-lesson-card'); }
  function titleOf(a) { var h = cardOf(a) && cardOf(a).querySelector('.lesson-number'); return h ? h.textContent.trim() : 'урок'; }
  function markDone(a) {
    var c = cardOf(a); if (!c || c.classList.contains('is-listened')) return;
    c.classList.add('is-listened');
    var h = c.querySelector('.seminar-lesson-card__header');
    if (h) { var t = document.createElement('span'); t.className = 'lesson-listened'; t.textContent = '✓ Прослушано'; h.appendChild(t); }
  }
  var done = 0;
  audios.forEach(function (a) {
    var src = srcOf(a), kPos = 'udrus:pos:' + src, kDone = 'udrus:done:' + src;
    if (store.get(kDone)) { markDone(a); done++; }
    var restored = false, last = 0;
    a.addEventListener('loadedmetadata', function () {
      if (restored) return; restored = true;
      var p = parseFloat(store.get(kPos) || '0');
      if (p > 10 && a.duration && p < a.duration - 20) { try { a.currentTime = p; } catch (e) {} }
    });
    a.addEventListener('play', function () {
      audios.forEach(function (o) { if (o !== a && !o.paused) o.pause(); });
      store.set('udrus:last:' + page, src);
    });
    a.addEventListener('timeupdate', function () {
      var now = Date.now(); if (now - last < 4000) return; last = now;
      if (a.currentTime > 5) store.set(kPos, String(a.currentTime));
      if (a.duration && a.currentTime / a.duration > 0.9 && !store.get(kDone)) { store.set(kDone, '1'); markDone(a); }
    });
    a.addEventListener('ended', function () { store.set(kDone, '1'); store.set(kPos, '0'); markDone(a); });
  });
  // Плашка «Продолжить» под заголовком страницы
  var lastSrc = store.get('udrus:last:' + page), hero = document.querySelector('.seminar-page-hero__inner');
  if (!hero || (!lastSrc && !done)) return;
  var box = document.createElement('div'); box.className = 'lesson-resume';
  var target = null;
  audios.forEach(function (a) { if (srcOf(a) === lastSrc) target = a; });
  if (target && !store.get('udrus:done:' + lastSrc)) {
    var pos = parseFloat(store.get('udrus:pos:' + lastSrc) || '0');
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn btn-outline lesson-resume__btn';
    btn.textContent = '▶ Продолжить: ' + (target.getAttribute('aria-label') || titleOf(target)) + (pos > 10 ? ' — с ' + fmt(pos) : '');
    btn.addEventListener('click', function () {
      var c = cardOf(target); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' });
      var pr = target.play(); if (pr && pr.catch) pr.catch(function () {});
    });
    box.appendChild(btn);
  }
  var cnt = document.createElement('span'); cnt.className = 'lesson-resume__count';
  cnt.textContent = 'Прослушано: ' + done + ' из ' + audios.length;
  box.appendChild(cnt);
  hero.appendChild(box);
})();
