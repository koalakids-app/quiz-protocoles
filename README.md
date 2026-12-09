# quiz-protocoles

Application créée par David Bucari — © 2026 Koala Kids.

## Jeu de société

`jeu-societe.html` (+ dossier `jeu-societe/`) : jeu « Le Sentier du Koala », copie autonome de celui du dépôt gestion-stock. Affiché dans l’onglet **Jeu** de `admin.html` (iframe `?integre=1`) et partageable par lien. Les cartes sont dans `jeu-societe/jeu-societe-cartes.js`.

### Jeu en ligne (chacun sur son téléphone)

Le jeu a deux modes : un seul appareil, ou **chacun sur son téléphone**. En ligne, l'appareil de l'animateur fait tourner la partie (il est l'arbitre) et diffuse l'état par **Supabase Realtime Broadcast** (canal `kkjeu-<code à 5 lettres>`, 8 joueurs maximum) ; chaque téléphone affiche le plateau en direct et n'envoie que ses actions (dé, réponse) quand c'est son tour. Rien n'est écrit en base. Configuration : `window.KK_JEU_SUPABASE` dans `jeu-societe.html` (sans elle, le mode en ligne est masqué). Si l'animateur ferme son navigateur, la partie s'arrête ; il peut la reprendre avec le même code, et un joueur revient avec le lien `jeu-societe.html?code=ABCDE`. L'option `?test=bc` remplace Supabase par un canal local entre onglets, pour les essais.

La salle d’attente affiche aussi un **QR code** du lien de la partie (qrcodejs depuis cdnjs, comme dans gestion-stock) ; sans la bibliothèque, le code et le lien restent disponibles.

### Défi inter-crèches du mois

Chaque mois, la direction crée un défi (onglet **Jeu** de `admin.html` › « Défi inter-crèches du mois » : titre, **code**, période, crèches invitées, participant·es minimum). Chaque crèche joue **une seule partie** quand elle le peut pendant la période : sur l'accueil du jeu, « Jouer pour le défi » demande le code puis la crèche, et impose équipe + collaboration + 1 min. Le **tirage est identique pour toutes les crèches** (`graine` du défi : dés, ordre des cartes par thème, ordre des réponses, cartes chance ; `alea` / `hasher` dans `jeu-societe.js`), donc la case atteinte ne dépend que des bonnes réponses. En fin de partie l'animateur·rice indique le nombre de participant·es et envoie le résultat (case, réponses justes, tours, feuilles : ni prénoms ni réponses). **Une question par membre de l'équipe** : le défi dure autant de tours que de joueur·ses (`etat.budget`), chaque tour pose une question (les cases chance / partage / départ tirent un thème dans la graine) ; local = un·e joueur·se par membre (jusqu'à 8). L'**effectif** de chaque crèche (`jeu_defis.effectifs`, modifiable dans l'admin, `sql/jeu_defi_effectifs.sql`, à appliquer après le premier fichier, 4 parties) conditionne l'envoi : moins de participant·es que l'effectif = refusé (`effectif_incomplet`) ; sans effectif, pas de contrôle. Classement : % de bonnes réponses, puis case atteinte, puis moins de tours. La direction peut « Remettre à zéro » une crèche pour qu'elle rejoue. Tables et fonctions : `sql/jeu_defi_mensuel.sql` (**à appliquer à la main dans le projet quiz, une partie à la fois**, 4 parties) ; le jeu n'accède aux tables que par `kk_jeu_defi_ouvrir` / `_enregistrer` / `_classement`, toutes protégées par le code. Limite : le résultat est envoyé par le navigateur de l'animateur·rice (contrôles de cohérence côté base, pas de preuve de partie) ; ajouter ou retirer des cartes en cours de défi change le tirage (à éviter).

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
