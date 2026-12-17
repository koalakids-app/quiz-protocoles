/* Générique du défi inter-crèches : diaporama animé à projeter au lancement (jeu-defi-generique.html?code=CODE).
 * Le titre, la période, les crèches et le code viennent de la fonction kk_jeu_defi_ouvrir (même accès que le jeu : il faut le code).
 * Sans code ou si le serveur ne répond pas, le générique s'affiche avec des textes génériques (sans crèches ni dates). */
(function () {
  'use strict';
  var CFG = window.KK_JEU_SUPABASE || null;
  var PARAMS = new URLSearchParams(location.search);
  var CODE = (PARAMS.get('code') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
  var DUREE = 8000;                                   // durée d'une scène en lecture automatique
  var COULEURS = ['#F2A65A', '#6BBF8A', '#5BA8E0', '#E8718D', '#F2D45C', '#B49CF0'];
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var NOMS = ['Titre', 'Crèches', 'But', 'Règles', 'Calendrier', 'Départ'];
  var reduit = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var def = null, scenes = [], idx = 0, lecture = !reduit, minuteur = null, calme = null;

  function $(id) { return document.getElementById(id); }
  function el(tag, style, texte, classe) {
    var e = document.createElement(tag);
    if (style) e.style.cssText = style;
    if (classe) e.className = classe;
    if (texte != null) e.textContent = texte;
    return e;
  }
  function parties(iso) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(iso || ''); return m ? { a: +m[1], m: +m[2] - 1, j: +m[3] } : null; }
  function jour(p) { return p.j === 1 ? '1er' : String(p.j); }
  function periode(d, f) {
    var a = parties(d), b = parties(f);
    if (!a || !b) return '';
    if (a.a === b.a && a.m === b.m) return 'Du ' + jour(a) + ' au ' + jour(b) + ' ' + MOIS[b.m] + ' ' + b.a;
    if (a.a === b.a) return 'Du ' + jour(a) + ' ' + MOIS[a.m] + ' au ' + jour(b) + ' ' + MOIS[b.m] + ' ' + b.a;
    return 'Du ' + jour(a) + ' ' + MOIS[a.m] + ' ' + a.a + ' au ' + jour(b) + ' ' + MOIS[b.m] + ' ' + b.a;
  }

  /* ───── Données du défi ───── */
  async function chargerDefi() {
    if (!CODE || !CFG) return null;
    try {
      var r = await fetch(CFG.url + '/rest/v1/rpc/kk_jeu_defi_ouvrir', {
        method: 'POST',
        headers: { apikey: CFG.key, Authorization: 'Bearer ' + CFG.key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_code: CODE })
      });
      if (!r.ok) return null;
      var rows = await r.json();
      return rows && rows[0] ? rows[0] : null;
    } catch (e) { return null; }
  }
  function alerte(texte) {
    var a = el('div', null, texte); a.id = 'alerte'; a.setAttribute('role', 'status');
    document.body.appendChild(a);
    setTimeout(function () { a.remove(); }, 9000);
  }

  /* ───── Remplissage des textes ───── */
  function remplir() {
    var p = def ? periode(def.debut, def.fin) : '';
    if (def && def.titre) $('g-titre').textContent = def.titre; else $('g-titre').textContent = 'Défi du mois';
    var b = def ? parties(def.fin) : null;
    if (p) $('g-periode').textContent = p; else $('g-periode').hidden = true;
    $('g-jusqua').textContent = b ? 'Jusqu’au ' + jour(b) + ' ' + MOIS[b.m] + ' pour arriver au bout' : 'Arrivez au bout avant les autres crèches';
    var code = $('g-code'), n = CODE.length;
    if (n) {
      var larg = Math.min(92, Math.floor((860 - 12 * (n - 1)) / n)), taille = Math.round(larg * 0.8);
      for (var i = 0; i < n; i++) {
        var c = el('div', 'width:' + larg + 'px;height:112px;border-radius:20px;background:#F2D45C;color:#2A1F6B;display:flex;align-items:center;justify-content:center;font-family:\'Baloo 2\',sans-serif;font-weight:800;font-size:' + taille + 'px;--d:' + (1.2 + i * 0.15) + 's', CODE.charAt(i), 'pop');
        code.appendChild(c);
      }
      $('g-code2').textContent = CODE;
      $('g-ouvrir').href = 'jeu-societe.html?defi=' + encodeURIComponent(CODE);
    } else {
      $('g-codelib').hidden = true; code.style.display = 'none';
      $('g-code2').textContent = 'du défi';
    }
    var grille = $('g-creches'), liste = def && def.creches ? def.creches : [];
    var lignes = Math.ceil(liste.length / 2), h = lignes <= 3 ? 124 : Math.max(64, Math.floor((432 - 24 * (lignes - 1)) / lignes)), t = h >= 110 ? 36 : 28;
    liste.forEach(function (nom, i) {
      var carte = el('div', 'height:' + h + 'px;box-sizing:border-box;padding:0 28px;border-radius:28px;background:#FBF6EF;color:#2A1F6B;display:flex;align-items:center;gap:20px;--d:' + (0.3 + i * 0.25) + 's', null, 'pop');
      var rond = h >= 110 ? 70 : 44;
      var pion = el('div', 'flex:none;width:' + rond + 'px;height:' + rond + 'px;border-radius:50%;background:' + COULEURS[i % 6] + ';display:flex;align-items:center;justify-content:center;font-family:\'Baloo 2\',sans-serif;font-weight:800;font-size:' + Math.round(rond * 0.54) + 'px;color:#1B1440', (nom.replace(/^Toulon\s+St\s+/i, '').charAt(0) || '?').toUpperCase());
      var lib = el('div', 'min-width:0;font-family:\'Baloo 2\',sans-serif;font-weight:800;font-size:' + t + 'px;line-height:1.1', nom);
      carte.appendChild(pion); carte.appendChild(lib); grille.appendChild(carte);
    });
    // sans liste de crèches (pas de code, ou serveur injoignable) la scène « crèches » est sautée
    scenes = [0, 1, 2, 3, 4, 5].filter(function (i) { return i !== 1 || liste.length; });
  }
  function confettis() {
    if (reduit) return;
    var zone = $('g-confettis');
    for (var i = 0; i < 34; i++) {
      var w = 9 + (i % 4) * 3, h = i % 3 === 0 ? w : 5 + (i % 3) * 2;
      var c = el('div', 'left:' + (((i * 37) % 97) + 1) + '%;width:' + w + 'px;height:' + h + 'px;border-radius:' + (i % 3 === 0 ? '50%' : '2px') + ';background:' + COULEURS[i % 6] +
        ';animation-duration:' + (5 + (i % 5) * 0.9).toFixed(1) + 's;animation-delay:-' + ((i * 0.83) % 7).toFixed(2) + 's', null, 'conf');
      zone.appendChild(c);
    }
  }

  /* ───── Navigation ───── */
  function afficher(i) {
    idx = Math.max(0, Math.min(scenes.length - 1, i));
    document.querySelectorAll('.scene').forEach(function (s) { s.classList.remove('on'); });
    var s = $('sc' + scenes[idx]);
    void s.offsetWidth;                                // relance les animations de la scène
    s.classList.add('on');
    document.querySelectorAll('#gPastilles button').forEach(function (b, k) { b.classList.toggle('actif', k === idx); b.setAttribute('aria-pressed', k === idx ? 'true' : 'false'); });
    $('gPlay').textContent = lecture ? 'Pause' : (idx === scenes.length - 1 ? 'Rejouer' : 'Lecture');
    armer();
  }
  function armer() {
    clearTimeout(minuteur);
    if (!lecture) return;
    minuteur = setTimeout(function () {
      if (idx >= scenes.length - 1) { lecture = false; $('gPlay').textContent = 'Rejouer'; return; }
      afficher(idx + 1);
    }, DUREE);
  }
  function basculer() {
    if (!lecture && idx === scenes.length - 1) { lecture = true; afficher(0); return; }
    lecture = !lecture;
    $('gPlay').textContent = lecture ? 'Pause' : 'Lecture';
    armer();
  }
  function plein() {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
    } catch (e) { /* refusé : on reste en fenêtre */ }
  }
  function ajuster() {
    var s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    var x = (window.innerWidth - 1280 * s) / 2, y = (window.innerHeight - 720 * s) / 2;
    $('stage').style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')';
  }
  function montrerBarre() {
    var b = $('barre'); b.classList.remove('calme');
    clearTimeout(calme);
    calme = setTimeout(function () { if (!b.contains(document.activeElement)) b.classList.add('calme'); }, 3500);
  }

  async function demarrer() {
    def = await chargerDefi();
    if (CODE && !def) alerte('Défi introuvable ou serveur injoignable : générique sans les détails du défi.');
    remplir();
    var pastilles = $('gPastilles');
    scenes.forEach(function (n, k) {
      var b = el('button', null, NOMS[n]); b.type = 'button';
      b.setAttribute('aria-label', 'Scène ' + (k + 1) + ' : ' + NOMS[n]);
      b.addEventListener('click', function () { afficher(k); });
      pastilles.appendChild(b);
    });
    confettis();
    $('gPrev').addEventListener('click', function () { afficher(idx - 1); });
    $('gNext').addEventListener('click', function () { afficher(idx + 1); });
    $('gPlay').addEventListener('click', basculer);
    $('gPlein').addEventListener('click', plein);
    window.addEventListener('resize', ajuster);
    ['mousemove', 'pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, montrerBarre, { passive: true }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') afficher(idx + 1);
      else if (e.key === 'ArrowLeft') afficher(idx - 1);
      else if ((e.key === ' ' || e.key === 'Spacebar') && !/^(BUTTON|A)$/.test(document.activeElement.tagName)) { e.preventDefault(); basculer(); }
      else if (e.key === 'f' || e.key === 'F') plein();
    });
    ajuster();
    afficher(0);
    montrerBarre();
  }
  demarrer();
})();
