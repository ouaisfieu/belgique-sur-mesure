/* ============================================================
   BELGIQUE SUR MESURE — comportements
   Vanilla JS, aucune dépendance. Tout dégrade proprement.
   ============================================================ */
(function () {
  'use strict';

  var sobre = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 1. Marquer l'entrée de navigation correspondant à la page ---- */
  function marquerNav() {
    var ici = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav a').forEach(function (a) {
      var cible = a.getAttribute('href');
      if (cible === ici) a.setAttribute('aria-current', 'page');
    });
  }

  /* ---- 2. Révéler les blocs au défilement + planter les épingles ---- */
  function reveler() {
    var cibles = document.querySelectorAll('.reveler, .mesure-item');
    if (!('IntersectionObserver' in window) || sobre) {
      cibles.forEach(function (el) { el.classList.add('visible'); });
      cibles.forEach(compter);
      return;
    }
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('visible');
        compter(e.target);
        obs.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.15 });
    cibles.forEach(function (el) { obs.observe(el); });
  }

  /* ---- 3. Décompte des chiffres (data-compter="99.73") ---- */
  function compter(racine) {
    racine.querySelectorAll('[data-compter]').forEach(function (el) {
      if (el.dataset.fait) return;
      el.dataset.fait = '1';
      var fin = parseFloat(el.dataset.compter);
      var dec = parseInt(el.dataset.decimales || '0', 10);
      var suf = el.dataset.suffixe || '';
      var pre = el.dataset.prefixe || '';
      if (sobre || isNaN(fin)) { el.textContent = pre + format(fin, dec) + suf; return; }
      var duree = 1100, debut = null;
      function pas(t) {
        if (debut === null) debut = t;
        var p = Math.min((t - debut) / duree, 1);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + format(fin * e, dec) + suf;
        if (p < 1) requestAnimationFrame(pas);
      }
      requestAnimationFrame(pas);
    });
  }

  function format(n, dec) {
    return n.toLocaleString('fr-BE', {
      minimumFractionDigits: dec, maximumFractionDigits: dec
    });
  }

  /* ---- 4. Sommaire actif (scrollspy) ---- */
  function sommaire() {
    var liens = document.querySelectorAll('.sommaire a[href^="#"]');
    if (!liens.length || !('IntersectionObserver' in window)) return;
    var carte = {};
    liens.forEach(function (a) {
      var s = document.getElementById(a.getAttribute('href').slice(1));
      if (s) carte[s.id] = a;
    });
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (!e.isIntersecting) return;
        liens.forEach(function (a) { a.classList.remove('actif'); });
        if (carte[e.target.id]) carte[e.target.id].classList.add('actif');
      });
    }, { rootMargin: '-10% 0px -70% 0px' });
    Object.keys(carte).forEach(function (id) { obs.observe(document.getElementById(id)); });
  }

  /* ---- 5. Compteur de dotation publique en temps réel ----
     Hypothèse affichée à l'écran, et volontairement conservatrice :
     dotation publique directe de 108,7 M€/an, répartie à la seconde
     depuis le chargement de la page. Le chiffre n'est pas une mesure,
     c'est une mise à l'échelle : il rend sensible un ordre de grandeur.
  ------------------------------------------------------------------ */
  function dotation() {
    var el = document.getElementById('compteur-dotation');
    if (!el) return;
    var parAn = parseFloat(el.dataset.annuel || '108700000');
    var parSeconde = parAn / (365.25 * 24 * 3600);
    var t0 = performance.now();
    function tic(t) {
      var v = ((t - t0) / 1000) * parSeconde;
      el.textContent = v.toLocaleString('fr-BE', {
        minimumFractionDigits: 2, maximumFractionDigits: 2
      }) + ' €';
      requestAnimationFrame(tic);
    }
    if (sobre) {
      el.textContent = Math.round(parSeconde * 60).toLocaleString('fr-BE') + ' € par minute';
    } else {
      requestAnimationFrame(tic);
    }
  }

  /* ---- Démarrage ---- */
  function demarrer() {
    marquerNav();
    reveler();
    sommaire();
    dotation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', demarrer);
  } else {
    demarrer();
  }
})();
