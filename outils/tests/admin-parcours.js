'use strict';
/*
 * Teste l'onglet « Parcours quiz » de admin.html : planning, quiz introuvables ou en brouillon,
 * publication en une fois, envoi de la semaine (un mail par quiz, mêmes personnes) et suivi.
 *
 *   node outils/tests/admin-parcours.js
 */
const { URL_BASE, ok, bilan, ouvrir, page } = require('./_commun');

const quiz = [];
for (let t = 1; t <= 8; t++) quiz.push({ id: 'p' + t, titre: `Thème ${t} · Projet`, bloc: 'pedagogie', ordre: t, publie: t === 4 || t === 1, description: '', cree_le: '2026-10-01' });
// Protocoles : thèmes 9 à 16 ; le thème 16 est absent pour tester l'avertissement.
for (let t = 9; t <= 15; t++) quiz.push({ id: 'r' + t, titre: `Thème ${t} · Protocole`, bloc: 'protocoles', ordre: t - 8, publie: t === 9 || t === 10, description: '', cree_le: '2026-10-01' });

const donnees = {
  quiz,
  questions: [],
  resultats: [
    { quiz_id: 'p1', prenom: 'Amina', nom: 'Diallo', creche: 'Toulon', passe_le: '2026-10-27' },
    { quiz_id: 'r9', prenom: 'Amina', nom: 'Diallo', creche: 'Toulon', passe_le: '2026-10-28' },
    { quiz_id: 'p4', prenom: 'amina', nom: 'diallo ', creche: 'Toulon', passe_le: '2026-11-17' },
    { quiz_id: 'p1', prenom: 'Max', nom: 'Roux', creche: 'Hyères', passe_le: '2026-10-27' },
    // Même personne (ref a) enregistrée avec une faute de nom : rattachée par la référence.
    { quiz_id: 'p5', prenom: 'Amina', nom: 'Dialo', creche: 'Toulon', passe_le: '2026-11-24', ref: 'a' },
    // Compte de test, sans envoi du parcours : ignoré.
    { quiz_id: 'p1', prenom: 'Compte', nom: 'de test', creche: 'Toulon', passe_le: '2026-10-27' },
  ],
  // Envois du parcours : Amina (thèmes 1, 9, 4), Max (1, 9), Sophie (1, 9, rien fait).
  envois_quiz: [
    ...['p1', 'r9', 'p4'].map(i => ({ kind: 'quiz', item_id: i, ref: 'a', prenom: 'Amina', nom: 'Diallo', creche: 'Toulon', statut: 'Salarié(e) en poste', envoye_le: '2026-10-26' })),
    ...['p1', 'r9'].map(i => ({ kind: 'quiz', item_id: i, ref: 'b', prenom: 'Max', nom: 'Roux', creche: 'Hyères', statut: 'Stagiaire', envoye_le: '2026-10-26' })),
    // Compte de test à qui le parcours a aussi été envoyé : masqué malgré l'envoi.
    ...['p1', 'r9'].map(i => ({ kind: 'quiz', item_id: i, ref: 't', prenom: 'Compte', nom: 'de test', creche: 'Toulon', statut: 'Salarié(e) en poste', envoye_le: '2026-10-26' })),
    // Nom de famille « Teste » : une vraie personne, qui reste affichée.
    ...['p1', 'r9'].map(i => ({ kind: 'quiz', item_id: i, ref: 'd', prenom: 'David', nom: 'Teste', creche: 'Toulon', statut: 'Salarié(e) en poste', envoye_le: '2026-10-26' })),
    ...['p1', 'r9'].map(i => ({ kind: 'quiz', item_id: i, ref: 'c', prenom: 'Sophie', nom: 'Martin', creche: 'Toulon', statut: 'Salarié(e) en poste', envoye_le: '2026-10-26' })),
  ],
};
const fonctions = {
  'liste-destinataires': {
    creches: [{ name: 'Toulon' }],
    destinataires: [
      { ref: 'a', civilite: 'Mme', prenom: 'Amina', nom: 'Diallo', email: 'amina@ex.fr', creche: 'Toulon', statut: 'Éducatrice' },
      { ref: 'b', civilite: 'M.', prenom: 'Max', nom: 'Roux', email: 'max@ex.fr', creche: 'Toulon', statut: 'Éducateur' },
      { ref: 'c', civilite: 'Mme', prenom: 'Sophie', nom: 'Martin', email: 'sophie@ex.fr', creche: 'Toulon', statut: 'Salarié(e) en poste', origine: 'employes', referent: true },
    ],
    envois: [],
  },
};

(async () => {
  const { navigateur, contexte } = await ouvrir(donnees, { session: true, fonctions }, { width: 1000, height: 900 });
  const erreurs = [], dialogues = [];
  const p = await page(contexte, erreurs, dialogues);
  await p.goto(`${URL_BASE}/admin.html`); await p.waitForTimeout(1500);

  ok((await p.locator('.tabs').innerText()).includes('Parcours quiz'), 'onglet « Parcours quiz » présent');
  await p.evaluate(() => goTab('parcours')); await p.waitForTimeout(600);
  const texte = await p.locator('#app').innerText();
  ok(texte.includes('Semaine 8') && texte.includes('Semaine 9') && texte.includes('26 – 30 oct.'), 'les 8 semaines et le rattrapage sont affichés');
  ok(texte.includes('1 quiz du planning sont introuvables'), 'le thème 16 manquant est signalé');
  ok(texte.includes('11 quiz du parcours sont encore en brouillon'), 'brouillons comptés : 15 quiz trouvés dont 4 publiés');

  // Semaine 2 = thèmes 2 et 13 : deux brouillons, envoi bloqué ; semaine 1 = thèmes 1 et 9 : prêt.
  const bouton = n => p.locator('.question-card', { hasText: `Semaine ${n} ` }).getByRole('button', { name: /Envoyer la semaine/ });
  ok(await bouton(2).isDisabled(), 'semaine 2 (brouillons) : envoi désactivé');
  ok(await bouton(5).isDisabled(), 'semaine 5 (quiz thème 16 absent) : envoi désactivé');
  ok(await bouton(1).isEnabled(), 'semaine 1 (deux quiz publiés) : envoi possible');
  const sondes = () => p.evaluate(() => window.__appels.filter(a => a.corps.sonde).length);

  // Suivi : « amina diallo » (casse, espace) est la même personne ; S1 complète, S4 à moitié.
  const suiviTable = p.locator('table', { hasText: 'Taux de réussite' });
  const ligneAmina = suiviTable.locator('tr', { hasText: 'Amina Diallo' });
  ok((await suiviTable.locator('tr', { hasText: 'Diallo' }).count()) === 1, 'une seule ligne pour Amina malgré la casse et les espaces');
  const cases = await ligneAmina.locator('td').allInnerTexts();
  ok(cases[1] === '✔' && cases[4] === '½' && cases[2] === '·', 'suivi : S1 ✔, S4 ½, S2 vide');

  // Bilan (au 18 nov. : semaine 1 terminée, semaine 4 en cours) : 2 personnes, Amina a passé thème 1, 9 et 4, Max thème 1.
  await p.evaluate(() => { window.__AUJOURDHUI = '2026-11-18'; renderParcours(); }); await p.waitForTimeout(300);
  const bilanTxt = await p.locator('#app').innerText();
  ok(bilanTxt.includes('Bilan') && bilanTxt.includes('ont fait au moins un quiz'), 'bilan affiché en tête');
  ok(/4\s*\n?\s*personnes à qui le parcours a été envoyé/.test(bilanTxt) && bilanTxt.includes('2/4 · 50 %') && bilanTxt.includes('1/4 · 25 %'), 'bilan : 4 personnes (compte de test exclu), thème 1 fait par 2 sur 4, thème 9 par 1 sur 4');
  ok(bilanTxt.includes('38 %'), 'bilan : 3 quiz faits sur 8 dus = 38 %');
  // Le suivi part des envois : Sophie (aucun résultat) y figure, le compte de test est ignoré, la faute de nom est rattachée par la référence.
  ok((await suiviTable.locator('tr', { hasText: 'Sophie Martin' }).count()) === 1, 'suivi : Sophie (parcours envoyé, aucun résultat) figure dans le tableau');
  ok((await suiviTable.locator('tr', { hasText: 'Compte' }).count()) === 0 && (await p.locator('#app').innerText()).includes('1 résultat ignoré'), 'suivi : le compte de test (avec ou sans envoi) est masqué, son résultat signalé');
  ok((await suiviTable.locator('tr', { hasText: 'David Teste' }).count()) === 1, 'suivi : « David Teste » (nom de famille) reste affiché');
  ok((await suiviTable.locator('tr', { hasText: 'Dialo' }).count()) === 0 && (await ligneAmina.locator('td').allInnerTexts())[5] === '½', 'suivi : « Amina Dialo » (même référence) rattachée à Amina');
  ok((await suiviTable.locator('tr', { hasText: 'Max Roux' }).innerText()).includes('Stagiaire'), 'suivi : le statut Stagiaire est affiché');

  // Retardataires : au 18 nov. 2026, seule la semaine 1 est terminée (thèmes 1 et 9, les seuls publiés avec 4 et 10).
  await p.evaluate(() => { window.__AUJOURDHUI = '2026-11-18'; renderParcours(); }); await p.waitForTimeout(300);
  const retard = await p.locator('#app').innerText();
  ok(retard.includes('Retardataires par crèche') && retard.includes('3 en retard, 1 à jour'), 'retardataires : 3 en retard (Max, Sophie, David Teste), 1 à jour (Amina)');
  const carteHyeres = p.locator('.question-card', { hasText: 'Hyères · 1 personne en retard' });
  ok((await carteHyeres.count()) === 1 && (await carteHyeres.innerText()).includes('Max Roux') && (await carteHyeres.innerText()).includes('Th. 9'), 'Max Roux : thème 9 à rattraper, dans la carte de sa crèche');
  ok((await carteHyeres.innerText()).includes('1/2') && !(await carteHyeres.innerText()).includes('Th. 4'), 'Max : 1/2 fait ; le thème 4 ne lui a pas été envoyé, donc pas réclamé');
  const carteToulon = p.locator('.question-card', { hasText: 'Toulon · 2 personnes en retard' });
  ok((await carteToulon.count()) === 1 && (await carteToulon.innerText()).includes('Sophie Martin') && (await carteToulon.innerText()).includes('0/2'), 'Sophie : 0/2, jamais commencé mais en retard');
  ok(!(await p.locator('.question-card', { hasText: 'en retard' }).allInnerTexts()).some(t => t.includes('Amina')), 'Amina (à jour) absente des retardataires');
  await p.evaluate(() => { window.__AUJOURDHUI = '2026-10-20'; renderParcours(); }); await p.waitForTimeout(300);
  ok((await p.locator('#app').innerText()).includes("Personne n'est en retard"), 'avant la fin de la semaine 1 : personne en retard');
  await p.evaluate(() => { delete window.__AUJOURDHUI; renderParcours(); }); await p.waitForTimeout(300);

  // Envoi de la semaine 1.
  await bouton(1).click(); await p.waitForTimeout(600);
  const envoi = await p.locator('#app').innerText();
  ok(envoi.includes('Thème 1 · Projet') && envoi.includes('Thème 9 · Protocole') && envoi.includes('2 mails par personne'), 'ancienne fonction (pas de réponse à la sonde) : repli sur deux mails');
  ok((await sondes()) === 1, 'la sonde est envoyée une fois');
  ok((await p.locator('#env-objet').inputValue()).includes('semaine 1'), 'objet prérempli avec la semaine');
  await p.locator('#env-all').check(); await p.waitForTimeout(200);
  await p.getByRole('button', { name: /Envoyer à 3 personnes/ }).click(); await p.waitForTimeout(800);
  const appels = await p.evaluate(() => window.__appels.filter(a => a.nom === 'envoyer-quiz' && !a.corps.sonde));
  ok(appels.length === 2 && appels[0].corps.item_id === 'p1' && appels[1].corps.item_id === 'r9', 'deux envois : thème 1 puis thème 9');
  ok(appels.every(a => a.corps.destinataires.length === 3), 'mêmes trois personnes pour chaque quiz');
  ok(appels[0].corps.objet.includes('Thème 1') && appels[1].corps.objet.includes('Thème 9') && !appels.some(a => /\{quiz\}/.test(a.corps.objet + a.corps.message)), '{quiz} remplacé par le titre dans l\'objet et le message');
  ok(appels.every(a => a.corps.message.includes('{lien}')), '{lien} conservé pour le serveur');
  ok((await p.locator('#app').innerText()).includes('6 envoyé'), 'récapitulatif : 6 mails envoyés');
  await p.getByRole('button', { name: 'Terminer' }).click(); await p.waitForTimeout(600);
  ok((await p.locator('h2').first().innerText()).includes('Parcours quiz'), 'Terminer ramène au parcours');

  // Publication en une fois.
  await p.getByRole('button', { name: /Publier les 11 quiz/ }).click(); await p.waitForTimeout(600);
  const maj = await p.evaluate(() => window.__ecritures.filter(e => e.op === 'update' && e.table === 'quiz').slice(-1)[0]);
  ok(maj && maj.patch.publie === true && maj.ids.length === 11, 'publication : les 11 brouillons du parcours passent en publié');
  ok(!(await p.locator('#app').innerText()).includes('encore en brouillon'), 'plus de brouillon affiché');

  ok(erreurs.length === 0, 'aucune erreur JavaScript' + (erreurs.length ? ' : ' + erreurs.join(' | ') : ''));
  await navigateur.close();

  // Fonction à jour (répond à la sonde) : un seul mail avec les deux liens.
  const seconde = await ouvrir(JSON.parse(JSON.stringify(donnees)), { session: true, fonctions, deuxLiens: true }, { width: 1000, height: 900 });
  const erreurs2 = [];
  const q = await page(seconde.contexte, erreurs2, []);
  await q.goto(`${URL_BASE}/admin.html`); await q.waitForTimeout(1500);
  await q.evaluate(() => goTab('parcours')); await q.waitForTimeout(600);
  await q.locator('.question-card', { hasText: 'Semaine 1 ' }).getByRole('button', { name: /Envoyer la semaine/ }).click(); await q.waitForTimeout(600);
  const ecran = await q.locator('#app').innerText();
  ok(ecran.includes('1 mail avec les 2 liens'), 'fonction à jour : un seul mail annoncé');
  const msg = await q.locator('#env-message').inputValue();
  ok(msg.includes('{lien}') && msg.includes('{lien2}') && msg.includes('{quiz2}'), 'modèle avec {lien} et {lien2}');
  ok(!(await q.locator('#env-objet').inputValue()).includes('{quiz}'), 'objet sans titre de quiz');
  ok((await q.locator('#env-apercu').innerText()).includes('Thème 9 · Protocole') && (await q.locator('#env-apercu').innerText()).includes('2e lien'), 'aperçu : titre du 2e quiz et 2e lien');
  await q.locator('#env-all').check(); await q.waitForTimeout(200);
  ok((await q.locator('#env-apercu').innerText()).includes('Sophie Martin'), 'aperçu : le référent est affiché');
  await q.getByRole('button', { name: /Envoyer à 3 personnes/ }).click(); await q.waitForTimeout(800);
  const envois = await q.evaluate(() => window.__appels.filter(a => a.nom === 'envoyer-quiz' && !a.corps.sonde));
  ok(envois.length === 1 && envois[0].corps.item_id === 'p1' && envois[0].corps.item_id_2 === 'r9', 'un seul appel avec les deux quiz');
  ok(envois[0].corps.destinataires.length === 3, 'pour les trois personnes');
  ok(!/\{quiz2?\}/.test(envois[0].corps.message) && envois[0].corps.message.includes('« Thème 1 · Projet »') && envois[0].corps.message.includes('« Thème 9 · Protocole »'), 'titres des deux quiz dans le message');
  ok(envois[0].corps.message.includes('{lien}') && envois[0].corps.message.includes('{lien2}'), '{lien} et {lien2} laissés au serveur');
  ok(envois[0].corps.message.includes('vu avec Sophie Martin.') && !/\{referent\}/.test(envois[0].corps.message), '{referent} remplacé par le référent de la crèche');
  ok(erreurs2.length === 0, 'aucune erreur JavaScript (fonction à jour)');
  await seconde.navigateur.close();
  bilan();
})();
