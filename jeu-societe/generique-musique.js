/* Petite musique du générique : jingle joyeux synthétisé dans le navigateur (Web Audio), aucun fichier audio ni droit d'auteur.
 * Les navigateurs interdisent le son sans geste de l'utilisateur : la musique démarre au premier clic / toucher / touche,
 * et le bouton « Musique » (barre du bas) la coupe ou la relance (choix gardé dans localStorage). Boucle de 8 mesures, 120 bpm. */
(function () {
  'use strict';
  var CLE = 'kk_generique_musique_coupee';
  var AC = window.AudioContext || window.webkitAudioContext;
  var btn = document.getElementById('gMusique');
  if (!AC || !btn) { if (btn) btn.hidden = true; return; }
  var ctx = null, master = null, joue = false, timer = null, prochain = 0, pas = 0;
  var coupee = false;
  try { coupee = localStorage.getItem(CLE) === '1'; } catch (e) { /* stockage refusé */ }

  var PAS = 0.25;                                          // 120 bpm : une croche = 0,25 s
  var NOTE = { C: 261.63, D: 293.66, E: 329.63, G: 392, A: 440, c: 523.25, d: 587.33, e: 659.25, g: 783.99 };
  // mélodie : 16 croches par mesure-paire, '-' = silence, 8 mesures de 8 croches (do majeur pentatonique)
  var MELODIE = 'EGcG eGcG|AcdA GE-- |EGcG eGcG|dcAG c--- |cdeg ecdc|AcdA G--- |EGcG eGcG|dcAG c---'.replace(/[| ]/g, '');
  var BASSE = ['C', 'C', 'A', 'G', 'C', 'A', 'C', 'G'];       // une note par mesure (octave basse)

  function son(f, t, d, type, vol) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.05);
  }
  function tic(t, vol) {                                   // petit « chapeau » de percussion : bruit bref
    var n = Math.floor(ctx.sampleRate * 0.04), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = b; f.type = 'highpass'; f.frequency.value = 6000; g.gain.value = vol;
    s.connect(f); f.connect(g); g.connect(master); s.start(t);
  }
  function jouerPas(p, t) {
    var l = MELODIE.charAt(p % MELODIE.length);
    if (l !== '-' && NOTE[l]) son(NOTE[l], t, 0.22, 'triangle', 0.22);
    if (p % 8 === 0) son(NOTE[BASSE[Math.floor(p / 8) % 8]] / 2, t, 1.6, 'sine', 0.3);
    if (p % 8 === 4) son(NOTE[BASSE[Math.floor(p / 8) % 8]], t, 0.5, 'sine', 0.1);
    if (p % 2 === 1) tic(t, 0.05);
    if (p % 4 === 0) tic(t, 0.08);
  }
  function boucle() {
    while (prochain < ctx.currentTime + 0.4) { jouerPas(pas, prochain); pas++; prochain += PAS; }
  }
  function maj() {
    btn.textContent = joue ? '🔊 Musique' : '🔇 Musique';
    btn.setAttribute('aria-pressed', joue ? 'true' : 'false');
  }
  function demarrer() {
    if (!ctx) {
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.5);
    if (!joue) { pas = 0; prochain = ctx.currentTime + 0.1; timer = setInterval(boucle, 100); boucle(); }
    joue = true; maj();
  }
  function arreter() {
    if (!joue) return;
    joue = false; clearInterval(timer);
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
    maj();
  }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (joue) { coupee = true; arreter(); } else { coupee = false; demarrer(); }
    try { localStorage.setItem(CLE, coupee ? '1' : '0'); } catch (x) { /* ignoré */ }
  });
  // premier geste sur la page = départ de la musique (sauf si elle a été coupée volontairement)
  function premierGeste(e) {
    if (btn.contains(e.target)) return;
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.removeEventListener(ev, premierGeste, true); });
    if (!coupee && !joue) demarrer();
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, premierGeste, true); });
  maj();
  if (!coupee) btn.classList.add('invite');               // pastille qui pulse : « cliquez pour le son »
  btn.addEventListener('click', function () { btn.classList.remove('invite'); });
})();
