# quiz-protocoles

Application créée par David Bucari — © 2026 Koala Kids.

## Jeu de société

`admin.html` : administration en une page avec menu latéral (Accueil, Contenus, Parcours & suivi, Séances, Échanges, Jeu), bouton « Nouvel envoi », contenus en tableau (publication par interrupteur, actions groupées, tiroir de détail), matrice de parcours avec relance de la sélection. Les écrans de modification, d'envoi et de séance gardent leur fonctionnement d'origine.

`jeu-societe.html` (+ dossier `jeu-societe/`) : jeu « Le Sentier du Koala », copie autonome de celui du dépôt gestion-stock. Affiché dans l’onglet **Jeu** de `admin.html` (iframe `?integre=1`) et partageable par lien. Les cartes sont dans `jeu-societe/jeu-societe-cartes.js`.

### Jeu en ligne (chacun sur son téléphone)

Le jeu a deux modes : un seul appareil, ou **chacun sur son téléphone**. En ligne, l'appareil de l'animateur fait tourner la partie (il est l'arbitre) et diffuse l'état par **Supabase Realtime Broadcast** (canal `kkjeu-<code à 5 lettres>`, 8 joueurs maximum) ; chaque téléphone affiche le plateau en direct et n'envoie que ses actions (dé, réponse) quand c'est son tour. Rien n'est écrit en base. Configuration : `window.KK_JEU_SUPABASE` dans `jeu-societe.html` (sans elle, le mode en ligne est masqué). Si l'animateur ferme son navigateur, la partie s'arrête ; il peut la reprendre avec le même code, et un joueur revient avec le lien `jeu-societe.html?code=ABCDE`. L'option `?test=bc` remplace Supabase par un canal local entre onglets, pour les essais.

La salle d’attente affiche aussi un **QR code** du lien de la partie (qrcodejs depuis cdnjs, comme dans gestion-stock) ; sans la bibliothèque, le code et le lien restent disponibles.

### Défi inter-crèches du mois

Chaque mois, la direction crée un défi (onglet **Jeu** de `admin.html` › « Défi inter-crèches du mois » : titre, **code**, période, crèches invitées avec leur **effectif**). Chaque membre de l'équipe joue **son tour** (un lancer de dé et une question de 1 min) **quand ses horaires le permettent**, sur le **plateau commun de sa crèche** : sur l'accueil du jeu, « Jouer pour le défi » demande le code, la crèche, puis le prénom (`ecranDefi`, `ecranTourDefi`, `demarrerTourDefi`, `rendreBilanDefi`, `jeu-societe/jeu-societe.js`). **But : arriver à la case 41, la première crèche arrivée gagne.** On rejoue par **tours de table** : un·e joueur·se ne rejoue que lorsque toute l'équipe (effectif de la crèche, 8 si non renseigné) a joué le tour de table en cours, une seule fois chacun·e par tour de table (`sql/jeu_defi_rejouer.sql` ; dès le 2ᵉ tour de table le jeu propose la liste des prénoms qui n'ont pas encore joué) ; une crèche arrivée ne joue plus ; le pion part de la case du dernier tour. Le **tirage est identique pour toutes les crèches à rang égal** (graine du défi + rang du tour : dé, carte, ordre des réponses ; `alea` / `hasher`), donc rien à retenir par cœur et la case ne dépend que des réponses ; chaque tour pose une question (cases chance / partage / départ tirent un thème dans la graine). **La bonne réponse n'est jamais montrée ni renvoyée** pendant le défi (l'équipe la communique à la clôture). Le tour est enregistré automatiquement (`kk_jeu_defi_jouer`, table `jeu_defis_tours`, un tour par ligne : prénom, dé, cases, thème, carte, juste ou non) ; deux collègues jouant en même temps = le second est invité à relancer (`rang_pris`). Classement : crèches arrivées à la case 41 (la plus rapide d'abord, heure du tour qui atteint l'arrivée), puis case atteinte, puis % de bonnes réponses ; l'effectif ne plafonne plus les tours, il fixe la taille d'un tour de table. Admin : « Modifier les effectifs », « Retirer le dernier tour » (tour saisi par erreur), « Remettre à zéro » une crèche. SQL, à appliquer à la main dans le projet quiz, **une partie à la fois** : `sql/jeu_defi_mensuel.sql` (4 parties), `sql/jeu_defi_effectifs.sql` (4 parties), `sql/jeu_defi_tours.sql` (4 parties), `sql/jeu_defi_rejouer.sql` (3 parties, à appliquer après ; elle rend aussi les tables lisibles par l'admin, `grant … to authenticated`) ; la partie 5 de `jeu_defi_tours.sql`, en commentaire, retire l'ancien enregistrement d'une partie unique une fois le nouveau jeu en ligne). Le jeu n'accède aux tables que par les fonctions `kk_jeu_defi_ouvrir` / `_etat` / `_jouer` / `_suivi`, protégées par le code. Limites : le résultat d'un tour est envoyé par le navigateur du joueur (contrôles de cohérence en base : période, crèche, rang, case de départ, un prénom une fois par tour de table ; pas de preuve de partie) ; ajouter ou retirer des cartes en cours de défi change le tirage (à éviter).

Chronomètre de réponse : réglé à l’accueil (sans limite, 30 s, 1 min, 1 min 30 ; 1 min par défaut). En ligne, chaque téléphone affiche son compte à rebours et c’est l’animateur qui tranche : temps écoulé = mauvaise réponse (retour à la case de départ du tour).

Deux façons de jouer (réglées à l’accueil) : **en opposition** (la première équipe arrivée gagne, classement final avec case atteinte, feuilles et réponses justes) ou **en collaboration** (un seul pion pour tout le groupe, qui doit atteindre l’eucalyptus avant la fin de `TOURS_COOP` = 16 tours ; bilan avec la contribution de chacun·e). Le nombre de tours se règle dans `jeu-societe/jeu-societe.js`.

Cartes **sommeil** et **alimentation** : rangées dans les thèmes existants (développement, pédagogie, protocoles, familles) et à la fin de `jeu-societe/jeu-societe-cartes.js`, avec deux sujets de discussion. Le jeu compte 99 cartes.

Cartes **hygiène** et **sécurité** (23 questions et 2 sujets de discussion) à la fin de `jeu-societe/jeu-societe-cartes.js`, rangées surtout dans le thème Protocoles ; le jeu compte 125 cartes.

Rangement des thèmes : **Protocoles** = ce que l’équipe fait selon une règle (change, soins, repas, couchage, produits, organisation) ; **Pédagogie** = la posture de l’adulte, le jeu et l’autonomie ; **Développement** = ce que l’enfant acquiert, par âge (y compris les repères de sommeil et d’alimentation). Les cartes de soins, de repas et de couchage qui étaient rangées en Pédagogie ou en Développement ont été reclassées en Protocoles.

Cartes **pédagogie** et **développement** (30 cartes, à la fin de `jeu-societe/jeu-societe-cartes.js`) : posture de l’adulte, jeu, autonomie et repères par âge, d’après le projet éducatif et pédagogique Koalakids (01/10/2025) et le tableau « Le développement de l’enfant au quotidien, de 0 à 6 ans » (F. Ferland). Les offrandes, les objets pris des mains et les règles sociales restent au module 2 (quiz). Le jeu compte 226 cartes. Les âges sont des repères : à faire relire par la direction.

Seconde série de **16 cartes** (affectif et jeu extérieur) : premiers sourires, lecture du visage, tour de parole, peurs et cauchemars, confiance en soi, sorties et tenue, repères moteurs de plein air. Attachement, pleurs, colère, émotions et limites restent au module 2, donc l’affectif du jeu est volontairement étroit. Le jeu compte 242 cartes.

Longueur des réponses : pour qu’on ne devine pas la bonne réponse à sa longueur, les trois choix d’une carte doivent rester de longueur comparable (la bonne réponse n’est la plus longue que dans environ un tiers des cartes, comme le veut le hasard). À vérifier à chaque ajout de carte.

Référence en cas de désaccord entre sources : le projet éducatif prime sur le tableau de Ferland. Exemple : la permanence de l’objet est placée vers 4-5 mois (projet éducatif), et non à 1-2 ans (Ferland).

Public visé : les enfants d’une micro-crèche, de **2 mois et demi à 3 ans (4 ans au maximum)** ; les cartes doivent rester pertinentes pour cette tranche d’âge (rappelé en tête de `jeu-societe-cartes.js`). Le jeu compte 196 cartes.

Les cartes ont été rédigées pour **ne pas reprendre** les questions des quiz existants du dépôt (projet éducatif et pédagogique, « Protocoles & Sécurité », modules 1 et 2, « accompagner les pleurs ») : le jeu laisse de côté l’attachement, les pleurs, la colère et les limites, traités par les quiz, au profit de la vie quotidienne (repas, soins, sommeil), de l’hygiène, de la sécurité, des protocoles et de la relation avec les familles. À vérifier de la même façon avant d’ajouter une carte. Le contenu pédagogique suit le projet éducatif et pédagogique Koalakids (01/10/2025).

Les cartes de la catégorie Protocoles reprennent les protocoles du module Documents de gestion-stock (médicaux, hygiène, obligatoires, sorties, mise en sûreté), lus en novembre 2026. Si un protocole change, relire les cartes qui le citent.
