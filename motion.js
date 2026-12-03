/* ==========================================================================
   ANIMAÇÕES (GSAP 3 + ScrollTrigger). Tudo aqui, nada no index.html.
   - Respeita prefers-reduced-motion (o index.html só liga as animações se o
     visitante não pediu menos movimento).
   - Anima só transform, opacity, clip-path e cor. Nenhum layout muda de tamanho.
   Para ajustar: duração (duration), distância (y), atraso entre itens (stagger),
   e o ponto da tela em que cada bloco entra (start).
   ========================================================================== */
(function () {
  var root = document.documentElement;
  clearTimeout(window.__animT);
  if (!root.classList.contains('js-anim') || !window.gsap || !window.ScrollTrigger) { root.classList.remove('js-anim'); return; }
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  var $ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var phone = function () { return window.innerWidth < 640; };
  var radius = function (el) { return getComputedStyle(el).borderTopLeftRadius || '20px'; };
  var EASE = 'power3.out', EASE_IO = 'power3.inOut';

  /* 1. Entrada do herói ---------------------------------------------------- */
  var h1 = document.querySelector('.hero h1');
  var words = [];
  if (h1) {
    var text = h1.textContent.trim().split(/\s+/);
    h1.textContent = '';
    text.forEach(function (w, i) {
      var m = document.createElement('span'), n = document.createElement('span');
      m.className = 'wm'; n.className = 'wi'; n.textContent = w; m.appendChild(n);
      h1.appendChild(m); if (i < text.length - 1) h1.appendChild(document.createTextNode(' '));
      words.push(n);
    });
    h1.style.visibility = 'visible';
  }
  var media = document.querySelector('.hero__media'), heroImg = media && media.querySelector('img');
  var R = media ? radius(media) : '20px';
  gsap.set(heroImg, { scale: 1.22 });
  gsap.set(media, { clipPath: 'inset(100% 0% 0% 0% round ' + R + ')' });
  var intro = gsap.timeline({ defaults: { ease: EASE }, delay: 0.1 });
  intro
    .fromTo(media, { clipPath: 'inset(100% 0% 0% 0% round ' + R + ')' }, { clipPath: 'inset(0% 0% 0% 0% round ' + R + ')', duration: 1.2, ease: EASE_IO }, 0)
    .to(heroImg, { scale: 1.12, duration: 1.6, ease: 'power2.out' }, 0)
    .to('.hero .hero__kicker', { opacity: 1, y: 0, duration: 0.7 }, 0.1)
    .fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 1, stagger: 0.08 }, 0.2)
    .to('.hero .hero__lead', { opacity: 1, y: 0, duration: 0.8 }, 0.65)
    .to('.hero .btn-row .btn', { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 0.85)
    .to('.hero .ly-float', { opacity: 1, y: 0, duration: 0.8 }, 1.1)
    .set(media, { clearProps: 'clipPath' });
  if (heroImg) {
    gsap.to(heroImg, { yPercent: phone() ? 4 : 5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* 2. Entrada de cada seção: títulos, listas, textos ----------------------- */
  var REVEAL = [
    'main section:not(.hero):not(.statement) .section-head > *',
    'main section:not(.hero) .rows > li',
    'main section:not(.hero) .faq__item',
    'main section:not(.hero) .about > p',
    'main section:not(.hero) .side-text',
    'main section:not(.hero) .stack-5 > *',
    'footer .closing__cta .section-head > *',
    'footer .closing__cta .btn',
    'footer .closing__links .grid > *',
    'footer .closing__links .footer__legal'
  ].join(',');
  var steps = $('#metodo .rows--steps > li');
  var revealEls = $(REVEAL).filter(function (el) { return steps.indexOf(el) < 0; });
  ScrollTrigger.batch(revealEls, {
    start: 'top 96%', once: true, interval: 0.1, batchMax: 6,
    onEnter: function (batch) { gsap.to(batch, { opacity: 1, y: 0, duration: 0.85, ease: EASE, stagger: 0.09, overwrite: true }); }
  });

  /* 3. Fotos: máscara que abre ao entrar + parallax leve --------------------- */
  $('.pic, .develop, .slot').forEach(function (fig) {
    var r = radius(fig), img = fig.querySelector('img');
    gsap.set(fig, { clipPath: 'inset(100% 0% 0% 0% round ' + r + ')' });
    ScrollTrigger.create({
      trigger: fig, start: 'top 86%', once: true,
      onEnter: function () {
        gsap.to(fig, { clipPath: 'inset(0% 0% 0% 0% round ' + r + ')', duration: 1.2, ease: EASE_IO, onComplete: function () { gsap.set(fig, { clearProps: 'clipPath' }); } });
      }
    });
    if (img && window.innerWidth >= 1024 && img.getAttribute('data-parallax') !== 'off') {
      var amp = 4.5;
      gsap.set(img, { scale: 1.1 });
      gsap.fromTo(img, { yPercent: -amp }, { yPercent: amp, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true } });
    }
  });

  /* 4. Frase de integração: as palavras acendem conforme o scroll ------------ */
  var st = document.querySelector('.statement__text');
  if (st) {
    var cs = getComputedStyle(st);
    var ink = cs.color, accent = (cs.getPropertyValue('--accent') || '').trim() || '#5c6b54';
    var dim = '#898886', spans = [];
    var wrap = function (node, strong) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var s = document.createElement('span'); s.className = 'w'; s.textContent = p; s.dataset.c = strong ? accent : ink; s.style.color = dim;
            frag.appendChild(s); spans.push(s);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1) { wrap(c, strong || c.tagName === 'STRONG'); }
      });
    };
    wrap(st, false);
    gsap.to(spans, {
      color: function (i, el) { return el.dataset.c; }, ease: 'none', stagger: 0.1, duration: 0.1,
      scrollTrigger: { trigger: st, start: 'top 82%', end: 'bottom 48%', scrub: 0.4 }
    });
  }

  /* 5. Método: os 4 passos acendem um a um conforme a seção atravessa a tela - */
  if (steps.length) {
    var active = -2;
    var setActive = function (i) {
      if (i === active) return; active = i;
      steps.forEach(function (li, k) { li.classList.toggle('is-on', k <= i); li.classList.toggle('is-cur', k === i); });
    };
    ScrollTrigger.create({
      trigger: '#metodo', start: 'top 62%', end: 'bottom 42%',
      onUpdate: function (self) {
        var p = self.progress;
        setActive(p <= 0.001 ? -1 : Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999)));
      },
      onLeaveBack: function () { setActive(-1); }
    });
    setActive(-1);
  }

  /* 6. Recalcular quando fontes e imagens terminam de carregar -------------- */
  var refresh = function () { ScrollTrigger.refresh(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  window.addEventListener('load', function () { setTimeout(refresh, 150); });
})();
