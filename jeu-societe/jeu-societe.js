/* Jeu de société « Le Sentier du Koala » : plateau, dé, cartes, bilan.
 *
 * Deux façons de jouer, avec le même moteur :
 *  - « un seul appareil » : une tablette passe de main en main ;
 *  - « chacun son téléphone » : l'appareil de l'animateur fait tourner la partie (il est l'arbitre)
 *    et diffuse l'état du jeu par Supabase Realtime (Broadcast, rien n'est écrit en base) ; chaque
 *    téléphone affiche le jeu en direct et envoie ses actions (dé, réponse) quand c'est son tour.
 *
 * Tout l'affichage est calculé à partir de l'objet `etat`. Les cartes sont dans jeu-societe-cartes.js.
 * Configuration du jeu en ligne : window.KK_JEU_SUPABASE = { url, key } (sinon le mode en ligne est masqué). */
(function () {
  'use strict';

  var CARTES = window.KK_JEU_CARTES || [];
  var CHANCE = window.KK_JEU_CHANCE || [];
  var CFG = window.KK_JEU_SUPABASE || null;
  var LIB_QR = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
  var LIB_SUPABASE = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
  var MODE_TEST = /[?&]test=bc/.test(location.search);      // canal local entre onglets, pour les essais
  var EN_LIGNE_DISPO = !!CFG || MODE_TEST;

  var THEMES = {
    dev:    { nom: 'Développement', ico: '🧠' },
    ped:    { nom: 'Pédagogie',     ico: '🎨' },
    pro:    { nom: 'Protocoles',    ico: '🧼' },
    par:    { nom: 'Familles',      ico: '👨‍👩‍👧' },
    partage:{ nom: 'Partage',       ico: '💬' },
    chance: { nom: 'Chance',        ico: '🍀' }
  };
  var THEMES_QUIZ = ['dev', 'ped', 'pro', 'par'];

  var PUBLICS = {
    equipe:  { nom: 'Entre professionnel·les', ico: '🧑‍🏫', desc: "Formation d'équipe, réunion, temps d'analyse de pratiques", tags: ['e', 'x'] },
    parents: { nom: 'Avec des parents',        ico: '👨‍👩‍👧', desc: "Atelier ou café des parents", tags: ['p', 'x'] },
    mixte:   { nom: 'Équipe et parents',       ico: '🤝', desc: "Tous les sujets, pour échanger ensemble", tags: ['e', 'p', 'x'] }
  };

  var PIONS = ['🐨', '🦉', '🦊', '🐘', '🦒', '🐼', '🦘', '🐧'];
  var MAX_LOCAL = 6, MAX_LIGNE = 8;
  var COLONNES = 6;
  var FIN = 41;                       // case 0 = départ, case 41 = arrivée
  var MOTIF = ['dev', 'pro', 'ped', 'par', 'chance', 'pro', 'dev', 'partage', 'ped', 'par'];
  var PLAN = [];
  PLAN[0] = 'depart';
  for (var i = 1; i < FIN; i++) PLAN[i] = MOTIF[(i - 1) % MOTIF.length];
  PLAN[FIN] = 'arrivee';

  var TOURS_COOP = 16;                // en collaboration : nombre de tours dont dispose le groupe pour arriver
  var CLE = 'kk_jeu_partie';          // animateur ou appareil unique (localStorage)
  var CLE_CLIENT = 'kk_jeu_client';   // joueur sur son téléphone (sessionStorage)
  var DES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  var LETTRES_CODE = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

  var app = document.getElementById('app');
  var voile = document.getElementById('voile');
  var modale = document.getElementById('modale');
  var btnFin = document.getElementById('btnFin');

  var etat = null;                    // partie en cours (identique chez tous les joueurs)
  var hote = true;                    // faux pour un joueur qui a rejoint une partie en ligne
  var canal = null;                   // transport en ligne
  var monId = null;
  var attente = null;                 // action attendue par l'arbitre : { types, res }
  var enBoucle = false;
  var config = { mode: 'local', public: 'equipe', coop: false, chrono: 60, nb: 3, noms: [], nom: '', code: '', erreur: '' };
  var qrCache = { lien: null, node: null };
  var chronoDebut = { id: null, t: 0 }, timerChrono = null;
  var pistes = null, reglesOuvertes = false, derniereCarte = '', dernierToast = 0, timerDe = null, focusAvant = null;

  /* ───────── Outils ───────── */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pause(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function melange(t) {
    var a = t.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  }
  /* Défi inter-crèches : tirage identique pour toutes les crèches (graine du défi). Dés, cartes et ordre des
   * réponses ne dépendent que de la graine et du déroulé : la case atteinte ne reflète que les bonnes réponses. */
  function hasher(s) {
    var h = 1779033703 ^ s.length;
    for (var i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^ (h >>> 16)) >>> 0;
  }
  function alea(cle) { return hasher(etat.defi.graine + '|' + cle) / 4294967296; }
  function enDefi() { return !!(etat && etat.defi); }
  function essayer(fn) { try { return fn(); } catch (e) { return null; } }
  function enLigne() { return !!(etat && etat.enligne); }
  function idxMoi() { return etat ? etat.joueurs.findIndex(function (j) { return j.id === monId; }) : -1; }
  function peutAgir() { return !enLigne() || idxMoi() === etat.tour; }
  function estAnimateur() { return !enLigne() || hote; }
  function nomJoueur(j) { return j ? j.nom : ''; }

  function genererId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'id' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }
  monId = essayer(function () { var v = sessionStorage.getItem('kk_jeu_id'); if (!v) { v = genererId(); sessionStorage.setItem('kk_jeu_id', v); } return v; }) || genererId();

  function sauver() {
    if (!etat || (enLigne() && !hote)) return;
    essayer(function () { localStorage.setItem(CLE, JSON.stringify(etat)); });
  }
  function chargerSauvegarde() { return essayer(function () { var s = localStorage.getItem(CLE); return s ? JSON.parse(s) : null; }); }
  function oublier() { essayer(function () { localStorage.removeItem(CLE); sessionStorage.removeItem(CLE_CLIENT); }); }
  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2400);
  }
  function garderEveille() {
    essayer(function () { if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(function () {}); });
  }

  /* ───────── Transport en ligne ───────── */
  function chargerLib() {
    return new Promise(function (ok, ko) {
      if (window.supabase && window.supabase.createClient) return ok();
      var s = document.createElement('script');
      s.src = LIB_SUPABASE; s.onload = function () { ok(); }; s.onerror = function () { ko(new Error('Bibliothèque en ligne indisponible')); };
      document.head.appendChild(s);
    });
  }
  async function ouvrirCanal(code, onMsg) {
    var EVENTS = ['etat', 'action', 'join', 'refus'];
    if (MODE_TEST) {
      var bc = new BroadcastChannel('kkjeu-' + code);
      bc.onmessage = function (m) { onMsg(m.data.ev, m.data.p); };
      return { send: function (ev, p) { bc.postMessage({ ev: ev, p: JSON.parse(JSON.stringify(p)) }); }, fermer: function () { bc.close(); } };
    }
    if (!CFG) throw new Error("Le jeu en ligne n'est pas configuré sur cette page.");
    await chargerLib();
    var cl = window.supabase.createClient(CFG.url, CFG.key, { realtime: { params: { eventsPerSecond: 20 } } });
    var ch = cl.channel('kkjeu-' + code, { config: { broadcast: { self: false } } });
    EVENTS.forEach(function (ev) { ch.on('broadcast', { event: ev }, function (m) { onMsg(ev, m.payload); }); });
    await new Promise(function (ok, ko) {
      var t = setTimeout(function () { ko(new Error('Connexion impossible')); }, 10000);
      ch.subscribe(function (st) {
        if (st === 'SUBSCRIBED') { clearTimeout(t); ok(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { clearTimeout(t); ko(new Error('Connexion impossible')); }
      });
    });
    return {
      send: function (ev, p) { ch.send({ type: 'broadcast', event: ev, payload: p }); },
      fermer: function () { essayer(function () { cl.removeChannel(ch); }); }
    };
  }
  function fermerCanal() { if (canal) { canal.fermer(); canal = null; } }

  function surMessage(ev, p) {
    if (!p) return;
    if (hote) {
      if (ev === 'join') accueillir(p);
      else if (ev === 'action' && etat && p.a) {
        var i = etat.joueurs.findIndex(function (j) { return j.id === p.id; });
        if (i >= 0) recevoir(p.a, i);
      }
    } else if (ev === 'etat') {
      if (p.code && config.code && p.code !== config.code) return;
      if (!etat || (p.rev || 0) >= (etat.rev || 0)) { etat = p; rendre(); }
    } else if (ev === 'refus' && p.id === monId) {
      quitterEnLigne(p.raison || 'Partie inaccessible.');
    }
  }
  function diffuser() { if (canal && hote && etat) canal.send('etat', etat); }
  function envoyerJoin() { if (canal && !hote) canal.send('join', { id: monId, nom: config.nom }); }

  /* ───────── Mise à jour de l'état (arbitre) ───────── */
  function maj() {
    etat.rev = (etat.rev || 0) + 1;
    sauver();
    diffuser();
    rendre();
  }
  function ajouterToast(t) {
    etat.toast = { n: ((etat.toast && etat.toast.n) || 0) + 1, t: t };
    maj();
  }
  function nouvelEtat(extra) {
    var e = { rev: 0, phase: 'jeu', public: config.public, joueurs: [], tour: 0, nbTours: 0, vus: {}, stats: {}, rates: [], premier: -1, fini: false,
      de: null, carte: null, toast: null, enligne: false, code: null, chrono: config.chrono, coop: !!config.coop, budget: TOURS_COOP, victoire: false, defi: config.defi || null, nbDes: 0 };
    THEMES_QUIZ.concat(['partage']).forEach(function (k) { e.stats[k] = { ok: 0, total: 0 }; });
    Object.keys(extra || {}).forEach(function (k) { e[k] = extra[k]; });
    return e;
  }

  /* ───────── Actions ───────── */
  /* Attend une action ; avec `ms`, le temps écoulé répond { temps: true } à la place du joueur. */
  function att(types, ms) {
    if (etat.fini) return Promise.resolve(null);
    return new Promise(function (res) {
      var t = null;
      var mine = { types: types, res: function (v) { clearTimeout(t); res(v); } };
      attente = mine;
      if (ms) t = setTimeout(function () { if (attente === mine) { attente = null; res({ temps: true }); } }, ms);
    });
  }
  function recevoir(a, idx) {
    if (!a || !etat) return;
    if (a.type === 'fin' || a.type === 'passer') {
      if (enLigne() && idx !== 0) return;                  // réservé à l'animateur
      if (a.type === 'fin') { terminerPartie(); return; }
      if (attente) { var r0 = attente; attente = null; r0.res({ passer: true }); }
      return;
    }
    if (!attente || attente.types.indexOf(a.type) < 0) return;
    if (enLigne() && idx !== etat.tour) return;            // seul le joueur dont c'est le tour agit
    var r = attente; attente = null; r.res(a);
  }
  function agir(a) {
    if (enLigne() && !hote) { if (canal) canal.send('action', { id: monId, a: a }); return; }
    recevoir(a, enLigne() ? idxMoi() : -1);
  }

  /* ───────── Déroulement d'une partie (arbitre) ───────── */
  async function boucle() {
    if (enBoucle) return;
    enBoucle = true;
    try {
      while (!etat.fini) {
        try { await tourDeJeu(); }
        catch (e) { if (window.console) console.error(e); etat.carte = null; suivant(); }
      }
    } finally { enBoucle = false; }
  }
  async function tourDeJeu() {
    var j = etat.joueurs[etat.tour];
    etat.de = null; etat.carte = null;
    maj();
    if (j.passe) {
      j.passe = false;
      ajouterToast(j.nom + ' passe son tour');
      await pause(1100);
      suivant();
      return;
    }
    var a = await att(['lancer']);
    if (etat.fini) return;
    if (!a || a.passer) { suivant(); return; }
    etat.nbDes = (etat.nbDes || 0) + 1;
    var valeur = 1 + Math.floor((enDefi() ? alea('de' + etat.nbDes) : Math.random()) * 6);
    etat.defiDe = valeur;
    etat.origine = j.pos;                                  // case de départ du tour : on y revient après une mauvaise réponse
    etat.de = { valeur: valeur, roule: true, n: ((etat.de && etat.de.n) || 0) + 1 };
    maj();
    await pause(750);
    etat.de.roule = false;
    maj();
    await deplacer(j, valeur);
    if (etat.fini) return;
    await resoudre(j);
  }
  async function deplacer(j, delta, bonus) {
    var sens = delta >= 0 ? 1 : -1;
    for (var n = Math.abs(delta); n > 0; n--) {
      var suivante = j.pos + sens;
      if (suivante < 0 || suivante > (enDefi() && !bonus ? FIN - 1 : FIN)) break;   // en défi, le dé n'amène jamais sur l'arrivée : il faut une bonne réponse sur la case 40 (ou avant) pour franchir la dernière case
      j.pos = suivante;
      if (etat.coop) etat.joueurs.forEach(function (x) { x.pos = j.pos; });   // le groupe avance ensemble
      maj();
      await pause(260);
    }
  }
  async function resoudre(j) {
    if (j.pos >= FIN) { arrivee(j); return; }
    var type = PLAN[j.pos], rejoue = false, ok;
    if (enDefi() && (type === 'chance' || type === 'partage' || type === 'depart'))   // défi : chaque membre répond à une question
      type = THEMES_QUIZ[Math.floor(alea('cat' + etat.nbDes) * THEMES_QUIZ.length)];
    if (type === 'chance') rejoue = await carteChance(j);
    else if (type === 'partage') await carteDiscussion(j);
    else if (type !== 'depart') {
      ok = await carteQuestion(j, type);
      if (etat.fini) return;
      if (ok) {
        j.feuilles++;
        if (j.pos < FIN) { if (!enDefi()) ajouterToast('Bonne réponse : +1 🌿 et 1 case de bonus'); await deplacer(j, 1, true); }
      } else if (ok === false && etat.origine < j.pos) {
        if (!enDefi()) ajouterToast('Mauvaise réponse : retour ' + libelleCase(etat.origine));
        await pause(600);
        await deplacer(j, etat.origine - j.pos);
      }
    }
    if (etat.fini) return;
    if (j.pos >= FIN) { arrivee(j); return; }
    if (rejoue) { etat.de = null; etat.carte = null; ajouterToast(j.nom + ' rejoue !'); await pause(500); return; }
    suivant();
  }
  function libelleCase(n) { return n === 0 ? 'au départ' : 'à la case ' + n; }
  function suivant() {
    etat.nbTours++;
    if (etat.coop && etat.nbTours >= etat.budget) { terminerPartie(); return; }   // plus de tours : fin de la partie
    etat.tour = (etat.tour + 1) % etat.joueurs.length;
    etat.de = null; etat.carte = null;
    maj();
  }
  function arrivee(j) {
    etat.premier = etat.joueurs.indexOf(j);
    if (etat.coop) etat.victoire = true;
    terminerPartie();
  }
  function terminerPartie() {
    etat.fini = true;
    etat.phase = 'bilan';
    etat.carte = null;
    var r = attente; attente = null;
    if (r) r.res(null);
    maj();
  }

  function piocher(cat) {
    var tags = PUBLICS[etat.public].tags;
    var pool = CARTES.filter(function (c) { return c.cat === cat && tags.indexOf(c.pub) >= 0; });
    var vus = etat.vus[cat] || [];
    var restantes = pool.filter(function (c) { return vus.indexOf(c.id) < 0; });
    if (!restantes.length) { vus = []; restantes = pool; }
    if (!restantes.length) return null;
    var c;
    if (enDefi()) {                                          // même ordre pour toutes les crèches
      var ordreFixe = pool.slice().sort(function (a, b) { return hasher(etat.defi.graine + '|' + cat + '|' + a.id) - hasher(etat.defi.graine + '|' + cat + '|' + b.id); });
      c = ordreFixe[vus.length >= pool.length ? 0 : vus.length];
    } else c = restantes[Math.floor(Math.random() * restantes.length)];
    vus.push(c.id);
    etat.vus[cat] = vus;
    return c;
  }

  async function carteQuestion(j, cat) {
    var c = piocher(cat);
    if (!c) return null;
    var ordre = enDefi() ? [0, 1, 2].sort(function (a, b) { return hasher(etat.defi.graine + '|o|' + c.id + '|' + a) - hasher(etat.defi.graine + '|o|' + c.id + '|' + b); }) : melange([0, 1, 2]);
    var duree = etat.chrono || 0;
    etat.carte = { kind: 'q', cat: cat, id: c.id, ordre: ordre, rep: null, duree: duree };
    maj();
    var a = await att(['repondre'], duree * 1000);
    var temps = !!(a && a.temps);                          // temps écoulé : compte comme une mauvaise réponse
    if (!temps && (etat.fini || !a || a.passer || !(a.i >= 0 && a.i <= 2))) { etat.carte = null; return null; }
    etat.carte.rep = temps ? -1 : a.i;
    var bon = !temps && ordre[a.i] === 0;
    if (!bon && etat.origine < j.pos) etat.carte.retour = etat.origine;
    if (enDefi()) etat.defiRes = { cat: cat, id: c.id, ok: !!bon, temps: temps };
    var s = etat.stats[cat] || (etat.stats[cat] = { ok: 0, total: 0 });
    s.total++;
    j.total = (j.total || 0) + 1;
    if (bon) { s.ok++; j.ok = (j.ok || 0) + 1; } else if (etat.rates.indexOf(c.id) < 0) etat.rates.push(c.id);
    maj();
    await att(['continuer']);
    etat.carte = null;
    return bon;
  }
  async function carteDiscussion(j) {
    var c = piocher('partage');
    if (!c) return;
    etat.carte = { kind: 'd', id: c.id };
    maj();
    var a = await att(['ok']);
    etat.carte = null;
    if (etat.fini || !a || a.passer) return;
    j.feuilles++;
    etat.stats.partage.total++;
    etat.stats.partage.ok++;
  }
  async function carteChance(j) {
    etat.nbDes = (etat.nbDes || 0) + 1;
    var idx = Math.floor((enDefi() ? alea('ch' + etat.nbDes) : Math.random()) * CHANCE.length), c = CHANCE[idx];
    etat.carte = { kind: 'c', idx: idx };
    maj();
    var a = await att(['ok']);
    etat.carte = null;
    if (etat.fini) return false;
    if (a && a.passer) { maj(); return false; }
    if (c.feuille) j.feuilles += c.feuille;
    if (c.passe) j.passe = true;
    maj();
    if (c.move) await deplacer(j, c.move);
    return !!c.rejoue;
  }

  /* ───────── Accueil ───────── */
  function lireChamps() {
    document.querySelectorAll('#noms input').forEach(function (inp, i) { config.noms[i] = inp.value; });
    var n = document.getElementById('monNom'); if (n) config.nom = n.value;
    var c = document.getElementById('codePartie'); if (c) config.code = c.value;
  }
  function ecranAccueil() {
    btnFin.hidden = true;
    var sauvee = chargerSauvegarde();
    var client = essayer(function () { return JSON.parse(sessionStorage.getItem(CLE_CLIENT)); });
    var h = '<section class="accueil">' +
      '<div class="big" aria-hidden="true">🐨🌿</div>' +
      '<h2>Le Sentier du Koala</h2>' +
      '<p class="sous">Un jeu de société pour grandir ensemble : développement de l\'enfant, pédagogie, protocoles et relation aux familles.</p>';
    if (config.erreur) h += '<div class="bloc erreur" role="alert">⚠ ' + esc(config.erreur) + '</div>';
    if (sauvee && sauvee.joueurs && sauvee.phase !== 'bilan') {
      h += '<div class="bloc"><h3>Une partie est en cours</h3><p>' + sauvee.joueurs.length + ' joueur·ses · ' +
        esc(PUBLICS[sauvee.public] ? PUBLICS[sauvee.public].nom : '') + (sauvee.enligne ? ' · en ligne, code ' + esc(sauvee.code) : '') + '</p>' +
        '<div class="actions" style="margin-top:10px"><button class="bt" id="btnReprendre" type="button">▶ Reprendre la partie</button>' +
        '<button class="bt bt-second" id="btnOublier" type="button">Effacer</button></div></div>';
    }
    if (client && client.code && EN_LIGNE_DISPO) {
      h += '<div class="bloc"><h3>Partie en ligne ' + esc(client.code) + '</h3>' +
        '<div class="actions" style="margin-top:10px"><button class="bt" id="btnRevenir" type="button">▶ Revenir dans la partie</button></div></div>';
    }
    if (config.mode !== 'rejoindre') h += blocDefi();
    if (EN_LIGNE_DISPO) {
      h += '<div class="bloc"><h3>Comment jouez-vous ?</h3><div class="choix-liste" role="group" aria-label="Mode de jeu">' +
        modeBouton('local', '📱', 'Sur un seul appareil', 'Une tablette ou un téléphone qui passe de main en main') +
        modeBouton('creer', '🎉', 'Chacun sur son téléphone : je lance la partie', 'Vous recevez un code à partager aux joueurs') +
        modeBouton('rejoindre', '🔑', 'Je rejoins une partie', 'Vous avez reçu un code ou un lien') + '</div></div>';
    }
    if (config.mode === 'rejoindre') {
      h += '<div class="bloc"><h3>Rejoindre la partie</h3><div class="noms">' +
        '<label>Code <input id="codePartie" type="text" maxlength="5" value="' + esc(config.code) + '" placeholder="ABCDE" autocapitalize="characters" autocomplete="off" style="text-transform:uppercase;letter-spacing:4px;font-weight:800"></label>' +
        '<label>Prénom <input id="monNom" type="text" maxlength="24" value="' + esc(config.nom) + '" placeholder="Votre prénom" autocomplete="given-name"></label></div></div>' +
        '<div class="actions"><button class="bt bt-gros" id="btnRejoindre" type="button">🔑 <span>Rejoindre</span></button></div>';
    } else {
      {
        h += '<div class="bloc"><h3>1. Qui joue ?</h3><div class="choix-liste" role="group" aria-label="Public">';
        Object.keys(PUBLICS).forEach(function (k) {
          var p = PUBLICS[k];
          h += '<button class="choix" type="button" data-public="' + k + '" aria-pressed="' + (config.public === k) + '">' +
            '<span class="ic" aria-hidden="true">' + p.ico + '</span><span><b>' + esc(p.nom) + '</b><small>' + esc(p.desc) + '</small></span></button>';
        });
        h += '</div></div>';
        h += blocFacon() + blocChrono();
      }
      if (config.mode === 'creer') {
        h += '<div class="bloc"><h3>4. Votre prénom</h3><div class="noms"><label><span class="pion" aria-hidden="true">' + PIONS[0] + '</span>' +
          '<input id="monNom" type="text" maxlength="24" value="' + esc(config.nom) + '" placeholder="Votre prénom" autocomplete="given-name"></label></div>' +
          '<p style="font-size:13px;color:var(--muted);margin-top:8px">Vous êtes l\'animateur·rice : gardez votre téléphone ouvert pendant la partie. Les autres rejoindront avec le code à l\'écran (jusqu\'à ' + MAX_LIGNE + ' joueur·ses).</p></div>';
        h += '<div class="actions"><button class="bt bt-gros" id="btnCreer" type="button">🎉 <span>Créer la partie</span></button></div>';
      } else {
        h += '<div class="bloc"><h3>4. Combien d\'équipes ?</h3><div class="nb-equipes">' +
          '<button type="button" id="moins" aria-label="Une équipe de moins">−</button>' +
          '<output id="nb" aria-live="polite">' + config.nb + '</output>' +
          '<button type="button" id="plus" aria-label="Une équipe de plus">+</button></div><div class="noms" id="noms"></div></div>';
        h += '<div class="bloc"><h3>Les cases du plateau</h3><div class="cat-liste">';
        Object.keys(THEMES).forEach(function (k) {
          h += '<div class="cat-pastille l-' + k + '"><span aria-hidden="true">' + THEMES[k].ico + '</span>' + THEMES[k].nom + '</div>';
        });
        h += '</div></div>';
        h += '<div class="actions"><button class="bt bt-gros" id="btnJouer" type="button">🎲 <span>Commencer la partie</span></button></div>';
      }
    }
    h += '</section>';
    app.innerHTML = h;
    config.erreur = '';

    if (document.getElementById('noms') && config.mode === 'local') dessinerNoms();
    app.querySelectorAll('[data-mode]').forEach(function (b) {
      b.addEventListener('click', function () { lireChamps(); config.mode = b.getAttribute('data-mode'); ecranAccueil(); });
    });
    app.querySelectorAll('[data-public]').forEach(function (b) {
      b.addEventListener('click', function () {
        config.public = b.getAttribute('data-public');
        app.querySelectorAll('[data-public]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
    app.querySelectorAll('[data-facon]').forEach(function (b) {
      b.addEventListener('click', function () {
        config.coop = b.getAttribute('data-facon') === 'coop';
        app.querySelectorAll('[data-facon]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
    app.querySelectorAll('[data-chrono]').forEach(function (b) {
      b.addEventListener('click', function () {
        config.chrono = +b.getAttribute('data-chrono');
        app.querySelectorAll('[data-chrono]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
    on('moins', function () { changerNb(-1); });
    on('plus', function () { changerNb(1); });
    on('btnJouer', demarrerLocal);
    on('btnDefi', function () { ecranDefi(null, ''); });
    on('btnCreer', creerEnLigne);
    on('btnRejoindre', function () { lireChamps(); rejoindre(config.code, config.nom); });
    on('btnReprendre', function () { reprendre(sauvee); });
    on('btnOublier', function () { oublier(); ecranAccueil(); });
    on('btnRevenir', function () { rejoindre(client.code, client.nom); });
  }
  /* ───────── Défi inter-crèches ─────────
   * Chaque membre de l'équipe joue SON tour (une question) quand ses horaires le permettent, sur le plateau commun de sa
   * crèche. Les tours sont enregistrés (jeu_defis_tours) : la position du pion se déduit du dernier tour. */
  var clientDb = null;
  async function rpcDefi(nom, args) {
    if (!clientDb) { await chargerLib(); clientDb = window.supabase.createClient(CFG.url, CFG.key); }
    var r = await clientDb.rpc(nom, args);
    if (r.error) throw new Error(r.error.message);
    return r.data;
  }
  function dateFr(d) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d || ''); return m ? m[3] + '/' + m[2] + '/' + m[1] : ''; }
  function blocDefi() {
    if (!CFG || MODE_TEST) return '';
    return '<div class="bloc"><h3>🏆 Défi inter-crèches</h3><p>Vous avez reçu un code de défi ? Chacun·e joue son tour quand ses horaires le permettent, sur le plateau commun de la crèche.</p>' +
      '<div class="actions" style="margin-top:10px"><button class="bt" id="btnDefi" type="button">🏆 <span>Jouer pour le défi</span></button></div></div>';
  }
  /* d = défi ouvert par son code (étape 2 : choix de la crèche) ; sinon saisie du code */
  async function ecranDefi(d, erreur) {
    btnFin.hidden = true;
    var h = '<section class="accueil"><div class="big" aria-hidden="true">🏆</div><h2>Défi inter-crèches</h2>' +
      (erreur ? '<div class="bloc erreur" role="alert">⚠ ' + esc(erreur) + '</div>' : '');
    if (!d) {
      h += '<div class="bloc"><div class="noms"><label>Code du défi <input id="codeDefi" type="text" maxlength="12" autocapitalize="characters" autocomplete="off" ' +
        'style="text-transform:uppercase;letter-spacing:3px;font-weight:800"></label></div></div>' +
        '<div class="actions"><button class="bt bt-gros" id="btnDefiOk" type="button">Continuer</button><button class="bt bt-second" id="btnDefiRetour" type="button">Retour</button></div></section>';
      app.innerHTML = h;
      on('btnDefiRetour', function () { ecranAccueil(); });
      on('btnDefiOk', async function () {
        var code = (document.getElementById('codeDefi').value || '').trim();
        if (!code) { ecranDefi(null, 'Saisissez le code du défi.'); return; }
        try {
          var r = await rpcDefi('kk_jeu_defi_ouvrir', { p_code: code });
          var def = r && r[0];
          if (!def) { ecranDefi(null, 'Code inconnu : vérifiez-le auprès de la direction.'); return; }
          if (!def.ouvert) { ecranDefi(null, 'Ce défi n\'est ouvert que du ' + dateFr(def.debut) + ' au ' + dateFr(def.fin) + '.'); return; }
          def.code = code;
          ecranDefi(def, '');
        } catch (e) { ecranDefi(null, 'Impossible de joindre le serveur (' + e.message + ').'); }
      });
      return;
    }
    h += '<div class="bloc"><h3>' + esc(d.titre) + '</h3><p>Du ' + esc(dateFr(d.debut)) + ' au ' + esc(dateFr(d.fin)) + '. Quelle est votre crèche ?</p><div class="choix-liste" role="group" aria-label="Crèche">' +
      d.creches.map(function (c, i) {
        return '<button class="choix" type="button" data-creche="' + i + '"><span class="ic" aria-hidden="true">🏠</span><span><b>' + esc(c) + '</b></span></button>';
      }).join('') + '</div></div><div class="actions"><button class="bt bt-second" id="btnDefiRetour" type="button">Retour</button>' +
      '<a class="bt bt-second" href="jeu-defi-generique.html?code=' + encodeURIComponent(d.code || '') + '" target="_blank" rel="noopener">🎬 <span>Voir le générique</span></a></div></section>';
    app.innerHTML = h;
    on('btnDefiRetour', function () { ecranDefi(null, ''); });
    app.querySelectorAll('[data-creche]').forEach(function (b) {
      b.addEventListener('click', function () {
        var cr = d.creches[+b.getAttribute('data-creche')], eff = +((d.effectifs || {})[cr]) || 0;
        config.defi = { id: d.id, titre: d.titre, graine: d.graine, code: d.code, creche: cr, nb_min: d.nb_min, fin: d.fin, effectif: eff };
        config.coop = true; config.public = 'equipe'; config.chrono = 60;
        ecranTourDefi('');
      });
    });
  }
  /* Tableau de suivi du défi : la première crèche arrivée à la case 41 gagne, les autres sont classées par case atteinte */
  function heureFr(iso) { try { return new Date(iso).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
  function defiSuiviHtml(rows) {
    var medailles = ['🥇', '🥈', '🥉'], rang = 0;
    return '<table class="classement"><thead><tr><th scope="col">Rang</th><th scope="col">Crèche</th><th scope="col">Plateau</th><th scope="col">Réponses justes</th><th scope="col">Tours joués</th></tr></thead><tbody>' +
      rows.map(function (r) {
        if (!r.nb_tours) return '<tr><td>—</td><td>' + esc(r.creche) + '</td><td colspan="3" style="color:var(--muted)">n\'a pas encore commencé</td></tr>';
        var pct = r.total ? r.ok + '/' + r.total : '—';
        if (!r.arrivee) return '<tr><td>…</td><td>' + esc(r.creche) + '</td><td>' + r.pos + '/' + FIN + '</td><td>' + pct + '</td><td>' + r.nb_tours + ' · tour de table ' + r.manche + '</td></tr>';
        rang++;
        return '<tr' + (rang === 1 ? ' class="premier"' : '') + '><td>' + (medailles[rang - 1] || rang) + '</td><td>' + esc(r.creche) + '</td><td>🏁 ' + FIN + '/' + FIN + ' · ' + esc(heureFr(r.arrivee_le)) + '</td><td>' + pct + '</td><td>' + r.nb_tours + '</td></tr>';
      }).join('') + '</tbody></table>';
  }
  /* Écran « Mon tour » : état du plateau de la crèche, qui a déjà joué, prénom puis lancement du tour */
  async function ecranTourDefi(erreur) {
    btnFin.hidden = true;
    var d = config.defi;
    app.innerHTML = '<div class="accueil"><p class="sous">Chargement du défi…</p></div>';
    var tours, suivi;
    try {
      tours = await rpcDefi('kk_jeu_defi_etat', { p_code: d.code, p_creche: d.creche }) || [];
      suivi = await rpcDefi('kk_jeu_defi_suivi', { p_code: d.code }) || [];
    } catch (e) {
      app.innerHTML = '<section class="accueil"><div class="big" aria-hidden="true">🏆</div><div class="bloc erreur" role="alert">⚠ Impossible de joindre le serveur (' + esc(e.message) + ').</div>' +
        '<div class="actions"><button class="bt" id="btnTourRetente" type="button">Réessayer</button><button class="bt bt-second" id="btnTourQuitter" type="button">Retour</button></div></section>';
      on('btnTourRetente', function () { ecranTourDefi(''); });
      on('btnTourQuitter', function () { config.defi = null; config.coop = false; ecranAccueil(); });
      return;
    }
    var eff = d.effectif || 8, caseNow = tours.length ? tours[tours.length - 1].case_apres : 0;
    var arrivee = caseNow >= FIN, manche = Math.floor(tours.length / eff);   // tours de table déjà terminés
    var nbJoue = {}, noms = [];
    tours.forEach(function (t) { var k = t.joueur.toLowerCase(); if (!nbJoue[k]) { nbJoue[k] = 0; noms.push(t.joueur); } nbJoue[k]++; });
    var attendus = manche ? noms.filter(function (n) { return nbJoue[n.toLowerCase()] === manche; }) : [];   // reste à jouer ce tour de table
    var dejaCeTour = tours.length - manche * eff;
    var h = '<section class="accueil"><div class="big" aria-hidden="true">🏆</div><h2>' + esc(d.titre) + '</h2>' +
      (erreur ? '<div class="bloc erreur" role="alert">⚠ ' + esc(erreur) + '</div>' : '') +
      '<div class="bloc"><h3>🏠 ' + esc(d.creche) + '</h3><p>Plateau de l\'équipe : <b>case ' + caseNow + '/' + FIN + '</b>. ' +
      (arrivee ? '' : 'Tour de table <b>' + (manche + 1) + '</b> : <b>' + dejaCeTour + '/' + eff + '</b> collègue' + (dejaCeTour > 1 ? 's ont' : ' a') + ' déjà joué.') + '</p>' +
      '<p style="font-size:13px;color:var(--muted);margin-top:6px">But : <b>arriver à la case ' + FIN + ' avant les autres crèches</b>. Chacun·e joue un lancer de dé et une question (1 min) quand ses horaires le permettent, jusqu\'au ' + esc(dateFr(d.fin)) + '. ' +
      'On ne rejoue que lorsque <b>toute l\'équipe</b> a joué le tour de table en cours. Les bonnes réponses seront communiquées à la fin du défi.</p></div>';
    if (arrivee) h += '<div class="bloc"><h3>🏁 Votre crèche a atteint l\'arrivée !</h3><p>Bravo à toute l\'équipe. Voici le classement du défi.</p></div>';
    else if (manche && dejaCeTour >= eff) h += '<div class="bloc"><h3>Tour de table terminé</h3><p>Toute l\'équipe a joué : le prochain tour de table peut commencer.</p></div>';
    if (!arrivee) {
      var libres = manche ? attendus : null;
      h += '<div class="bloc"><h3>À vous de jouer</h3><div class="noms">' + (libres
        ? (libres.length ? '<label>Votre prénom <select id="prenomDefi">' + libres.map(function (n) { return '<option>' + esc(n) + '</option>'; }).join('') + '</select></label>'
          : '<p>Tout le monde a déjà joué ce tour de table.</p>')
        : '<label>Votre prénom <input id="prenomDefi" type="text" maxlength="24" autocomplete="given-name"></label>') + '</div></div>' +
        ((libres && !libres.length) ? '' : '<div class="actions"><button class="bt bt-gros" id="btnTourJouer" type="button">🎲 <span>Jouer mon tour</span></button></div>');
    }
    h += '<div class="bloc"><h3>Suivi du défi</h3>' + defiSuiviHtml(suivi) + '</div>' +
      '<div class="actions"><button class="bt bt-second" id="btnTourQuitter" type="button">Quitter le défi</button></div></section>';
    app.innerHTML = h;
    on('btnTourQuitter', function () { config.defi = null; config.coop = false; ecranAccueil(); });
    on('btnTourJouer', function () {
      var nom = (document.getElementById('prenomDefi').value || '').trim();
      if (!nom) { ecranTourDefi('Saisissez votre prénom.'); return; }
      if ((nbJoue[nom.toLowerCase()] || 0) > manche) { ecranTourDefi(nom + ' a déjà joué ce tour de table : attendez que toute l\'équipe ait joué.'); return; }
      if (manche && (nbJoue[nom.toLowerCase()] || 0) < manche) { ecranTourDefi('Ce prénom n\'a pas joué les tours de table précédents.'); return; }
      demarrerTourDefi(nom, tours);
    });
  }
  function demarrerTourDefi(nom, tours) {
    var d = config.defi, rang = tours.length + 1, caseAvant = tours.length ? tours[tours.length - 1].case_apres : 0, vus = {};
    tours.forEach(function (t) { (vus[t.cat] = vus[t.cat] || []).push(t.carte_id); });
    hote = true;
    etat = nouvelEtat({ public: 'equipe', joueurs: [{ id: 'solo', nom: nom, pion: PIONS[0], pos: caseAvant, feuilles: 0, passe: false }],
      defiTour: { rang: rang, joueur: nom, caseAvant: caseAvant } });
    etat.vus = vus; etat.budget = rang; etat.nbTours = rang - 1; etat.nbDes = rang - 1;   // même dé et même question que les autres crèches à ce rang
    garderEveille();
    maj();
    boucle();
  }
  var MSG_TOUR = { ok: 'Votre réponse est enregistrée. Merci ! Les bonnes réponses seront communiquées à la fin du défi.',
    rang_pris: 'Un·e collègue a joué en même temps que vous : votre tour n\'a pas été retenu. Revenez au défi et relancez votre tour.',
    etat_perime: 'Le plateau a changé pendant votre tour : votre tour n\'a pas été retenu. Revenez au défi et relancez-le.',
    deja_joue: 'Ce prénom a déjà joué ce tour de table : attendez que toute l\'équipe ait joué. Votre tour n\'a pas été retenu.',
    prenom_inconnu: 'Ce prénom n\'a pas joué les tours de table précédents : votre tour n\'a pas été retenu.',
    arrivee_atteinte: 'Votre crèche a déjà atteint l\'arrivée : votre tour n\'a pas été retenu.',
    hors_periode: 'Le défi est terminé (ou pas encore ouvert) : votre tour n\'a pas été retenu.',
    code_inconnu: 'Code de défi inconnu.', creche_inconnue: 'Crèche inconnue pour ce défi.',
    nom_invalide: 'Prénom invalide.', valeurs_invalides: 'Résultat refusé (valeurs invalides).' };
  /* Fin du tour : on enregistre automatiquement, sans afficher la bonne réponse */
  function rendreBilanDefi() {
    if (document.getElementById('defiSuivi')) return;        // déjà affiché
    if (!voile.hidden) fermerModale();
    var d = etat.defi, t = etat.defiTour, r = etat.defiRes;
    app.innerHTML = '<section class="bilan"><div class="accueil"><div class="big" aria-hidden="true">🏆</div></div><h2>Merci ' + esc(t.joueur) + ' !</h2>' +
      '<p class="sous" id="defiMsg" style="text-align:center">Envoi de votre réponse…</p><div id="defiSuivi"></div>' +
      '<div class="actions"><button class="bt bt-second" id="btnDefiEncore" type="button" hidden>🔁 <span>Réessayer l\'envoi</span></button>' +
      '<button class="bt bt-gros" id="btnDefiBack" type="button" hidden>Retour au défi</button></div></section>';
    window.scrollTo(0, 0);
    var msg = document.getElementById('defiMsg');
    on('btnDefiBack', function () { fermerCanal(); oublier(); config.defi = d; config.coop = true; config.public = 'equipe'; config.chrono = 60; etat = null; hote = true; ecranTourDefi(''); });
    async function envoyer() {
      document.getElementById('btnDefiEncore').hidden = true;
      msg.textContent = 'Envoi de votre réponse…';
      if (!r) { msg.textContent = 'Votre tour n\'a pas été terminé : rien n\'a été enregistré.'; document.getElementById('btnDefiBack').hidden = false; return; }
      try {
        var rep = await rpcDefi('kk_jeu_defi_jouer', { p_code: d.code, p_creche: d.creche, p_joueur: t.joueur, p_rang: t.rang, p_case_avant: t.caseAvant,
          p_de: etat.defiDe || 1, p_case_apres: Math.min(FIN, etat.joueurs[0].pos), p_cat: r.cat, p_carte_id: r.id, p_ok: r.ok, p_temps: r.temps });
        msg.textContent = MSG_TOUR[rep] || ('Réponse inattendue : ' + rep);
        if (rep === 'ok' && etat.joueurs[0].pos >= FIN) msg.textContent = '🏁 Votre crèche a atteint l\'arrivée ! ' + msg.textContent;
        if (rep === 'ok') {
          essayer(function () { localStorage.removeItem(CLE); });
          var suivi = await rpcDefi('kk_jeu_defi_suivi', { p_code: d.code }) || [];
          document.getElementById('defiSuivi').innerHTML = '<div class="bloc"><h3>Suivi du défi</h3>' + defiSuiviHtml(suivi) + '</div>';
        }
        document.getElementById('btnDefiBack').hidden = false;
      } catch (e) {
        msg.textContent = 'Envoi impossible (' + e.message + '). Votre réponse est gardée : réessayez.';
        document.getElementById('btnDefiEncore').hidden = false;
      }
    }
    on('btnDefiEncore', envoyer);
    envoyer();
  }
  function blocFacon() {
    function b(coop, ico, titre, desc) {
      return '<button class="choix" type="button" data-facon="' + (coop ? 'coop' : 'opp') + '" aria-pressed="' + (!!config.coop === coop) + '">' +
        '<span class="ic" aria-hidden="true">' + ico + '</span><span><b>' + esc(titre) + '</b><small>' + esc(desc) + '</small></span></button>';
    }
    return '<div class="bloc"><h3>2. Façon de jouer</h3><div class="choix-liste" role="group" aria-label="Façon de jouer">' +
      b(false, '⚔️', 'En opposition', "Chaque équipe avance de son côté : la première arrivée gagne, avec un classement à la fin") +
      b(true, '🤝', 'En collaboration', "Tout le groupe avance ensemble : atteignez l'eucalyptus avant la fin des " + TOURS_COOP + ' tours') +
      '</div></div>';
  }
  function blocChrono() {
    var h = '<div class="bloc"><h3>3. ⏱ Temps pour répondre</h3><div class="chrono-choix" role="group" aria-label="Temps pour répondre">';
    [[0, 'Sans limite'], [30, '30 s'], [60, '1 min'], [90, '1 min 30']].forEach(function (o) {
      h += '<button class="choix" type="button" data-chrono="' + o[0] + '" aria-pressed="' + (config.chrono === o[0]) + '">' + o[1] + '</button>';
    });
    return h + '</div><p style="font-size:13px;color:var(--muted);margin-top:8px">Quand le temps est écoulé, la question compte comme une mauvaise réponse.</p></div>';
  }
  function on(id, fn) { var e = document.getElementById(id); if (e) e.addEventListener('click', fn); }
  function modeBouton(mode, ico, titre, desc) {
    return '<button class="choix" type="button" data-mode="' + mode + '" aria-pressed="' + (config.mode === mode) + '">' +
      '<span class="ic" aria-hidden="true">' + ico + '</span><span><b>' + esc(titre) + '</b><small>' + esc(desc) + '</small></span></button>';
  }
  function changerNb(d) {
    lireChamps();
    config.nb = Math.max(2, Math.min(MAX_LOCAL, config.nb + d));
    document.getElementById('nb').textContent = config.nb;
    dessinerNoms();
  }
  function dessinerNoms() {
    var h = '';
    for (var i = 0; i < config.nb; i++) {
      h += '<label><span class="pion" aria-hidden="true">' + PIONS[i] + '</span><span style="position:absolute;left:-9999px">Nom de l\'équipe ' + (i + 1) + '</span>' +
        '<input type="text" maxlength="24" value="' + esc(config.noms[i] || '') + '" placeholder="Équipe ' + (i + 1) + '" autocomplete="off"></label>';
    }
    document.getElementById('noms').innerHTML = h;
  }

  function demarrerLocal() {
    lireChamps();
    var joueurs = [];
    for (var i = 0; i < config.nb; i++) {
      var nom = (config.noms[i] || '').trim() || ('Équipe ' + (i + 1));
      joueurs.push({ id: 'l' + i, nom: nom, pion: PIONS[i], pos: 0, feuilles: 0, passe: false });
    }
    hote = true;
    etat = nouvelEtat({ public: config.public, joueurs: joueurs });
    garderEveille();
    maj();
    boucle();
  }

  /* ───────── Partie en ligne : animateur ───────── */
  function genererCode() {
    var c = '';
    for (var i = 0; i < 5; i++) c += LETTRES_CODE.charAt(Math.floor(Math.random() * LETTRES_CODE.length));
    return c;
  }
  async function creerEnLigne() {
    lireChamps();
    var nom = (config.nom || '').trim();
    if (!nom) { config.erreur = 'Saisissez votre prénom.'; ecranAccueil(); return; }
    var code = genererCode();
    app.innerHTML = '<div class="accueil"><p class="sous">Création de la partie…</p></div>';
    try { canal = await ouvrirCanal(code, surMessage); }
    catch (e) { config.erreur = "Impossible de créer la partie en ligne (" + e.message + ")."; ecranAccueil(); return; }
    hote = true;
    config.code = code;
    etat = nouvelEtat({ phase: 'lobby', public: config.public, enligne: true, code: code,
      joueurs: [{ id: monId, nom: nom, pion: PIONS[0], pos: 0, feuilles: 0, passe: false }] });
    garderEveille();
    maj();
  }
  function pionLibre() {
    for (var i = 0; i < PIONS.length; i++) {
      if (!etat.joueurs.some(function (j) { return j.pion === PIONS[i]; })) return PIONS[i];
    }
    return '🐾';
  }
  function accueillir(p) {
    if (!p.id || !etat) return;
    var nom = String(p.nom || '').trim().slice(0, 24) || 'Joueur';
    var j = etat.joueurs.find(function (x) { return x.id === p.id; });
    if (j) { if (etat.phase === 'lobby') j.nom = nom; }
    else if (etat.phase === 'lobby' && etat.joueurs.length < MAX_LIGNE) {
      etat.joueurs.push({ id: p.id, nom: nom, pion: pionLibre(), pos: 0, feuilles: 0, passe: false });
    } else {
      canal.send('refus', { id: p.id, raison: etat.phase === 'lobby' ? 'La partie est complète (' + MAX_LIGNE + ' joueur·ses).' : 'La partie a déjà commencé.' });
      return;
    }
    maj();
  }
  function lancerPartieEnLigne() {
    if (!hote || etat.phase !== 'lobby' || etat.joueurs.length < 2) return;
    etat.phase = 'jeu';
    etat.tour = 0;
    maj();
    boucle();
  }

  /* ───────── Partie en ligne : joueur ───────── */
  async function rejoindre(code, nom) {
    code = String(code || '').toUpperCase().replace(/[^A-Z]/g, '');
    nom = String(nom || '').trim();
    config.code = code; config.nom = nom; config.mode = 'rejoindre';
    if (code.length !== 5) { config.erreur = 'Le code comporte 5 lettres.'; ecranAccueil(); return; }
    if (!nom) { config.erreur = 'Saisissez votre prénom.'; ecranAccueil(); return; }
    app.innerHTML = '<div class="accueil"><div class="big" aria-hidden="true">🔑</div><p class="sous">Connexion à la partie ' + esc(code) + '…</p></div>';
    try { canal = await ouvrirCanal(code, surMessage); }
    catch (e) { config.erreur = 'Connexion impossible (' + e.message + ').'; ecranAccueil(); return; }
    hote = false;
    etat = null;
    essayer(function () { sessionStorage.setItem(CLE_CLIENT, JSON.stringify({ code: code, nom: nom })); });
    garderEveille();
    envoyerJoin();
    setTimeout(function () {
      if (!etat && canal && !hote) { fermerCanal(); config.erreur = "Aucune partie trouvée avec ce code (ou l'animateur n'est pas connecté)."; ecranAccueil(); }
    }, 7000);
  }
  function quitterEnLigne(raison) {
    fermerCanal();
    essayer(function () { sessionStorage.removeItem(CLE_CLIENT); });
    etat = null; hote = true;
    config.erreur = raison || '';
    ecranAccueil();
  }

  async function reprendre(sauvee) {
    etat = sauvee; hote = true;
    etat.carte = null; etat.de = null;
    if (etat.enligne) {
      etat.joueurs[0].id = monId;                       // l'animateur est toujours le premier joueur
      config.code = etat.code;
      try { canal = await ouvrirCanal(etat.code, surMessage); }
      catch (e) { etat = null; config.erreur = 'Reconnexion impossible (' + e.message + ').'; ecranAccueil(); return; }
    }
    garderEveille();
    maj();
    if (etat.phase === 'jeu') boucle();
  }

  /* ───────── Affichage ───────── */
  function rendre() {
    if (!etat) return;
    btnFin.hidden = !(etat.phase === 'jeu' && estAnimateur() && !enDefi());
    if (etat.phase === 'lobby') { rendreLobby(); return; }
    if (etat.phase === 'bilan') { if (etat.defiTour) rendreBilanDefi(); else rendreBilan(); return; }
    rendreJeu();
  }

  function rendreLobby() {
    if (!voile.hidden) fermerModale();
    var lien = lienPartie();
    var h = '<section class="accueil"><div class="big" aria-hidden="true">🎉</div><h2>Salle d\'attente</h2>' +
      '<div class="bloc" style="text-align:center"><p>Code de la partie · ' + (etat.coop ? '🤝 en collaboration' : '⚔️ en opposition') + '</p><div class="code-grand" aria-label="Code ' + esc(etat.code.split('').join(' ')) + '">' + esc(etat.code) + '</div>' +
      '<div class="qr" id="qr" role="img" aria-label="QR code pour rejoindre la partie"></div>' +
      '<p style="font-size:13px;color:var(--muted);margin-top:6px">Scannez le QR code avec l\'appareil photo du téléphone, ou ouvrez ce jeu, choisissez « Je rejoins une partie » et saisissez le code.</p>' +
      (hote ? '<div class="actions" style="margin-top:10px"><button class="bt bt-second" id="btnLien" type="button">🔗 Copier le lien</button>' +
        (navigator.share ? '<button class="bt bt-second" id="btnPartager" type="button">📤 Partager</button>' : '') + '</div>' : '') + '</div>' +
      '<div class="bloc"><h3>Joueur·ses (' + etat.joueurs.length + '/' + MAX_LIGNE + ')</h3><ul class="score">' +
      etat.joueurs.map(function (j) {
        return '<li><span class="p" aria-hidden="true">' + j.pion + '</span><span class="nom">' + esc(j.nom) + (j.id === monId ? ' (vous)' : '') + '</span>' + (j.id === etat.joueurs[0].id ? '<span class="case-n">animateur·rice</span>' : '') + '</li>';
      }).join('') + '</ul></div>';
    if (hote) {
      h += '<div class="actions"><button class="bt bt-gros" id="btnGo" type="button"' + (etat.joueurs.length < 2 ? ' disabled' : '') + '>🎲 <span>Lancer la partie</span></button></div>' +
        (etat.joueurs.length < 2 ? '<p class="sous" style="margin-top:8px">Il faut au moins 2 joueur·ses.</p>' : '');
    } else {
      h += '<p class="sous">En attente du lancement par ' + esc(nomJoueur(etat.joueurs[0])) + '…</p>';
    }
    h += '</section>';
    app.innerHTML = h;
    dessinerQr(lien);
    on('btnGo', lancerPartieEnLigne);
    on('btnLien', function () {
      var m = essayer(function () { return navigator.clipboard.writeText(lien); });
      if (m && m.then) m.then(function () { toast('Lien copié'); }, function () { toast(lien); }); else toast(lien);
    });
    on('btnPartager', function () { essayer(function () { navigator.share({ title: 'Le Sentier du Koala', text: 'Rejoins la partie ' + etat.code, url: lien }); }); });
  }
  /* QR code du lien de la partie (qrcodejs, comme les autres QR de l'application) ; dessiné une fois, puis réutilisé */
  function chargerQr() {
    return new Promise(function (ok) {
      if (window.QRCode) return ok(true);
      var s = document.createElement('script');
      s.src = LIB_QR; s.onload = function () { ok(!!window.QRCode); }; s.onerror = function () { ok(false); };
      document.head.appendChild(s);
    });
  }
  async function dessinerQr(lien) {
    var zone = document.getElementById('qr');
    if (!zone) return;
    if (qrCache.lien === lien && qrCache.node) { zone.appendChild(qrCache.node); return; }
    if (!(await chargerQr())) { zone.remove(); return; }       // sans bibliothèque : le code et le lien suffisent
    var n = document.createElement('div');
    new window.QRCode(n, { text: lien, width: 200, height: 200, colorDark: '#2B2740', colorLight: '#ffffff', correctLevel: window.QRCode.CorrectLevel.M });
    qrCache = { lien: lien, node: n };
    zone = document.getElementById('qr');
    if (zone) { zone.innerHTML = ''; zone.appendChild(n); }
  }
  function lienPartie() {
    var u = new URL(location.href);
    u.search = ''; u.hash = '';
    u.searchParams.set('code', etat.code);
    return u.href;
  }

  function squelette() {
    app.innerHTML = '<div class="jeu"><div id="plateau" class="plateau" role="img" aria-label="Plateau de jeu, 42 cases du départ à l\'arrivée"></div>' +
      '<div class="panneau"><div class="tour" id="tour"></div><ul class="score" id="score" aria-label="Score des joueurs"></ul>' +
      '<div class="legende" aria-hidden="true">' + Object.keys(THEMES).map(function (k) { return '<span class="l-' + k + '">' + THEMES[k].ico + ' ' + THEMES[k].nom + '</span>'; }).join('') + '</div></div></div>';
  }
  function rendreJeu() {
    if (!document.getElementById('plateau')) squelette();
    dessinerPlateau();
    dessinerPanneau();
    rendreCarte();
    if (etat.toast && etat.toast.n !== dernierToast) { dernierToast = etat.toast.n; toast(etat.toast.t); }
  }
  function coordonnees(i) {
    var r = Math.floor(i / COLONNES);
    var c = r % 2 === 0 ? i % COLONNES : COLONNES - 1 - (i % COLONNES);
    var rangees = Math.ceil((FIN + 1) / COLONNES);
    return { ligne: rangees - r, col: c + 1 };
  }
  function dessinerPlateau() {
    var h = '', cur = etat.joueurs[etat.tour];
    for (var i = 0; i <= FIN; i++) {
      var t = PLAN[i], p = coordonnees(i), ico, cl;
      if (t === 'depart') { ico = '🏠'; cl = 't-bord'; }
      else if (t === 'arrivee') { ico = '🌳'; cl = 't-bord'; }
      else { ico = THEMES[t].ico; cl = 't-' + t; }
      var pions = etat.joueurs.map(function (j) { return j.pos === i ? '<span>' + j.pion + '</span>' : ''; }).join('');
      h += '<div class="case ' + cl + (cur && cur.pos === i ? ' courant' : '') + (pions ? ' avec-pion' : '') + '" style="grid-row:' + p.ligne + ';grid-column:' + p.col + '">' +
        '<span class="n">' + i + '</span><span class="ic">' + ico + '</span><span class="pions">' + pions + '</span></div>';
    }
    document.getElementById('plateau').innerHTML = h;
  }
  function dessinerPanneau() {
    var j = etat.joueurs[etat.tour], actif = peutAgir(), ligne = enLigne(), msg;
    if (j.passe) msg = j.nom + ' passera son tour.';
    else if (etat.de && etat.de.roule) msg = 'Le dé roule…';
    else if (etat.de) msg = 'Résultat : ' + etat.de.valeur;
    else if (!ligne) msg = 'À vous de jouer ! Lancez le dé.';
    else msg = actif ? 'À vous de jouer ! Lancez le dé.' : 'Au tour de ' + j.nom + '.';
    var face = etat.de ? DES[etat.de.valeur - 1] : DES[5];
    var occupe = !!(etat.de || etat.carte) || (!actif);
    document.getElementById('tour').innerHTML = '<div class="qui">' + j.pion + ' ' + esc(j.nom) + (ligne && actif ? ' <small>(vous)</small>' : '') + '</div>' +
      '<div class="msg" aria-live="polite">' + esc(msg) + '</div>' +
      (etat.defiTour ? '<div class="coop-info">🏆 Défi · tour de ' + esc(j.nom) + ' · ' + esc(etat.defi.creche) + '</div>' : etat.coop ? '<div class="coop-info">🤝 En collaboration · ☀️ Tours restants : <b>' + Math.max(0, etat.budget - etat.nbTours) + '</b> · 🌿 Groupe : <b>' +
        etat.joueurs.reduce(function (t, x) { return t + x.feuilles; }, 0) + '</b></div>' : '') +
      '<div class="de-zone"><div class="de' + (etat.de && etat.de.roule ? ' roule' : '') + '" id="de" role="img" aria-label="Dé">' + face + '</div>' +
      '<button class="bt bt-gros" data-act="lancer" type="button"' + (occupe ? ' disabled' : '') + '>🎲 <span>Lancer le dé</span></button></div>' +
      (ligne && hote && !actif ? '<p style="margin-top:10px"><button class="bt bt-second" data-act="passer" type="button">⏭ Passer le tour de ' + esc(j.nom) + '</button></p>' : '');
    clearInterval(timerDe);
    if (etat.de && etat.de.roule) {
      timerDe = setInterval(function () { var d = document.getElementById('de'); if (d) d.textContent = DES[Math.floor(Math.random() * 6)]; }, 80);
    }
    document.getElementById('score').innerHTML = etat.joueurs.map(function (x, i) {
      return '<li class="' + (i === etat.tour ? 'actif' : '') + '"><span class="p" aria-hidden="true">' + x.pion + '</span>' +
        '<span class="nom">' + esc(x.nom) + (ligne && x.id === monId ? ' (vous)' : '') + '</span><span class="f">' + x.feuilles + ' 🌿</span>' +
        (etat.coop ? '' : '<span class="case-n">case ' + x.pos + '/' + FIN + '</span>') + '</li>';
    }).join('');
  }

  /* Carte affichée à tous ; seul le joueur dont c'est le tour peut répondre */
  function rendreCarte() {
    if (reglesOuvertes) return;
    var c = etat.carte;
    if (!c) { if (!voile.hidden) fermerModale(); derniereCarte = ''; clearInterval(timerChrono); chronoDebut = { id: null, t: 0 }; return; }
    var j = etat.joueurs[etat.tour], actif = peutAgir();
    var sig = JSON.stringify([c, actif, pistes === c.id, etat.tour]);
    if (sig === derniereCarte && !voile.hidden) return;
    derniereCarte = sig;
    var h = '', th;
    if (c.kind === 'q') {
      var q = CARTES[c.id], lettres = ['A', 'B', 'C'];
      th = THEMES[c.cat];
      h = '<span class="chip t-' + c.cat + '"><span aria-hidden="true">' + th.ico + '</span> ' + th.nom + '</span>' +
        '<h2 id="modaleTitre">' + esc(q.q) + '</h2>' +
        '<p class="aide">' + (c.rep !== null ? '' : (actif ? j.pion + ' ' + esc(j.nom) + ' : concertez-vous, puis choisissez une réponse.' : 'C\'est à ' + j.pion + ' ' + esc(j.nom) + ' de répondre. Vous pouvez en discuter ensemble !')) + '</p>' +
        (c.duree && c.rep === null ? '<div class="chrono" id="chrono" role="timer" aria-label="Temps restant"><span class="chrono-n" id="chronoN">' + c.duree + '</span><span class="chrono-barre"><i id="chronoB"></i></span></div>' : '') +
        '<div class="opts">';
      c.ordre.forEach(function (idx, i) {
        var texte = idx === 0 ? q.bon : q.mauvaises[idx - 1];
        var cls = 'opt', verdict = '';
        if (c.rep !== null && !enDefi()) {
          if (idx === 0) { cls += ' bon'; verdict = '<span class="verdict" aria-hidden="true">✓</span>'; }
          else if (i === c.rep) { cls += ' faux'; verdict = '<span class="verdict" aria-hidden="true">✗</span>'; }
        }
        h += '<button class="' + cls + '" type="button" data-act="repondre" data-i="' + i + '"' + ((c.rep !== null || !actif) ? ' disabled' : '') + '>' +
          '<span class="l" aria-hidden="true">' + lettres[i] + '</span><span>' + esc(texte) + '</span>' + verdict + '</button>';
      });
      h += '</div>';
      if (c.rep !== null) {
        var bon = c.rep >= 0 && c.ordre[c.rep] === 0;
        if (enDefi()) h += '<div class="resultat ok" role="status">' + (c.rep === -1 ? 'Temps écoulé ⏱ : ' : '') + 'Réponse enregistrée. Les bonnes réponses seront communiquées à la fin du défi.</div>' +
          '<div class="pied">' + (actif ? '<button class="bt" type="button" data-act="continuer" id="cont">Terminer mon tour</button>' : '') + '</div>';
        else h += '<div class="resultat ' + (bon ? 'ok' : 'ko') + '" role="status">' + (bon ? 'Bravo ! +1 🌿' : (c.rep === -1 ? 'Temps écoulé ⏱' : 'Pas tout à fait…') + (c.retour != null ? ' Retour ' + libelleCase(c.retour) + '.' : '')) + '</div>' +
          '<div class="retenir"><b>À retenir.</b> ' + esc(q.retenir) + '</div>' +
          '<div class="pied">' + (actif ? '<button class="bt" type="button" data-act="continuer" id="cont">Continuer</button>' : '<span class="aide">En attente de ' + esc(j.nom) + '…</span>') + '</div>';
      }
    } else if (c.kind === 'd') {
      var d = CARTES[c.id];
      th = THEMES.partage;
      h = '<span class="chip t-partage"><span aria-hidden="true">' + th.ico + '</span> ' + th.nom + '</span>' +
        '<h2 id="modaleTitre">' + esc(d.q) + '</h2>' +
        '<p class="aide">Pas de bonne ou mauvaise réponse : chacun·e s\'exprime à son tour, sans jugement.</p>' +
        (pistes === c.id ? '<div class="retenir">' + esc(d.retenir) + '</div>' : '') +
        '<div class="pied">' + (pistes === c.id ? '' : '<button class="bt bt-second" type="button" data-act="pistes">💡 Voir des pistes</button>') +
        (actif ? '<button class="bt" type="button" data-act="ok">Nous en avons parlé · +1 🌿</button>' : '<span class="aide">En attente de ' + esc(j.nom) + '…</span>') + '</div>';
    } else {
      var ch = CHANCE[c.idx];
      h = '<span class="chip t-chance"><span aria-hidden="true">🍀</span> Chance</span>' +
        '<h2 id="modaleTitre">' + esc(ch.t) + '</h2><p><b>' + esc(ch.e) + '</b></p>' +
        '<div class="pied">' + (actif ? '<button class="bt" type="button" data-act="ok">D\'accord</button>' : '<span class="aide">En attente de ' + esc(j.nom) + '…</span>') + '</div>';
    }
    ouvrirModale(h);
    var cont = document.getElementById('cont');
    if (cont) cont.focus();
    lancerChrono(c);
  }
  /* Compte à rebours affiché (chaque téléphone le compte de son côté ; c'est l'animateur qui tranche) */
  function lancerChrono(c) {
    clearInterval(timerChrono);
    if (!c || c.kind !== 'q' || !c.duree || c.rep !== null) return;
    if (chronoDebut.id !== c.id) chronoDebut = { id: c.id, t: Date.now() };
    function tic() {
      var n = document.getElementById('chronoN'), b = document.getElementById('chronoB'), z = document.getElementById('chrono');
      if (!n) { clearInterval(timerChrono); return; }
      var reste = Math.max(0, c.duree - (Date.now() - chronoDebut.t) / 1000);
      n.textContent = Math.ceil(reste);
      b.style.width = (100 * reste / c.duree) + '%';
      z.classList.toggle('urgent', reste <= 10);
      if (reste <= 0) clearInterval(timerChrono);
    }
    tic();
    timerChrono = setInterval(tic, 200);
  }
  function ouvrirModale(html) {
    if (voile.hidden) focusAvant = document.activeElement;
    modale.innerHTML = html;
    voile.hidden = false;
    modale.focus();
  }
  function fermerModale() {
    voile.hidden = true;
    modale.innerHTML = '';
    if (focusAvant && focusAvant.focus) essayer(function () { focusAvant.focus(); });
  }

  /* ───────── Bilan ───────── */
  /* Classement : l'arrivée en premier d'abord, puis la case atteinte, puis les feuilles ; ex æquo = même rang */
  function classementHtml() {
    var l = etat.joueurs.map(function (j, i) { return { j: j, arrive: i === etat.premier }; });
    l.sort(function (a, b) { return (b.arrive - a.arrive) || (b.j.pos - a.j.pos) || (b.j.feuilles - a.j.feuilles); });
    l.forEach(function (x, k) {
      var p = l[k - 1];
      x.rang = (k > 0 && !x.arrive && !p.arrive && p.j.pos === x.j.pos && p.j.feuilles === x.j.feuilles) ? p.rang : k + 1;
    });
    var medailles = ['🥇', '🥈', '🥉'];
    return '<div class="bloc"><h3>Classement</h3><table class="classement"><thead><tr><th scope="col">Rang</th><th scope="col">Équipe</th><th scope="col">Case</th>' +
      '<th scope="col">🌿</th><th scope="col">Réponses justes</th></tr></thead><tbody>' + l.map(function (x) {
        var j = x.j;
        return '<tr' + (x.rang === 1 ? ' class="premier"' : '') + '><td>' + (medailles[x.rang - 1] || x.rang) + '</td>' +
          '<td>' + j.pion + ' ' + esc(j.nom) + (enLigne() && j.id === monId ? ' (vous)' : '') + '</td>' +
          '<td>' + (x.arrive ? '🌳' : j.pos + '/' + FIN) + '</td><td>' + j.feuilles + '</td><td>' + ((j.total || 0) ? (j.ok || 0) + '/' + j.total : '—') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }
  function rendreBilan() {
    if (!voile.hidden) fermerModale();
    var joueurs = etat.joueurs;
    var coop = !!etat.coop, h;
    if (coop) {
      var total = joueurs.reduce(function (t, x) { return t + x.feuilles; }, 0);
      var okT = joueurs.reduce(function (t, x) { return t + (x.ok || 0); }, 0), toT = joueurs.reduce(function (t, x) { return t + (x.total || 0); }, 0);
      var epuise = etat.nbTours >= etat.budget, caseG = joueurs[0].pos;
      h = '<section class="bilan"><div class="accueil"><div class="big" aria-hidden="true">' + (etat.victoire ? '🎉' : '🌱') + '</div></div>' +
        '<h2>' + (etat.victoire ? 'Bravo, vous y êtes arrivés ensemble !' : (epuise ? 'Presque !' : 'Fin de la partie')) + '</h2>' +
        '<p class="sous" style="text-align:center;color:var(--muted)">' + (etat.victoire
          ? 'Le groupe a atteint le grand eucalyptus en ' + etat.nbTours + ' tours sur ' + etat.budget + '.'
          : (epuise ? 'Le temps est écoulé : le groupe était à la case ' + caseG + ' sur ' + FIN + '. Retentez en vous aidant des « à retenir ».' : 'Le groupe était à la case ' + caseG + ' sur ' + FIN + '.')) + '</p>' +
        '<div class="podium"><div class="prix"><div class="ic" aria-hidden="true">🌿</div><b>Feuilles du groupe</b>' + total + ' 🌿</div>' +
        '<div class="prix"><div class="ic" aria-hidden="true">✅</div><b>Bonnes réponses</b>' + (toT ? okT + ' sur ' + toT : '—') + '</div></div>' +
        '<div class="bloc"><h3>La contribution de chacun·e</h3><ul class="score">' + joueurs.map(function (x) {
          return '<li><span class="p" aria-hidden="true">' + x.pion + '</span><span class="nom">' + esc(x.nom) + (enLigne() && x.id === monId ? ' (vous)' : '') + '</span>' +
            '<span class="f">' + ((x.total || 0) ? (x.ok || 0) + '/' + x.total + ' ✓' : '—') + '</span><span class="f">' + x.feuilles + ' 🌿</span></li>';
        }).join('') + '</ul></div>';
    } else {
      var arrive = etat.premier >= 0 ? joueurs[etat.premier] : null;
      var meilleur = joueurs.reduce(function (m, x) { return x.feuilles > m.feuilles ? x : m; }, joueurs[0]);
      var gagnants = joueurs.filter(function (x) { return x.feuilles === meilleur.feuilles; });
      h = '<section class="bilan"><div class="accueil"><div class="big" aria-hidden="true">🌳</div></div>' +
        '<h2>' + (arrive ? 'Bravo, ' + esc(arrive.nom) + ' !' : 'Fin de la partie') + '</h2>' +
        '<p class="sous" style="text-align:center;color:var(--muted)">' + (arrive ? 'Arrivé·e en premier au grand eucalyptus.' : 'Voici le bilan de votre partie.') + '</p>' +
        '<div class="podium">' +
        (arrive ? '<div class="prix"><div class="ic" aria-hidden="true">' + arrive.pion + '</div><b>Le premier à l\'arrivée</b>' + esc(arrive.nom) + '</div>' : '') +
        '<div class="prix"><div class="ic" aria-hidden="true">🌿</div><b>Le plus de feuilles</b>' +
        gagnants.map(function (x) { return x.pion + ' ' + esc(x.nom); }).join(', ') + ' · ' + meilleur.feuilles + ' 🌿</div></div>' +
        classementHtml();
    }
    h += blocDefiBilan();
    h += '<div class="bloc"><h3>Vos résultats par thème</h3>';
    THEMES_QUIZ.concat(['partage']).forEach(function (k) {
      var s = etat.stats[k] || { ok: 0, total: 0 };
      var pct = s.total ? Math.round(100 * s.ok / s.total) : 0;
      h += '<div class="theme-ligne"><span>' + THEMES[k].ico + ' ' + THEMES[k].nom + '</span>' +
        '<span class="barre" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
        '<span class="v">' + (s.total ? s.ok + '/' + s.total : '—') + '</span></div>';
    });
    h += '</div>';

    var rates = etat.rates.map(function (id) { return CARTES[id]; }).filter(Boolean);
    h += '<div class="bloc"><h3>À retenir ' + (rates.length ? '(' + rates.length + ')' : '') + '</h3>';
    if (rates.length) {
      h += '<p>Les questions qui ont posé problème, avec la bonne réponse :</p><div class="revoir">' + rates.map(function (c) {
        return '<article><h4>' + THEMES[c.cat].ico + ' ' + esc(c.q) + '</h4><p class="r">✓ ' + esc(c.bon) + '</p><p>' + esc(c.retenir) + '</p></article>';
      }).join('') + '</div>';
    } else {
      h += '<p>Aucune erreur sur les questions : bravo, tout le monde est au point ! 🎉</p>';
    }
    h += '</div>';
    h += '<div class="bloc"><h3>Mon engagement</h3><p style="margin-bottom:8px">Une chose que je vais changer ou essayer dès demain :</p>' +
      '<label for="engagement" style="position:absolute;left:-9999px">Mon engagement</label>' +
      '<textarea id="engagement" maxlength="400" placeholder="Écrivez ici (rien n\'est enregistré)"></textarea></div>';
    h += '<div class="actions"><button class="bt bt-gros" id="btnRejouer" type="button">🔄 <span>Nouvelle partie</span></button>' +
      '<button class="bt bt-second" id="btnImprimer" type="button">🖨️ <span>Imprimer le bilan</span></button></div></section>';
    if (app.getAttribute('data-bilan') === String(etat.rev)) return;
    app.innerHTML = h;
    app.setAttribute('data-bilan', String(etat.rev));
    on('btnRejouer', function () { fermerCanal(); oublier(); etat = null; hote = true; app.removeAttribute('data-bilan'); ecranAccueil(); });
    on('btnImprimer', function () { window.print(); });
    on('btnDefiEnvoyer', defiEnvoyer);
    window.scrollTo(0, 0);
  }

  /* ───────── Clics, règles et en-tête ───────── */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b || !etat) return;
    var t = b.getAttribute('data-act');
    if (t === 'pistes') { if (etat.carte) { pistes = etat.carte.id; rendreCarte(); } return; }
    if (t === 'fermer-regles') { reglesOuvertes = false; fermerModale(); rendreCarte(); return; }
    var a = { type: t };
    if (b.getAttribute('data-i') != null) a.i = +b.getAttribute('data-i');
    agir(a);
  });
  document.getElementById('btnRegles').addEventListener('click', function () {
    reglesOuvertes = true;
    ouvrirModale('<h2 id="modaleTitre">Règles du jeu</h2>' +
      '<ol class="regles">' +
      '<li><b>But du jeu :</b> atteindre le grand eucalyptus 🌳 (case ' + FIN + ') en premier, en récoltant un maximum de feuilles 🌿.</li>' +
      '<li><b>À son tour</b>, le joueur lance le dé et avance de ce nombre de cases. En ligne, chacun voit le jeu en direct sur son téléphone.</li>' +
      '<li><b>Cases thèmes</b> (🧠 développement, 🎨 pédagogie, 🧼 protocoles, 👨‍👩‍👧 familles) : une question à 3 réponses. Concertez-vous avant de répondre, sans dépasser le temps affiché (si le chronomètre est activé : temps écoulé = mauvaise réponse). Bonne réponse : +1 🌿 et une case de bonus. Mauvaise réponse : retour à la case de départ du tour.</li>' +
      '<li><b>Case Partage</b> 💬 : un sujet à discuter, sans bonne ou mauvaise réponse. Celui qui anime la discussion gagne 1 🌿.</li>' +
      '<li><b>Case Chance</b> 🍀 : une carte surprise, bonne ou moins bonne.</li>' +
      '<li><b>Après chaque question</b>, lisez le « à retenir » : c\'est là que se passe l\'apprentissage.</li>' +
      '<li><b>En opposition :</b> le premier arrivé gagne, et celui qui a le plus de feuilles reçoit aussi un prix. Un classement de toutes les équipes est affiché à la fin.</li>' +
      '<li><b>En collaboration :</b> tout le groupe avance sur le même pion. Le groupe doit atteindre l\'eucalyptus avant la fin des ' + TOURS_COOP + ' tours, en s\'entraidant sur les questions. La bonne réponse de l\'un fait avancer tout le monde.</li>' +
      '<li><b>À la fin</b>, un bilan des points à retenir est affiché.</li>' +
      '</ol>' +
      '<p class="aide">Les contenus sont des repères généraux. En cas de doute, les protocoles de votre établissement et l\'avis des professionnels de santé prévalent.</p>' +
      '<div class="pied"><button class="bt" type="button" data-act="fermer-regles">Compris</button></div>');
  });
  btnFin.addEventListener('click', function () {
    if (!etat || !estAnimateur()) return;
    if (window.confirm('Terminer la partie maintenant et afficher le bilan ?')) agir({ type: 'fin' });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && reglesOuvertes) { reglesOuvertes = false; fermerModale(); if (etat) rendreCarte(); }
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible' || !canal) return;
    if (hote) diffuser(); else envoyerJoin();          // le téléphone se réveille : on se resynchronise
  });

  /* ───────── Démarrage ───────── */
  var paramCode = (new URLSearchParams(location.search).get('code') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5);
  if (paramCode && EN_LIGNE_DISPO) { config.mode = 'rejoindre'; config.code = paramCode; }
  var paramDefi = (new URLSearchParams(location.search).get('defi') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
  var partie = chargerSauvegarde();
  if (paramDefi && CFG && !MODE_TEST) {                 // lien du générique : on ouvre directement le défi avec son code
    ecranDefi(null, '');
    document.getElementById('codeDefi').value = paramDefi;
    document.getElementById('btnDefiOk').click();
  }
  else if (partie && partie.phase === 'bilan' && !paramCode) { etat = partie; hote = true; rendre(); }
  else ecranAccueil();
})();
