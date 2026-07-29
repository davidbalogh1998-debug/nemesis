/* ==========================================================================
   Granivel — weboldal logika
   Sima JavaScript, keretrendszer és build-lépés nélkül.
   ========================================================================== */
(function () {
  'use strict';

  var $  = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  var reduced = window.matchMedia &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ konfiguráció */
  function cfg() {
    var c = window.GRANIVEL_CONFIG || {};
    return {
      email:     c.email || ['kapcsolat', 'granivel.hu'].join('@'),
      phone:     (c.phone || '').trim(),
      endpoint:  c.formEndpoint || '',
      accessKey: c.web3formsKey || ''
    };
  }

  /* ================================================================ betöltő */
  var loader = $('#gv-loader');
  var loaderTimer = null;

  function skipLoader() {
    if (loaderTimer) { clearTimeout(loaderTimer); loaderTimer = null; }
    if (!loader || loader.dataset.gone) return;
    loader.dataset.gone = '1';
    loader.style.opacity = '0';
    loader.style.visibility = 'hidden';
    setTimeout(function () { if (loader) loader.style.display = 'none'; }, 1000);
  }

  if (loader) loaderTimer = setTimeout(skipLoader, 2900);

  /* ============================================================== mobilmenü */
  function setMenu(open) {
    document.body.classList.toggle('gv-menu-open', !!open);
    var burger = $('#gv-burger');
    if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function toggleMenu() { setMenu(!document.body.classList.contains('gv-menu-open')); }
  function closeMenu()  { setMenu(false); }

  // Ha az ablak asztali méretre nő, a menü zárul
  window.addEventListener('resize', function () {
    if (window.innerWidth > 940) closeMenu();
  });

  // Escape zárja a menüt
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* =========================================================== fejléc / scroll */
  var nav = $('#gv-nav');

  function onScroll() {
    if (nav) {
      var on = window.scrollY > 60;
      nav.style.background = on ? 'rgba(8,8,10,.86)' : 'transparent';
      nav.style.backdropFilter = on ? 'blur(14px)' : 'none';
      nav.style.webkitBackdropFilter = on ? 'blur(14px)' : 'none';
      nav.style.borderBottomColor = on ? 'rgba(239,231,219,.09)' : 'transparent';
    }
    updateProcess();
  }

  /* ======================================================= folyamat-idővonal */
  var processSec = $('#gv-process') || $('#folyamat');
  var progressBar = $('#gv-progress');

  function updateProcess() {
    if (!processSec || !progressBar) return;
    var steps = $$('[data-step]', processSec);
    if (!steps.length) return;
    var first = steps[0].getBoundingClientRect();
    var last  = steps[steps.length - 1].getBoundingClientRect();
    var total = (last.top + 20) - first.top;
    var mid   = window.innerHeight * 0.55;
    var p = Math.max(0, Math.min(1, (mid - first.top) / (total || 1)));
    progressBar.style.height = (p * 100) + '%';
    steps.forEach(function (st) {
      var dot = st.querySelector('[data-dot]');
      if (!dot) return;
      var on = st.getBoundingClientRect().top < mid;
      dot.style.background = on ? '#e2bd7f' : '#0e0d0f';
      dot.style.boxShadow  = on ? '0 0 0 5px rgba(182,130,53,.14)' : 'none';
    });
  }

  /* ============================================== görgetéses megjelenés (reveal) */
  function initReveal() {
    if (reduced || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('gv-reveal-ready');

    var items = $$('[data-reveal]');
    items.forEach(function (el, i) {
      el.style.transitionDelay = ((i % 6) * 0.08) + 's';
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('gv-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px' });

    items.forEach(function (el) { io.observe(el); });

    // Biztonsági háló: ha valamiért nem indulna el a megfigyelő, 4 mp után
    // minden láthatóvá válik, hogy tartalom soha ne maradjon rejtve.
    setTimeout(function () {
      $$('[data-reveal]:not(.gv-in)').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) el.classList.add('gv-in');
      });
    }, 4000);
  }

  /* ================================================= 3D hero háttér (canvas) */
  var canvas = $('#gv-canvas');
  var ctx = null, cw = 0, ch = 0, pts = null, raf = null;
  var mx = 0, my = 0, tmx = 0, tmy = 0, scrollN = 0;

  function sizeCanvas() {
    if (!canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    canvas.width  = r.width * dpr;
    canvas.height = r.height * dpr;
    ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cw = r.width;
    ch = r.height;
  }

  function initCanvas() {
    if (!canvas) return;
    sizeCanvas();
    if (!ctx) return;

    var N = 150;
    pts = [];
    for (var i = 0; i < N; i++) {
      pts.push({
        a: Math.random() * Math.PI * 2,
        b: Math.random() * Math.PI * 2,
        r: 0.55 + Math.random() * 0.45,
        s: 0.0009 + Math.random() * 0.0018
      });
    }

    window.addEventListener('mousemove', function (e) {
      tmx = (e.clientX / window.innerWidth - .5) * 2;
      tmy = (e.clientY / window.innerHeight - .5) * 2;
    }, { passive: true });

    function loop(t) {
      if (!ctx) return;
      mx += (tmx - mx) * .04;
      my += (tmy - my) * .04;
      scrollN = Math.min(1, window.scrollY / (window.innerHeight || 1));
      ctx.clearRect(0, 0, cw, ch);

      var cx = cw * 0.72, cy = ch * 0.48;
      var R = Math.min(cw, ch) * (0.30 - scrollN * 0.07);
      var rotY = mx * 0.5 + t * 0.00006, rotX = my * 0.35;
      var proj = [];

      for (var k = 0; k < pts.length; k++) {
        var p = pts[k];
        p.a += p.s;
        var sa = Math.sin(p.b);
        var x0 = Math.cos(p.a) * sa, y0 = Math.cos(p.b), z0 = Math.sin(p.a) * sa;
        var x = x0 * Math.cos(rotY) + z0 * Math.sin(rotY);
        var z = -x0 * Math.sin(rotY) + z0 * Math.cos(rotY);
        var y = y0 * Math.cos(rotX) - z * Math.sin(rotX);
        z = y0 * Math.sin(rotX) + z * Math.cos(rotX);
        var persp = 1 / (1.9 - z * .55);
        proj.push({
          x: cx + x * R * p.r * persp * 2.2,
          y: cy + y * R * p.r * persp * 2.2,
          z: z, persp: persp
        });
      }

      for (var i2 = 0; i2 < proj.length; i2++) {
        for (var j = i2 + 1; j < proj.length; j++) {
          var dx = proj[i2].x - proj[j].x, dy = proj[i2].y - proj[j].y;
          var d2 = dx * dx + dy * dy;
          if (d2 < 8200) {
            var al = (1 - d2 / 8200) * .30 * (0.45 + proj[i2].persp * .5) * (1 - scrollN * .8);
            ctx.strokeStyle = 'rgba(182,130,53,' + al.toFixed(3) + ')';
            ctx.lineWidth = .6;
            ctx.beginPath();
            ctx.moveTo(proj[i2].x, proj[i2].y);
            ctx.lineTo(proj[j].x, proj[j].y);
            ctx.stroke();
          }
        }
      }

      for (var m = 0; m < proj.length; m++) {
        var pp = proj[m];
        var a2 = (0.25 + pp.persp * .7) * (1 - scrollN * .8);
        ctx.fillStyle = 'rgba(239,231,219,' + Math.min(.85, a2).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(pp.x, pp.y, .9 + pp.persp, 0, 6.2832);
        ctx.fill();
      }

      raf = requestAnimationFrame(loop);
    }

    raf = requestAnimationFrame(loop);
  }

  // Csak egyszer indul el, és csak ha van elég hely hozzá.
  function maybeStartCanvas() {
    if (reduced || raf || !canvas) return;
    if (window.innerWidth <= 720) return;
    initCanvas();
  }

  /* ============================================== csomag- és extraválasztás */
  var form = $('#gv-form');

  function flash(el) {
    if (!el) return;
    var prev = el.style.boxShadow;
    el.style.transition = 'box-shadow .5s';
    el.style.boxShadow = '0 0 0 2px rgba(182,130,53,.5)';
    setTimeout(function () { el.style.boxShadow = prev || 'none'; }, 1600);
  }

  function goToForm() {
    var t = document.getElementById('kapcsolat');
    if (!t) return;
    window.scrollTo({
      top: t.getBoundingClientRect().top + window.scrollY - 70,
      behavior: reduced ? 'auto' : 'smooth'
    });
  }

  function pickPackage(btn) {
    var val = btn.getAttribute('data-package');
    if (form) {
      var r = form.querySelector('input[name="csomag"][value="' + val + '"]');
      if (r) r.checked = true;
      flash(form.querySelector('fieldset'));
    }
    goToForm();
  }

  function pickExtra(btn) {
    var val = btn.getAttribute('data-extra');
    if (form) {
      var c = form.querySelector('input[name="extra"][value="' + val + '"]');
      if (c) { c.checked = true; flash(c.closest('label')); }
    }
    goToForm();
  }

  /* ============================================================ űrlapküldés */
  var statusEl = $('#gv-status');
  var submitBtn = $('#gv-submit');

  function setStatus(msg, tone) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.style.color = tone === 'error' ? '#e08a72'
                         : tone === 'ok'    ? '#9fc48b'
                         : 'rgba(239,231,219,.6)';
  }

  function submitForm(e) {
    e.preventDefault();
    if (!form) return;

    var data = new FormData(form);

    // Egyszerű botcsapda: ha ki van töltve, csendben eldobjuk.
    if ((data.get('botcheck') || '').toString().trim() !== '') return;

    var nev = (data.get('nev') || '').toString().trim();
    var email = (data.get('email') || '').toString().trim();
    var gdpr = form.querySelector('input[name="gdpr"]');

    if (!nev) { setStatus('Kérlek, add meg a neved.', 'error'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setStatus('Kérlek, adj meg egy érvényes e-mail-címet.', 'error');
      return;
    }
    if (gdpr && !gdpr.checked) {
      setStatus('Az elküldéshez szükséges az adatkezelési hozzájárulás.', 'error');
      return;
    }

    var c = cfg();
    var payload = {
      subject:     'Új érdeklődés — granivel.hu',
      from_name:   'Granivel weboldal',
      nev:         nev,
      vallalkozas: data.get('vallalkozas') || '',
      email:       email,
      telefon:     data.get('telefon') || '',
      weboldal:    data.get('weboldal') || '',
      tevekenyseg: data.get('tevekenyseg') || '',
      csomag:      data.get('csomag') || 'Nincs megadva',
      extrak:      data.getAll('extra').join(', ') || 'Nincs',
      uzenet:      data.get('uzenet') || ''
    };

    // Ha nincs bekötve küldési mód, a levelezőprogramot nyitjuk meg.
    if (!c.accessKey && !c.endpoint) {
      var body = Object.keys(payload)
        .filter(function (k) { return k !== 'subject' && k !== 'from_name'; })
        .map(function (k) { return k + ': ' + payload[k]; })
        .join('\n');
      window.location.href = 'mailto:' + c.email +
        '?subject=' + encodeURIComponent('Érdeklődés — Granivel') +
        '&body=' + encodeURIComponent(body);
      setStatus('A küldés még nincs bekötve (config.js) — megnyitottuk a levelezőprogramot az adataiddal.', 'ok');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.style.opacity = '.55';
      submitBtn.textContent = 'Küldés folyamatban…';
    }
    setStatus('Küldés folyamatban…');

    var url = c.endpoint || 'https://api.web3forms.com/submit';
    var sendBody = c.accessKey
      ? Object.assign({ access_key: c.accessKey }, payload)
      : payload;

    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(sendBody)
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      form.reset();
      setStatus('Köszönjük! Hamarosan felvesszük Önnel a kapcsolatot.', 'ok');
    }).catch(function () {
      setStatus('Az elküldés nem sikerült. Kérlek, próbáld újra, vagy írj közvetlenül e-mailben.', 'error');
    }).then(function () {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.textContent = 'Elküldöm az érdeklődést';
      }
    });
  }

  /* =============================================== e-mail / telefon gombok */
  function setupContactLinks() {
    var c = cfg();

    var mail = $('#gv-mail');
    if (mail) {
      mail.href = 'mailto:' + c.email +
                  '?subject=' + encodeURIComponent('Érdeklődés — Granivel');
    }

    var phone = $('#gv-phone');
    if (phone) {
      if (c.phone) {
        phone.href = 'tel:' + c.phone.replace(/[^\d+]/g, '');
        phone.textContent = c.phone;
        phone.hidden = false;
        phone.style.display = 'inline-flex';
      } else {
        phone.hidden = true;
        phone.style.display = 'none';
      }
    }

    // Impresszum / adatkezelés oldalak kitöltése, ha ott vagyunk
    $$('[data-gv-config]').forEach(function (el) {
      var key = el.getAttribute('data-gv-config');
      var val = key === 'email' ? c.email : key === 'phone' ? c.phone : '';
      if (!val) return;
      if (el.tagName === 'A') {
        el.href = (key === 'email' ? 'mailto:' : 'tel:') +
                  (key === 'phone' ? val.replace(/[^\d+]/g, '') : val);
      }
      el.textContent = val;
    });
  }

  /* ============================================ demóelőnézetek pontos méretezése
     Az előnézetek egy 1440x1180 (illetve 390x780) képpontos iframe-et
     kicsinyítenek le. Fix nagyítási arány mellett a keret szélessége és az
     iframe kirajzolt szélessége nem esik egybe minden képernyőméreten, és a
     különbség csíkként látszik. Ezért a nagyítást a keret tényleges
     méretéből számoljuk, és gondoskodunk róla, hogy az iframe függőlegesen
     is teljesen kitöltse a keretet.                                          */
  function fitPreviews() {
    $$('[data-preview]').forEach(function (box) {
      var iframe = box.querySelector('iframe');
      if (!iframe) return;

      var base = (box.getAttribute('data-preview') || '').split('x');
      var baseW = parseInt(base[0], 10);
      var baseH = parseInt(base[1], 10);
      if (!baseW || !baseH) return;

      var boxW = box.clientWidth;
      var boxH = box.clientHeight;
      if (!boxW || !boxH) return;

      var scale = boxW / baseW;

      // Ha a lekicsinyített magasság nem érné el a keret alját, megnyújtjuk az
      // iframe-et, hogy alul se maradjon üres sáv.
      var neededH = Math.max(baseH, Math.ceil(boxH / scale));

      iframe.style.width = baseW + 'px';
      iframe.style.height = neededH + 'px';
      iframe.style.transform = 'scale(' + scale + ')';
      iframe.style.transformOrigin = 'top left';
    });
  }

  // Az iframe-ek lusta betöltésűek: amint egy betölt, újraszámolunk.
  function watchPreviews() {
    $$('[data-preview] iframe').forEach(function (f) {
      f.addEventListener('load', fitPreviews);
    });
  }

  /* ============================================ demóelőnézetek élettartama
     Munkánként két teljes, animált aloldal töltődik be előnézetként (asztali
     és mobil). Ha több is fut egyszerre, az a párhuzamos iframe-eken mobilon
     memóriatúlterheléshez és az oldal újratöltődéséhez vezethet görgetés
     közben. Ezért mindig csak annak a munkának a két iframe-je van
     bekapcsolva, amelyik éppen a leginkább látszik — a többi kikapcsolva
     várakozik. A megjelenés emiatt nem változik, csak egyszerre legfeljebb
     egy munka (két iframe) fut. */
  function manageDemoPreviews() {
    if (!('IntersectionObserver' in window)) return;
    var frames = $$('[data-preview] iframe');
    if (!frames.length) return;

    frames.forEach(function (f) {
      f.dataset.gvSrc = f.getAttribute('src') || '';
      f.removeAttribute('src');
    });

    var articles = $$('article').filter(function (a) {
      return !!a.querySelector('[data-preview]');
    });
    if (!articles.length) return;

    var ratio = articles.map(function () { return 0; });
    articles.forEach(function (a, i) { a.__gvIdx = i; });

    function applyActive() {
      var best = -1, bestRatio = 0;
      for (var i = 0; i < ratio.length; i++) {
        if (ratio[i] > bestRatio) { bestRatio = ratio[i]; best = i; }
      }
      var activeArticle = best >= 0 ? articles[best] : null;

      frames.forEach(function (f) {
        var art = f.closest('article');
        var shouldLoad = art === activeArticle;
        var hasSrc = !!f.getAttribute('src');
        if (shouldLoad && !hasSrc && f.dataset.gvSrc) f.setAttribute('src', f.dataset.gvSrc);
        if (!shouldLoad && hasSrc) f.removeAttribute('src');
      });
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        ratio[entry.target.__gvIdx] = entry.isIntersecting ? entry.intersectionRatio : 0;
      });
      applyActive();
    }, { threshold: [0, .15, .3, .5, .75, 1] });

    articles.forEach(function (a) { io.observe(a); });
  }

  /* ================================================== alapítói kép fallback */
  function setupFounderImage() {
    // Több portré is lehet: minden [data-gv-portrait] képhez tartozik egy
    // azonos azonosítójú helyőrző. Ha a kép hiányzik vagy sérült, a helyőrző
    // veszi át a helyét — üres képkeret soha nem jelenik meg.
    $$('[data-gv-portrait]').forEach(function (img) {
      var ph = document.getElementById(img.getAttribute('data-gv-portrait'));
      if (!ph) return;

      function showPlaceholder() {
        img.style.display = 'none';
        ph.style.display = 'flex';
      }
      img.addEventListener('error', showPlaceholder);
      if (img.complete && img.naturalWidth === 0) showPlaceholder();
    });
  }

  /* ================================================================ indítás */
  function init() {
    // Eseménydelegálás minden data-gv-action gombra
    document.addEventListener('click', function (e) {
      var el = e.target.closest ? e.target.closest('[data-gv-action]') : null;
      if (!el) return;
      switch (el.getAttribute('data-gv-action')) {
        case 'skip-loader':  skipLoader(); break;
        case 'toggle-menu':  toggleMenu(); break;
        case 'close-menu':   closeMenu(); break;
        case 'pick-package': pickPackage(el); break;
        case 'pick-extra':   pickExtra(el); break;
      }
    });

    if (form) form.addEventListener('submit', submitForm);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      sizeCanvas();
      updateProcess();
      fitPreviews();
      // Ha az ablak közben átlépi a 720 képpontos határt, a hero háttér eddig
      // csak akkor futott, ha már betöltéskor is elég széles volt az ablak.
      maybeStartCanvas();
    });

    onScroll();
    initReveal();
    setupContactLinks();
    setupFounderImage();
    updateProcess();
    fitPreviews();
    watchPreviews();
    manageDemoPreviews();
    // A betűtípusok betöltése után a keretek mérete még változhat.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPreviews);
    window.addEventListener('load', fitPreviews);

    maybeStartCanvas();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
