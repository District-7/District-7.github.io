(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme ---------- */

  var toggle = document.getElementById('themeToggle');
  var themeIcon = toggle ? toggle.querySelector('.theme-icon') : null;

  function applyTheme(light) {
    document.body.classList.toggle('light', light);
    if (themeIcon) themeIcon.textContent = light ? '夜' : '昼';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#f3f1ea' : '#0a0c11');
  }

  var savedTheme = null;
  try { savedTheme = localStorage.getItem('d7-theme'); } catch (e) { savedTheme = null; }
  applyTheme(savedTheme === 'light');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = !document.body.classList.contains('light');
      applyTheme(next);
      try { localStorage.setItem('d7-theme', next ? 'light' : 'dark'); } catch (e) {}
    });
  }

  /* ---------- Typewriter ---------- */

  var typeEl = document.getElementById('typewriter');
  var phrases = [
    '「不幸だ——」',
    'console.log("不幸だ");',
    '「这个 bug，就由我的右手来删掉。」',
    '「代码能跑，就别动它。」'
  ];

  if (typeEl) {
    if (reduceMotion) {
      typeEl.textContent = phrases[0];
    } else {
      var phraseIndex = 0;
      var charIndex = 0;
      var deleting = false;

      var tick = function () {
        var phrase = phrases[phraseIndex];
        if (!deleting) {
          charIndex += 1;
          typeEl.textContent = phrase.slice(0, charIndex);
          if (charIndex >= phrase.length) {
            deleting = true;
            setTimeout(tick, 2200);
            return;
          }
          setTimeout(tick, 92);
        } else {
          charIndex -= 1;
          typeEl.textContent = phrase.slice(0, charIndex);
          if (charIndex <= 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(tick, 420);
            return;
          }
          setTimeout(tick, 34);
        }
      };
      setTimeout(tick, 600);
    }
  }

  /* ---------- Count-up stats ---------- */

  var counters = document.querySelectorAll('[data-count]');
  var animateNumber = function (el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = (String(target).split('.')[1] || '').length;
    var start = performance.now();
    var duration = 1400;

    var step = function (now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = target * eased;
      el.textContent = decimals ? value.toFixed(decimals) : String(Math.round(value));
      if (progress < 1) requestAnimationFrame(step);
    };

    if (reduceMotion) {
      el.textContent = decimals ? target.toFixed(decimals) : String(target);
    } else {
      requestAnimationFrame(step);
    }
  };

  if ('IntersectionObserver' in window) {
    var numObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateNumber(entry.target);
          numObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { numObserver.observe(el); });
  } else {
    counters.forEach(animateNumber);
  }

  /* ---------- Post filtering ---------- */

  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var emptyNote = document.getElementById('emptyNote');

  function applyFilter(tag) {
    var visible = 0;
    cards.forEach(function (card) {
      var match = tag === 'all' || card.getAttribute('data-tag') === tag;
      card.classList.toggle('is-hidden', !match);
      if (match) visible += 1;
    });
    filterButtons.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-filter') === tag);
    });
    if (emptyNote) emptyNote.hidden = visible !== 0;
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  document.querySelectorAll('[data-filter-jump]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var tag = btn.getAttribute('data-filter-jump');
      applyFilter(tag);
      var posts = document.getElementById('posts');
      if (posts) posts.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  /* ---------- Reader modal ---------- */

  var lastFocused = null;

  function isReaderHash(hash) {
    return /^#post-[0-9]+$/.test(hash || '');
  }

  function syncReader() {
    var open = isReaderHash(window.location.hash);
    document.body.classList.toggle('reader-open', open);
    if (open) {
      var panel = document.querySelector(window.location.hash + ' .reader-close');
      if (panel) {
        window.setTimeout(function () { panel.focus({ preventScroll: true }); }, 60);
      }
    } else if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus({ preventScroll: true });
      lastFocused = null;
    }
  }

  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('click', function () { lastFocused = card; });
  });

  window.addEventListener('hashchange', syncReader);
  syncReader();

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isReaderHash(window.location.hash)) {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        syncReader();
      } else {
        window.location.hash = '';
      }
    }
  });

  /* ---------- Scroll reveal ---------- */

  var revealTargets = Array.prototype.slice.call(document.querySelectorAll('.card, .profile, .about-main, .tag-cloud'));
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Daily misfortune counter ---------- */

  var countEl = document.getElementById('misfortuneCount');
  if (countEl) {
    var now = new Date();
    var dayKey = 'd7-misfortune-' + now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
    var count = 1;
    try {
      var stored = parseInt(localStorage.getItem(dayKey), 10);
      count = isNaN(stored) ? 1 : stored + 1;
      localStorage.setItem(dayKey, String(count));
    } catch (e) { count = 1; }
    countEl.textContent = String(count);
  }

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Hero sparks ---------- */

  var canvas = document.getElementById('sparks');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var width = 0;
  var height = 0;
  var particles = [];
  var bolts = [];
  var running = true;
  var frame = 0;

  function resize() {
    var rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function seed() {
    particles = [];
    var total = Math.max(18, Math.round(width / 34));
    for (var i = 0; i < total; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 1.7,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.12 - Math.random() * 0.35,
        a: 0.15 + Math.random() * 0.5,
        red: Math.random() < 0.12,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, width, height);
    for (var i = 0; i < particles.length; i += 1) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.phase += 0.02;
      if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      var alpha = p.a * (0.55 + 0.45 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.red
        ? 'rgba(255, 77, 109, ' + alpha.toFixed(3) + ')'
        : 'rgba(120, 178, 255, ' + alpha.toFixed(3) + ')';
      ctx.fill();
    }

    for (var b = bolts.length - 1; b >= 0; b -= 1) {
      var bolt = bolts[b];
      bolt.life -= 1;
      if (bolt.life <= 0) { bolts.splice(b, 1); continue; }
      ctx.beginPath();
      ctx.moveTo(bolt.points[0][0], bolt.points[0][1]);
      for (var k = 1; k < bolt.points.length; k += 1) {
        ctx.lineTo(bolt.points[k][0], bolt.points[k][1]);
      }
      ctx.strokeStyle = 'rgba(255, 77, 109, ' + (bolt.life / 18 * 0.35).toFixed(3) + ')';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function spawnBolt() {
    var startX = Math.random() * width;
    var startY = Math.random() * height * 0.8;
    var points = [[startX, startY]];
    var x = startX;
    var y = startY;
    var segments = 4 + Math.floor(Math.random() * 4);
    for (var i = 0; i < segments; i += 1) {
      x += (Math.random() - 0.5) * 70;
      y += 20 + Math.random() * 40;
      points.push([x, y]);
    }
    bolts.push({ points: points, life: 18 });
  }

  function loop() {
    if (!running) return;
    frame += 1;
    drawParticles();
    if (!reduceMotion && frame % 110 === 0 && Math.random() < 0.65) spawnBolt();
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();

  if ('IntersectionObserver' in window) {
    var heroObserver = new IntersectionObserver(function (entries) {
      running = entries[0].isIntersecting && !reduceMotion;
      if (running) requestAnimationFrame(loop);
    }, { threshold: 0.02 });
    heroObserver.observe(canvas);
  }

  if (reduceMotion) {
    drawParticles();
  } else {
    requestAnimationFrame(loop);
  }
})();
