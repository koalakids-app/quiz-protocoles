/* Jeu de société « Le Sentier du Koala » — contenu des cartes.
 *
 * Q(cat, public, question, bonne réponse, mauvaise 1, mauvaise 2, à retenir)
 *   cat    : dev (développement) · ped (pédagogie) · pro (protocoles) · par (familles)
 *   public : 'e' équipe · 'p' parents · 'x' les deux
 * D(public, sujet, pistes)  : carte « Partage » sans bonne réponse (échange en groupe)
 *
 * Les cartes de pédagogie, de développement, de relation aux familles, de soins, de repas et de sommeil suivent le projet
 * éducatif et pédagogique Koalakids (01/10/2025) : modèle de l'accompagnement, attachement, partenariat avec les parents.
 * Public visé : les enfants d'une micro-crèche, de 2 mois et demi à 3 ans (4 ans au maximum) : les questions
 * et les « à retenir » doivent rester pertinents pour cette tranche d'âge.
 * Repères généraux de bonnes pratiques de la petite enfance : à faire relire par la direction
 * et à confronter aux protocoles propres à chaque établissement avant usage en formation.
 */
(function () {
  'use strict';
  var CARTES = [];
  function Q(cat, pub, q, bon, m1, m2, retenir) {
    CARTES.push({ id: CARTES.length, cat: cat, pub: pub, type: 'q', q: q, bon: bon, mauvaises: [m1, m2], retenir: retenir });
  }
  function D(pub, sujet, pistes) {
    CARTES.push({ id: CARTES.length, cat: 'partage', pub: pub, type: 'd', q: sujet, retenir: pistes });
  }

  /* ───────── 🧠 Développement ───────── */
  Q('dev', 'x', "À quel âge la plupart des enfants font-ils leurs premiers pas seuls ?",
    "Entre 12 et 18 mois", "Avant 9 mois", "Pas avant 24 mois",
    "La marche s'acquiert dans une large plage, le plus souvent entre 12 et 18 mois. Si l'enfant ne marche pas à 18 mois, on en parle au médecin.");
  Q('dev', 'x', "Un bébé de 8 mois pleure quand une personne inconnue s'approche. Que se passe-t-il ?",
    "L'angoisse de l'étranger : il distingue ses proches, c'est un progrès", "Il a été mal préparé : il faut l'habituer à aller vers tout le monde dès maintenant", "Il a un trouble de la sociabilité qui demande un avis spécialisé rapidement",
    "Vers 8 mois, l'enfant reconnaît ses figures d'attachement et se méfie des inconnus. Il faut le rassurer, pas le forcer à aller dans les bras.");
  Q('dev', 'x', "Vers quel âge un enfant dit-il ses premiers mots ?",
    "Autour de 12 mois", "Vers 6 mois", "Vers 3 ans",
    "Avant les premiers mots, il babille (dès 6-8 mois) et comprend bien plus de mots qu'il n'en dit. Un rythme varie d'un enfant à l'autre.");
  Q('dev', 'x', "Vers quel âge un enfant associe-t-il deux mots pour faire ses premières phrases ?",
    "Vers 2 ans, avec de grandes différences d'un enfant à l'autre", "Dès 8 mois, quand il babille beaucoup et répète des syllabes sans arrêt", "Seulement après 4 ans, à l'entrée à l'école maternelle",
    "Il comprend bien plus de mots qu'il n'en dit. On l'aide en lui parlant, en nommant ce qu'il vit et en reformulant ses essais, sans lui faire répéter.");
  Q('dev', 'x', "Quelle recommandation courante existe pour les écrans chez les tout-petits ?",
    "Pas d'écran avant 3 ans", "Dès 6 mois, en petites séquences", "Dès 1 an pour les dessins animés dits « éducatifs »",
    "Avant 3 ans, les écrans prennent la place des échanges, du jeu et du sommeil. Mieux vaut des livres, du jeu libre et du temps avec l'adulte.");
  Q('dev', 'x', "Quelle est la meilleure façon d'aider un enfant à bien parler ?",
    "Lui parler beaucoup, nommer ce qu'il fait, reformuler ses phrases", "Corriger chaque mot mal prononcé pour qu'il le répète correctement", "Lui répondre en déformant les mots, comme lui, pour qu'il comprenne mieux",
    "On reformule simplement (« Oui, un gros camion ! ») sans faire répéter. Les mots justes et des phrases courtes nourrissent le langage.");
  Q('dev', 'e', "Selon l'approche de Pikler (motricité libre), un bébé qui ne tient pas encore assis seul est…",
    "Laissé libre de découvrir seul ses postures, sans être installé assis", "Installé assis avec des coussins autour de lui pour le stimuler et l'aider à progresser", "Maintenu assis chaque jour quelques minutes pour qu'il s'entraîne à tenir",
    "On ne met pas l'enfant dans une position qu'il ne maîtrise pas seul : il bouge mieux, plus sûr de lui, et la posture vient quand il est prêt.");
  Q('dev', 'p', "Mon bébé de 7 mois ne tient pas encore assis seul. Dois-je m'inquiéter ?",
    "Pas forcément : chaque enfant a son rythme, j'en parle au médecin au prochain rendez-vous", "Oui, il faut le caler assis tous les jours avec des coussins pour qu'il rattrape son retard au plus vite", "Oui, c'est forcément un retard grave : j'en parle dès demain aux urgences pédiatriques",
    "La station assise sans appui arrive souvent entre 6 et 9 mois, parfois plus tard. En cas de doute, le médecin ou la PMI font le point.");
  Q('dev', 'x', "À partir de quel âge les enfants commencent-ils à jouer à « faire semblant » ensemble ?",
    "Autour de 2 ans, avec les premiers jeux d'imitation du réel", "Dès 6 mois, quand il commence à saisir des objets et à les imiter", "Vers 5 ans seulement, à l'entrée à l'école, avec les copains",
    "Avant, ils jouent à côté les uns des autres et s'imitent. Vers 2 ans apparaissent les jeux symboliques, puis vers 3 ans les jeux de règles.");
  Q('dev', 'x', "Combien d'heures dort environ un enfant de 2 ans sur 24 heures, sieste comprise ?",
    "11 à 14 heures", "8 à 9 heures", "16 à 18 heures",
    "Les besoins varient d'un enfant à l'autre : on observe les signes de fatigue plutôt que de forcer ou de supprimer la sieste.");
  Q('dev', 'x', "Le doudou ou la tétine d'un enfant, c'est…",
    "Un objet transitionnel qui le rassure quand ses parents sont absents", "Une mauvaise habitude à supprimer vite pour que l'enfant devienne autonome", "Un jouet comme un autre, qu'on peut remplacer sans que l'enfant s'en aperçoive",
    "L'enfant doit pouvoir se coucher avec son objet transitionnel, et certains n'en ont pas besoin. Proposé systématiquement à tout chagrin, il devient fétiche et prend la place de l'adulte, qui reste la figure d'attachement : par ses bras, ses mots et son empathie, il aide l'enfant à reconnaître et à apaiser sa peine.");
  Q('dev', 'x', "Acquisition de la continence : quand l'enfant est-il prêt ?",
    "Quand il en montre les signes (reste sec, curieux, dit « pipi »), souvent entre 2 et 3 ans", "Dès 12 mois : il suffit de l'asseoir régulièrement sur le pot après chaque repas pour qu'il apprenne", "Seulement après 4 ans, quand il entre à l'école, pas avant",
    "La continence ne s'enseigne pas : l'enfant l'acquiert par lui-même, avec la maturation de son système nerveux. L'équipe l'accompagne, en partenariat avec les parents, en lui proposant régulièrement le pot ou les toilettes, sans pression ni comparaison.");
  Q('dev', 'x', "Vers quel âge un bébé commence-t-il à se retourner du dos sur le ventre ?",
    "Entre 4 et 6 mois", "À 1 mois", "Vers 10 mois",
    "Le retournement arrive en général entre 4 et 6 mois. Le bébé a besoin de temps au sol, libre de ses mouvements, pour y arriver.");

  /* ───────── 🎨 Pédagogie ───────── */
  Q('ped', 'e', "Le « panier des trésors » (Goldschmied) s'adresse à…",
    "Des bébés qui tiennent assis, environ 6-12 mois, avec des objets du quotidien", "Des enfants de 3 ans qui jouent en groupe avec des jouets sonores et lumineux", "Des bébés allongés sur le dos, avec des hochets et des jouets en plastique colorés",
    "Brosse, anneaux, tissus, bois, métal : des objets de textures différentes à explorer librement, sans que l'adulte dirige le jeu.");
  Q('ped', 'e', "Comment aménager l'espace pour que l'enfant puisse agir sans solliciter sans cesse l'adulte ?",
    "Mobilier et matériel à sa hauteur, accessibles, sans danger", "Tout ranger en hauteur pour éviter les dégâts et les accidents", "Servir l'enfant à chaque fois pour gagner du temps et éviter les erreurs",
    "Un environnement adapté lui permet de faire par lui-même. Les enfants ne sont pas des marionnettes que l'on manipule : on tient compte de leur envie de faire seul.");
  Q('par', 'e', "Pourquoi installe-t-on des porte-manteaux et des sièges pour les parents dans la crèche ?",
    "Pour qu'ils se sentent chez eux et puissent s'attarder, s'asseoir près de leur enfant et se mettre à l'aise", "Pour qu'ils déposent leurs affaires et repartent plus vite, sans s'installer dans les espaces de jeu des enfants", "Pour limiter les allées et venues dans les espaces de jeu et garder les enfants au calme pendant la journée",
    "L'ouverture de la crèche aux parents se pense aussi concrètement : confort, espace convivial, possibilité d'allaiter sur place et de participer à un temps de jeu ou à une sortie.");
  Q('par', 'x', "Que remet-on aux parents pour qu'ils emportent chez eux les grandes lignes du projet éducatif ?",
    "Un flyer qui le résume, en précisant qu'ils peuvent recevoir le projet complet par mail", "Le règlement de fonctionnement, que chaque parent signe et garde chez lui pendant tout l'accueil", "Rien : tout est à l'affichage dans l'entrée, et les parents le lisent sur place à leur arrivée",
    "On leur indique aussi où le consulter à la crèche, et l'équipe se tient à leur disposition à tout moment pour en échanger.");
  Q('par', 'e', "Pendant les premières venues, comment donne-t-on les informations pratiques à la famille ?",
    "Peu à peu, au fil des venues et de leurs questions, plutôt que tout d'un coup", "Tout est expliqué dès le premier jour, pour que la famille sache déjà tout et se sente à l'aise", "On remet un dossier complet à lire à la maison avant le premier jour, avec toutes les consignes de la crèche",
    "Pointage, affaires à prévoir, repas, sommeil, outils de communication : laisser les parents découvrir la crèche à leur rythme favorise la confiance et le partenariat.");
  Q('par', 'e', "Pourquoi les enfants arrivent-ils de préférence à la crèche en ayant déjà pris leur premier repas ?",
    "Pour que les professionnels soient pleinement disponibles à l'accueil des familles", "Parce que la crèche ne propose jamais de petit déjeuner, faute de personnel disponible dès l'ouverture", "Pour gagner du temps sur le planning et pouvoir commencer plus tôt les propositions de jeu",
    "Si ce n'est pas possible, l'enfant peut le prendre à la crèche, selon la disponibilité des professionnels. L'accueil se fait à toute heure, sans guichet, selon le rythme de vie des parents.");
  Q('dev', 'x', "Pourquoi un jeune enfant fait-il des « erreurs » en apprenant ?",
    "Son cerveau apprend encore à inhiber ses gestes automatiques : cela viendra avec la maturation", "Il n'écoute pas les consignes et il faut les répéter plus fermement jusqu'à ce qu'il obéisse", "Il n'est pas assez surveillé et il manque de cadre à la maison ou à la crèche",
    "C'est la capacité d'inhibition : on accepte ses erreurs, elles font partie de l'apprentissage.");
  Q('ped', 'e', "Observer un enfant sans intervenir sert à…",
    "Comprendre ses intérêts et ses besoins pour adapter l'accueil", "Le surveiller de près pour le sanctionner quand il fait une bêtise", "Noter ce qu'il fait de mal pour en informer les parents le soir",
    "L'observation bienveillante nourrit les transmissions, le projet pédagogique et les choix d'aménagement.");
  Q('ped', 'x', "Quel type de jouet favorise le plus l'imagination ?",
    "Des objets simples et ouverts (cubes, tissus, boîtes, bois)", "Des jouets électroniques qui chantent et clignotent quand on appuie dessus", "Des jouets très réalistes qui n'ont qu'un seul usage",
    "Plus le jouet est simple, plus l'enfant invente. Le tissu devient cape, couverture, cabane…");
  Q('ped', 'x', "Lire un livre à un bébé de 6 mois est…",
    "Utile : langage, attention et lien affectif dès les premiers mois", "Inutile avant 3 ans, tant qu'il ne comprend pas encore les mots ni l'histoire", "Utile seulement s'il reste immobile et regarde les images sans bouger",
    "Même s'il mord le livre ! Lire tous les jours, avec des mots simples et des images, prépare le langage.");
  Q('ped', 'p', "Parler sa langue d'origine à la maison avec son enfant, c'est…",
    "Une richesse : l'enfant entend un langage riche et apprendra plus facilement d'autres langues", "À éviter : parler deux langues à la maison risque de retarder l'apprentissage du français", "Réservé aux vacances et aux fêtes de famille, pour ne pas perturber l'école",
    "On parle à l'enfant dans la langue où l'on est le plus à l'aise. Le français s'apprend aussi à la crèche et à l'école.");
  Q('par', 'e', "À quoi servent les tableaux d'informations journalières (repas, sommeil, soins) placés près des lieux de soin ?",
    "À permettre aux parents qui le souhaitent de trouver l'information sans attendre, sans remplacer les échanges", "À remplacer les échanges oraux avec les parents, pour libérer du temps aux professionnels au moment des départs", "À contrôler le travail des professionnels et à vérifier que chaque soin a bien été fait par l'équipe, comme un registre",
    "Tous les parents n'ont pas besoin d'informations systématiques. Les tableaux servent aussi de repère aux professionnels, et les parents peuvent y inscrire eux-mêmes des informations (heure du biberon, du réveil).");
  Q('ped', 'e', "Pourquoi privilégie-t-on les enfants pieds nus (sans chaussettes ni collants) dans la crèche ?",
    "Pour limiter les glissades, favoriser de bons appuis et stimuler les capteurs des pieds", "Pour qu'ils aient moins chaud en hiver dans des locaux souvent très chauffés", "Pour faciliter le ménage et éviter de ramasser des chaussettes sales partout",
    "Les chaussons ou chaussettes tiennent mal les chevilles et ne favorisent pas la voûte plantaire. Tous les enfants circulent librement dans toute la crèche toute la journée.");
  Q('ped', 'e', "Qui range les jouets à la crèche ?",
    "Les professionnels : on ne demande pas de « travail » à un jeune enfant", "Les enfants eux-mêmes, pour apprendre la discipline et le sens des responsabilités dès 2 ans", "Chaque enfant doit tout ranger avant d'avoir le droit de passer au jeu suivant",
    "Les professionnels ramassent régulièrement les objets éparpillés et rangent hors de la vue des enfants ce qui n'est pas utilisé : voir, c'est vouloir, donc source de frustration. Aucune commande de type travail et aucun résultat ne sont attendus d'un jeune enfant.");
  Q('ped', 'e', "Dans une proposition de jeu, qu'est-ce qui aide les enfants à se concentrer ?",
    "Peu d'objets mais riches de possibilités, en plusieurs exemplaires, que l'on peut déplacer", "Tous les jouets de la crèche étalés au sol pour qu'ils puissent choisir ce qu'ils préfèrent", "Un seul jouet très attractif, placé au centre, pour toute la section",
    "Un jeune enfant ne sait pas encore inhiber ce qu'il voit : trop d'objets éparpillés l'empêchent de jouer. On réorganise et on enrichit régulièrement la proposition pour garder l'intérêt, en équilibrant régularité et nouveauté.");

  /* ───────── 🧼 Protocoles ───────── */
  Q('pro', 'x', "Un nourrisson doit être couché pour dormir…",
    "Sur le dos, sur un matelas ferme, sans oreiller ni couette", "Sur le ventre, c'est plus sécurisant", "Sur le côté, calé par des coussins",
    "Sur le dos, dans une gigoteuse, sans couverture, oreiller, tour de lit ni peluche, et un matelas ferme à la bonne taille. La chambre ne dépasse pas 20 °C, reste dans la pénombre pour voir la respiration de chaque enfant, et on contrôle la respiration toutes les 15 minutes, surtout chez les moins de 6 mois.");
  Q('pro', 'x', "Quelle est la température idéale d'une chambre de bébé ?",
    "20 °C au maximum (environ 18-20 °C)", "24-26 °C, bien chauffée", "15 °C pour l'endurcir",
    "Notre projet demande de vérifier que la chambre n'excède pas 20 °C. Un bébé trop couvert ou dans une pièce trop chaude est exposé aux risques : on l'habille légèrement et on aère.");
  Q('pro', 'x', "Pendant une convulsion, que fait-on ?",
    "On protège l'enfant, on note l'heure, on appelle le 15 et on le met en position latérale de sécurité à la fin des secousses", "On met un objet souple entre ses dents pour qu'il ne se morde pas la langue, puis on l'allonge sur le dos pendant la crise", "On le maintient fermement pour arrêter les secousses et on lui donne un peu d'eau pour le calmer dès qu'elles ralentissent",
    "On ne déplace pas l'enfant sauf risque de chute, on dégage l'espace, on ne met rien dans sa bouche. On demande de l'aide pour isoler le groupe et appeler le 15, puis on prévient les parents et la responsable. Si la température dépasse 38,5 °C, on découvre l'enfant.");
  Q('pro', 'e', "Comment prend-on la température d'un enfant à la crèche ?",
    "Par voie axillaire (sous le bras), en ajoutant 0,5 °C ; on parle de fièvre au-dessus de 38 °C", "Par voie rectale, sans rien ajouter : c'est la méthode la plus fiable pour tous les enfants", "Avec un thermomètre dans l'oreille, sans rien ajouter, ce qui donne la température exacte",
    "La pharmacie contient un thermomètre axillaire et un thermomètre frontal. On dévêtit et on hydrate l'enfant dès 38 °C. Avant 3 mois, la fièvre est une urgence diagnostique : on appelle les parents pour qu'ils l'accompagnent aux urgences.");
  Q('pro', 'x', "Un bébé de moins d'un an s'étouffe et ne peut plus tousser ni respirer. Quel geste ?",
    "5 claques dans le dos puis 5 compressions du thorax, en alternance, et appeler le 15", "Lui mettre les doigts au fond de la bouche pour sortir ce qui bouche sa gorge, au plus vite", "Lui donner de l'eau pour faire passer, par petites gorgées, en le gardant bien assis et calme",
    "Bébé à plat ventre sur l'avant-bras, tête plus basse que le thorax : 5 claques entre les omoplates. Si ça ne passe pas, retourner et faire 5 compressions du milieu du thorax. Appeler ou faire appeler le 15.");
  Q('pro', 'x', "Quel numéro d'urgence européen est gratuit pour toute détresse ?",
    "Le 112", "Le 17", "Le 119",
    "Le 112 fonctionne partout en Europe. Le 15 (SAMU) pour une urgence médicale, le 18 pour les pompiers, le 119 pour un enfant en danger.");
  Q('pro', 'e', "Un enfant se brûle la peau. Quel est le premier geste ?",
    "Passer la zone brûlée sous l'eau tiède au moins 10 minutes, sans jet direct sur la peau", "Appliquer du beurre ou du dentifrice", "Mettre de la glace directement sur la peau tout de suite pour soulager la douleur et limiter la brûlure",
    "On retire doucement les vêtements de la zone brûlée si possible ; s'ils résistent, on les laisse. On prévient la direction et les parents. Si la peau est à vif ou en cas de signe de gravité (3e degré, brûlure étendue, localisation sensible), on appelle les parents ou le 15.");
  Q('pro', 'x', "Dans quel cas met-on un enfant en position latérale de sécurité (PLS) ?",
    "Quand il est inconscient mais qu'il respire", "Quand il vomit mais qu'il parle", "Quand il pleure beaucoup",
    "La PLS protège les voies respiratoires d'un enfant inconscient qui respire. On appelle le 15 et on surveille la respiration jusqu'à l'arrivée des secours.");
  Q('pro', 'e', "Au change d'un enfant, quand se laver les mains ?",
    "Avant et après chaque change", "Seulement après", "Seulement si la couche est très souillée",
    "Avant pour ne pas apporter de microbes à l'enfant, après pour ne pas en emporter ailleurs.");
  Q('pro', 'e', "Qu'est-ce qu'un PAI ?",
    "Un projet d'accueil individualisé, écrit avec le médecin et la famille pour un enfant malade chronique ou allergique", "Un plan d'alerte et d'évacuation en cas d'incendie, affiché dans chaque pièce avec les consignes à suivre par toute l'équipe", "Un protocole de lavage des mains, affiché près de chaque lavabo pour les professionnels comme pour les enfants accueillis",
    "Le PAI précise comment accueillir l'enfant au quotidien et que faire en cas de crise. Toute l'équipe le connaît et sait où se trouve la trousse d'urgence.");
  Q('pro', 'e', "Un enfant a un PAI pour une allergie alimentaire. Au goûter…",
    "On applique strictement le PAI : aliments autorisés et trousse d'urgence accessible", "On adapte selon notre appréciation du risque, en fonction de ce que l'enfant semble tolérer", "On lui laisse goûter un tout petit morceau, sous surveillance, pour qu'il ne se sente pas exclu",
    "Le Projet d'accueil individualisé est écrit avec le médecin et la famille. Il s'applique à la lettre, et toute l'équipe sait où est la trousse.");
  Q('dev', 'x', "Vers quel âge un bébé comprend-il qu'un objet caché continue d'exister ?",
    "Vers 4-5 mois", "Vers 3 ans", "Dès la naissance",
    "C'est la permanence de l'objet : elle apparaît très tôt. Le bébé pense déjà et construit ses connaissances bien avant de parler.");
  Q('pro', 'e', "Sur la table à langer, la règle absolue est de…",
    "Ne jamais lâcher l'enfant : une main toujours sur lui", "Le laisser quelques secondes pour attraper un body", "Compter sur la ceinture de sécurité",
    "Les chutes se produisent en un instant. On prépare tout ce qu'il faut avant de poser l'enfant.");
  Q('par', 'e', "Comment le projet définit-il la famille ?",
    "Un groupe de personnes reliées par filiation, adoption ou alliance, qui englobe toujours l'enfant et ses parents", "Deux parents mariés qui vivent ensemble avec leurs enfants, la seule famille que la crèche reconnaisse dans son projet", "Les personnes qui vivent sous le même toit que l'enfant, qu'elles soient de sa parenté ou non, à la date de l'inscription",
    "Les familles sont très variées : nucléaires, monoparentales, recomposées, homoparentales, adoptives… La crèche les accueille toutes avec le même respect.");
  Q('pro', 'x', "Quel numéro gratuit permet de signaler ou de demander conseil pour un enfant en danger ?",
    "Le 119 (Allô enfance en danger)", "Le 114", "Le 3919",
    "Le 119 est joignable à toute heure. En cas de doute ou d'inquiétude pour un enfant, on peut appeler pour être conseillé, en plus d'alerter la direction.");
  Q('pro', 'x', "Un enfant a des poux. Faut-il l'écarter de la crèche ?",
    "Pas d'éviction obligatoire, mais un traitement dès que possible", "Oui, 15 jours, avec un certificat médical de guérison avant son retour dans la structure", "Oui, il faut lui raser la tête pour éviter que les poux ne passent aux autres enfants",
    "On prévient l'équipe et on traite sans attendre : lotion adaptée, vérification des proches, lavage des bonnets et du linge.");
  Q('par', 'x', "Quelles familles la crèche accueille-t-elle ?",
    "Toutes, quelles que soient leur composition, leur culture, leur situation sociale ou de santé", "Celles dont les deux parents travaillent et qui ont besoin d'un mode de garde régulier à temps plein", "Celles qui partagent les valeurs de l'équipe et acceptent son projet pédagogique sans réserve ni conditions",
    "Le premier principe de la charte nationale d'accueil du jeune enfant pose l'acceptation inconditionnelle de l'enfant et de ses parents, sans aucune forme de discrimination.");
  Q('par', 'e', "Depuis 2021, que devient la crèche dans la réglementation ?",
    "Un service aux familles : au service de l'enfant et de ses parents", "Un simple mode de garde pendant le travail des parents", "Un service réservé aux familles en difficulté",
    "L'ordonnance de 2021 puis le décret du 30 août 2021 réunissent tous les modes d'accueil sous cette réglementation, avec six missions éducatives, sanitaires et sociales.");
  Q('pro', 'x', "Le miel avant un an, c'est…",
    "Interdit : risque de botulisme", "Autorisé après 6 mois", "Sans danger",
    "Il peut contenir des spores responsables du botulisme du nourrisson. À éviter aussi dans les gâteaux ou en tétine.");
  Q('par', 'e', "Quels sont les trois volets du projet d'établissement ?",
    "Le projet d'accueil, le projet éducatif et le projet social et de développement durable", "Le projet pédagogique, le règlement de fonctionnement et la charte nationale d'accueil du jeune enfant", "Le projet de soins, le projet d'hygiène et de sécurité et le projet de santé de la structure",
    "Pour ouvrir, une crèche doit fournir le règlement de fonctionnement et le projet d'établissement. Le projet éducatif en fait partie et s'appuie sur les 10 principes de la charte nationale d'accueil du jeune enfant.");
  Q('pro', 'x', "Soleil et bébé de moins d'un an…",
    "Pas d'exposition directe : ombre, vêtements couvrants, chapeau", "Un peu de bronzage aide la vitamine D : quelques minutes de soleil direct sont conseillées", "Une crème d'indice 5 suffit, à renouveler toutes les deux heures, même à l'ombre",
    "La peau des bébés est fine et très sensible. On évite les heures les plus chaudes et on hydrate régulièrement.");

  /* ───────── 👨‍👩‍👧 Familles et partenariat ───────── */
  Q('par', 'p', "Dans la voiture, jusqu'à quel âge le siège bébé doit-il rester dos à la route ?",
    "Au moins 15 mois, et idéalement le plus longtemps possible", "Dès 6 mois, face à la route, quand il tient assis tout seul sans soutien", "Seulement jusqu'à 3 mois, puis il peut passer face à la route avec un cale-tête",
    "Dos à la route, la tête et la nuque de l'enfant sont mieux protégées en cas de choc. C'est la norme i-Size.");
  Q('par', 'p', "Au bain, un bébé peut rester seul quelques secondes si l'eau est basse ?",
    "Jamais : quelques centimètres d'eau suffisent pour une noyade", "Oui, si l'eau est basse et qu'il est installé sur un siège de bain adapté et stable", "Oui, s'il tient assis tout seul sans aide, car alors il ne risque plus de glisser ni de tomber",
    "Un bébé qui glisse ne crie pas. On prépare tout avant le bain, et on le sort avec soi s'il faut répondre au téléphone ou à la porte.");
  Q('par', 'p', "Mon enfant de 2 ans refuse un légume. Que faire ?",
    "Le proposer à nouveau, sans forcer ni punir (jusqu'à 8-10 fois)", "Le forcer à finir son assiette, pour qu'il comprenne qu'il doit manger de tout", "Arrêter définitivement après un refus : il n'aimera jamais ce légume, il vaut mieux ne plus insister",
    "La peur des aliments nouveaux est normale à cet âge. Voir, sentir, toucher, goûter… le goût vient par la répétition et le plaisir de manger ensemble.");
  Q('par', 'p', "Le brossage des dents d'un tout-petit…",
    "Dès la première dent, 2 fois par jour, avec peu de dentifrice fluoré (grain de riz avant 3 ans)", "Seulement à partir de 6 ans, quand les dents définitives commencent à pousser, car les dents de lait tombent", "Sans dentifrice jusqu'à 10 ans, pour éviter qu'il ne l'avale ; on le brosse seulement à l'eau claire, une fois par jour",
    "Les dents de lait comptent : elles guident les dents définitives. On brosse pour l'enfant avant de le laisser faire seul, et on crache sans rincer.");
  Q('par', 'p', "Comment savoir si un jouet est dangereux pour un enfant de moins de 3 ans ?",
    "S'il passe dans un rouleau de papier toilette, il est trop petit : risque d'étouffement", "S'il fait plus de 10 cm de long, il est trop gros pour un enfant de moins de 3 ans et risque de le blesser", "On ne peut pas le savoir : seul un médecin peut dire si un jouet est dangereux ou non pour un enfant de cet âge",
    "Les petites pièces, piles bouton et aimants sont particulièrement dangereux. On vérifie aussi l'âge indiqué sur l'emballage.");
  Q('par', 'p', "Que favorise l'endormissement le soir ?",
    "Un rituel calme et régulier (bain, histoire, câlin) sans écran", "Une série sur la tablette pour l'occuper", "Des jeux agités juste avant le lit",
    "Des gestes toujours dans le même ordre rassurent l'enfant, qui anticipe le moment du coucher.");
  Q('par', 'p', "Mon enfant a de la fièvre le matin : je lui donne un antipyrétique et le dépose à la crèche sans le dire ?",
    "Non : j'informe l'équipe, car la fièvre masquée peut cacher une maladie", "Oui, comme ça il tiendra la journée", "Oui, mais je ne dis rien pour ne pas être refusé",
    "Les professionnels doivent savoir ce que l'enfant a reçu et pourquoi. Un enfant malade se repose mieux à la maison.");
  Q('par', 'p', "Mon enfant revient grognon et fatigué à 17 h. C'est…",
    "Normal : la collectivité est intense, il a besoin de retrouvailles calmes", "La preuve que la crèche est trop dure pour lui et qu'il faudrait raccourcir ses journées", "Un caprice à corriger : on lui explique qu'il doit se tenir correctement en fin de journée",
    "Il garde ses émotions toute la journée et les lâche quand il retrouve ses parents : un câlin, un goûter, un temps de calme suffisent souvent.");
  Q('par', 'p', "Cordon de tétine ou collier au cou d'un bébé…",
    "À éviter pendant le sommeil et le jeu : risque de strangulation", "Sans danger si surveillé : il suffit que l'adulte reste dans la pièce pendant ce temps", "Obligatoire pour les poussées dentaires : le cordon soulage les gencives du bébé",
    "Le cordon d'une tétine ne doit pas dépasser 22 cm, et rien autour du cou au lit.");
  Q('par', 'p', "Quand parler d'une inquiétude avec l'équipe de la crèche ?",
    "Dès qu'elle apparaît : le dialogue parents-professionnels est la clé", "À la fin de l'année, lors du bilan, pour que l'équipe puisse y répondre calmement", "Jamais, pour ne pas déranger l'équipe, qui est déjà très occupée toute la journée",
    "Les professionnels connaissent bien votre enfant. Un rendez-vous peut être demandé à tout moment.");
  Q('par', 'e', "Une maman vous demande comment va un autre enfant de la section. Que répondez-vous ?",
    "Que vous ne donnez pas d'information sur les autres familles, mais qu'elle peut en parler avec l'autre parent", "Que tout va bien pour lui : vous le connaissez bien, et sa maman aimera savoir qu'il joue avec son enfant", "Que vous allez lui raconter ce qui s'est passé ce matin, puisque les enfants étaient ensemble à ce moment-là",
    "La discrétion professionnelle protège toutes les familles, même quand l'information semble banale.");
  Q('par', 'e', "Un parent vous confie une situation personnelle difficile. Votre posture ?",
    "Écouter avec bienveillance, rester dans votre rôle et orienter vers la direction ou les services adaptés", "Donner des conseils personnels et proposer de l'aider soi-même, y compris en dehors du temps de travail", "En parler rapidement en salle de pause pour avoir l'avis de l'équipe et trouver des solutions ensemble",
    "Écouter ne veut pas dire résoudre. On redit ce qui est confidentiel et on relaie à la direction ce qui concerne l'enfant.");
  Q('par', 'e', "Un parent refuse que son enfant soit pris en photo. Vous…",
    "Respectez le choix indiqué dans l'autorisation de droit à l'image", "Prenez la photo en cachant le visage plus tard", "La prenez quand même pour le projet de la crèche",
    "Sans autorisation, pas de photo ni de publication. Les images d'enfants relèvent de la protection des données.");
  Q('par', 'e', "Un parent est régulièrement en retard le soir. Que faire ?",
    "En parler sans jugement, comprendre ses contraintes et chercher ensemble les ajustements nécessaires", "Attendre qu'il s'excuse et lui rappeler fermement l'horaire de fermeture de la crèche pour qu'il comprenne", "Le critiquer devant les autres parents pour qu'il comprenne que ce n'est pas acceptable et que tous doivent respecter l'horaire",
    "Dans un partenariat éducatif, on cherche à comprendre ce que vit le parent et à trouver ensemble des ajustements, sans le juger.");
  Q('par', 'x', "Un parent a une question administrative (contrat, facture). À qui s'adresse-t-il ?",
    "À l'interlocuteur dédié du siège, plutôt qu'à l'équipe qui accompagne les enfants", "À n'importe quel professionnel de la section, en pleine journée", "À l'enfant lui-même",
    "Les questions de santé relèvent de la référente santé et accueil inclusif, les conditions d'accueil de la responsable de la crèche, l'administratif du siège : chacun a son interlocuteur.");

  /* ───────── 💬 Partage ───────── */
  D('x', "Comment accueillir un parent qui découvre la crèche pour la première fois ?",
    "Pistes : lui dire bonjour et lui souhaiter la bienvenue, un coin « petit salon » sans barrière, lui laisser la parole, présenter les grandes lignes du projet éducatif sans le noyer d'informations, l'inviter à visiter à son rythme.");
  D('e', "Qu'est-ce qui rend l'espace de sieste vraiment accueillant pour un jeune enfant ?",
    "Pistes : son lit à lui, ses draps et son odeur, un lit placé pour voir entrer les personnes, la température (20 °C au maximum), son doudou, un rituel de coucher toujours identique, un adulte patient et confiant.");
  D('e', "Comment organiser les soins d'hygiène pour que chaque enfant ait un vrai moment individuel avec un adulte ?",
    "Pistes : un professionnel disponible pour les soins dès que plus de deux sont présents, du matériel prêt à portée de main, des vêtements de rechange dans les casiers, prévenir son collègue avant de s'absenter, ne pas regrouper les enfants.");
  D('p', "Quelle est votre plus grande difficulté du moment avec votre enfant (repas, sommeil, écrans…) ? Partagez une astuce qui marche chez vous.",
    "Pistes : on échange sans juger. L'important n'est pas la solution parfaite mais ce qui convient à votre enfant et à votre famille.");
  D('x', "Citez trois gestes du quotidien qui montrent à un enfant qu'on le respecte.",
    "Pistes : annoncer ce qu'on va faire avant de le toucher, se mettre à sa hauteur, lui laisser le temps de répondre, le laisser choisir, s'excuser quand on se trompe.");
  D('e', "Un parent critique une collègue devant d'autres parents. Comment réagissez-vous ?",
    "Pistes : rester calme, ne pas se justifier sur place, proposer un échange en privé, prévenir la direction, soutenir l'équipe sans minimiser le ressenti du parent.");
  D('x', "Quel jeu simple et gratuit pourriez-vous proposer à un enfant de 18 mois avec ce que vous avez sous la main ?",
    "Pistes : boîtes à remplir et vider, tissus à cacher, ballon en chaussettes, instruments en casseroles, comptines avec les doigts.");
  D('x', "Quels objets du quotidien ou de récupération, sans danger, proposeriez-vous à un bébé qui explore ?",
    "Pistes : des contenants variés (possibles et impossibles), des tissus, des objets en bois, en métal ou en carton, plusieurs exemplaires identiques. Ce ne sont pas des jouets mais des jeux par excellence : plus neutres, ils offrent plus de possibilités de manipulation.");
  D('e', "Une famille parle peu français. Comment s'assurer qu'elle a compris un protocole (médicament, urgence, allergie) ?",
    "Pistes : phrases courtes, pictogrammes, interprète ou proche présent, demander de reformuler, remettre un document traduit si possible.");
  D('p', "Comment préparez-vous votre enfant à un changement (crèche, école, naissance, déménagement) ?",
    "Pistes : en parler avec des mots simples, lire des livres sur le sujet, visiter, garder des repères, prévoir du temps de qualité.");
  D('e', "Un enfant refuse la sieste. Quelles alternatives respectueuses de son rythme proposez-vous ?",
    "Pistes : ne pas maintenir au lit un enfant qui n'a pas sommeil, le laisser jouer puis lui reproposer plus tard, observer ses signes de fatigue, garder les mêmes horaires et rituels, échanger avec la famille, lui laisser choisir son objet de sécurisation.");
  D('x', "Au lieu de dire « bravo », comment montrer à un enfant qu'on s'intéresse à son jeu ?",
    "Pistes : décrire ce qu'il fait avec des mots, s'émerveiller de ses idées, jouer au même jeu quand il nous y invite, respecter ses essais et ses erreurs. Le « bravo » installe l'enfant dans le système échec/réussite ; l'intérêt de l'adulte construit sa confiance en lui.");

  /* ───────── 😴 Sommeil et 🍽️ alimentation (rangés dans les thèmes existants) ───────── */
  Q('pro', 'x', "Que met-on dans le lit d'un bébé de 3 mois pour la nuit ?",
    "Une gigoteuse adaptée à la saison, et rien d'autre", "Un tour de lit et des peluches pour le protéger", "Un oreiller plat et une couette légère",
    "Un lit nu, un matelas ferme et une gigoteuse : tout objet mou (tour de lit, peluche, couette, oreiller) augmente le risque d'étouffement.");
  Q('dev', 'x', "À quel âge les bébés commencent-ils à faire des nuits plus longues (5-6 heures d'affilée) ?",
    "Souvent entre 3 et 6 mois, avec de grandes différences d'un enfant à l'autre", "Dès la naissance : un nouveau-né fait ses nuits sans se réveiller, sauf s'il est malade", "Pas avant 2 ans : avant, les réveils nocturnes sont toujours un problème à corriger",
    "Le sommeil se construit progressivement. Comparer son bébé à celui des autres n'aide pas : on s'appuie sur ses besoins à lui.");
  Q('dev', 'x', "Un bébé de 8 mois se réveille plusieurs fois par nuit. C'est…",
    "Fréquent : son sommeil se construit par cycles courts et la séparation peut l'inquiéter", "Le signe qu'il a faim à chaque réveil : il faut lui donner un biberon pour qu'il se rendorme", "La preuve qu'on le câline trop et qu'il faut le laisser pleurer pour qu'il apprenne",
    "Un rituel du coucher rassurant, des repères réguliers et une présence calme aident l'enfant à se rendormir.");
  Q('pro', 'x', "Un enfant de 3 ans ne s'endort pas à la sieste. Que fait-on ?",
    "On ne le force pas : il se lève et joue au calme, et on le recouche s'il montre des signes de fatigue", "On l'oblige à rester allongé les yeux fermés jusqu'à la fin de la sieste des autres", "On le laisse pleurer dans sa chambre, porte fermée, jusqu'à ce qu'il finisse par s'endormir",
    "Un enfant qui n'a pas sommeil a besoin de bouger et de jouer. Un adulte patient, constant et qui lui fait confiance le rassure plus que tout.");
  Q('dev', 'x', "Quels signes montrent qu'un tout-petit est fatigué ?",
    "Bâillements, yeux frottés, agitation ou irritabilité, regard dans le vide", "Il demande toujours lui-même à aller se coucher et s'endort en quelques secondes", "Il rit beaucoup et court partout : il est en pleine forme et n'a pas besoin de repos",
    "Un enfant trop fatigué peut devenir très excité. On le couche dès les premiers signes, sans attendre qu'il craque.");
  Q('par', 'p', "Pour endormir son enfant, quelle est la bonne méthode ?",
    "Il n'y en a pas une seule : un rituel rassurant et des repères réguliers comptent plus que la technique", "Le laisser pleurer des heures pour qu'il apprenne à s'endormir seul, quoi qu'il arrive et sans jamais intervenir", "L'endormir toujours dans les bras, sans exception, puis le poser dans son lit sans qu'il s'en aperçoive",
    "Chaque famille et chaque enfant sont différents. L'essentiel : un cadre prévisible, une présence rassurante et la possibilité, peu à peu, de s'endormir sans dépendre d'un seul geste.");
  Q('par', 'p', "Faire dormir un nourrisson dans le lit des parents, c'est…",
    "Déconseillé : il dort plus sûrement dans son propre lit, près des parents", "Recommandé pour qu'il dorme mieux, qu'il se sente rassuré et que les parents se reposent", "Sans risque si l'on fait attention à enlever les oreillers et les couettes, et si les deux parents sont bien reposés",
    "Le couchage partagé augmente le risque de mort inattendue du nourrisson (couette, oreillers, fatigue des parents). Un lit à côté du vôtre permet de rester proche.");
  Q('pro', 'e', "À quel rythme surveille-t-on la sieste dans notre projet pédagogique ?",
    "Toutes les 15 minutes, avec un protocole de surveillance de sieste journalier", "Toutes les heures, sauf pour les enfants qui dorment depuis longtemps et ne bougent plus", "Seulement quand un enfant pleure ou fait du bruit dans le dortoir pendant la sieste",
    "On vérifie aussi que la chambre ne dépasse pas 20 °C, que les lits sont éloignés des sources de chaleur et que l'enfant ne peut rien attraper de dangereux depuis son lit (fils de rideaux, objets sur les étagères).");
  Q('pro', 'x', "Des parents demandent de réveiller leur enfant plus tôt de sa sieste pour qu'il s'endorme mieux le soir. Que fait l'équipe ?",
    "Elle accepte, observe le rythme de l'enfant, en parle avec les parents et réveille toujours en douceur, entre deux cycles", "Elle refuse : le sommeil d'un enfant ne se touche jamais, quelles que soient les demandes de la famille", "Elle réveille brusquement tous les enfants à heure fixe, pour que la journée soit identique pour tous",
    "Le sommeil de nuit est privilégié : une sieste trop tardive peut rendre le coucher du soir difficile. Si l'enfant doit se lever tôt, il doit pouvoir se coucher tôt.");
  Q('pro', 'e', "Pour l'endormissement en collectivité, on propose…",
    "Un accompagnement individuel dès les signes de fatigue, avec son lit, son doudou et un rituel identique", "Un coucher collectif à heure fixe pour que tout le monde dorme en même temps, dans le calme, sans doudou", "Une salle très lumineuse avec de la musique forte pour les endormir tous ensemble plus vite, sans rituel",
    "Chaque enfant a ses propres signes de fatigue. Dès qu'ils se déplacent, les enfants dorment en lits bas et peuvent se coucher et se lever seuls. On respecte leurs positions et leurs rituels d'endormissement.");
  Q('pro', 'x', "À quel âge peut-on commencer la diversification alimentaire ?",
    "Entre 4 et 6 mois (pas avant 4 mois révolus)", "Dès 2 mois", "Après 1 an",
    "Avant 4 mois, le système digestif n'est pas prêt. On introduit les aliments un par un, par petites quantités, sans forcer.");
  Q('pro', 'x', "Peut-on ajouter du sel ou du sucre dans les repas d'un bébé ?",
    "Non : on n'ajoute ni sel ni sucre", "Un peu de sel pour le goût", "Du sucre pour qu'il aime les légumes",
    "Les reins d'un bébé sont immatures et les goûts se forment tôt. On valorise les saveurs naturelles et les herbes.");
  Q('pro', 'x', "Quels aliments doivent être évités entiers avant 4-5 ans (risque d'étouffement) ?",
    "Les fruits à coque (cacahuètes, noisettes) et le raisin entier", "La compote et les purées épaisses, car leur texture peut boucher les voies respiratoires", "Le yaourt nature et les produits laitiers, car ils fragilisent la gorge avant cet âge",
    "On coupe les raisins, tomates cerises et saucisses dans la longueur, et on reste auprès de l'enfant qui mange.");
  Q('par', 'x', "Quelle boisson proposer à un enfant pour étancher sa soif ?",
    "L'eau", "Un jus de fruits à volonté", "Un soda léger",
    "L'eau suffit. Les jus et sodas habituent au goût sucré et favorisent les caries.");
  Q('pro', 'e', "Une maman apporte du lait maternel pour son bébé. À la réception, que faites-vous ?",
    "Vérifier l'étiquette (nom, date, heure) et le mettre tout de suite au réfrigérateur", "Le laisser sur le plan de travail jusqu'au repas, pour qu'il soit déjà à bonne température", "Le mélanger à du lait infantile pour gagner de la place dans le réfrigérateur et dans le biberon",
    "On respecte la chaîne du froid et le protocole de l'établissement sur la conservation et la réchauffe du lait maternel.");
  Q('pro', 'e', "Un enfant allergique à l'œuf (PAI) : le plat du jour contient de la mayonnaise. Que faire ?",
    "Ne pas lui en donner et lui servir un repas conforme à son PAI", "Retirer la mayonnaise et lui donner le reste", "Lui en donner un tout petit peu",
    "Même une trace peut déclencher une réaction. On évite aussi les contacts entre ustensiles et on garde la trousse d'urgence accessible.");
  Q('par', 'p', "Mon enfant refuse de manger. Que faire ?",
    "Éviter de forcer, de punir ou de promettre un dessert ; proposer, accompagner et manger ensemble", "Promettre un dessert ou un jeu s'il finit son assiette, pour l'encourager à manger de tout sans discuter", "Le laisser grignoter toute la journée, devant un écran, pour qu'il ait toujours un peu mangé avant le repas",
    "L'appétit varie d'un jour à l'autre. À table, un cadre calme, sans écran, avec des horaires réguliers aide à retrouver le plaisir de manger.");
  Q('ped', 'x', "Un bébé veut manger seul et met de la nourriture partout. L'adulte…",
    "Le laisse explorer avec les mains puis la cuillère : c'est un apprentissage", "Le nourrit lui-même à la cuillère, pour que le repas soit plus propre et plus rapide", "Lui interdit de toucher la nourriture avec ses mains, pour lui apprendre les bonnes manières",
    "Toucher, sentir, goûter : l'enfant découvre les aliments avec tous ses sens. On protège les vêtements et on reste tolérant face au désordre.");
  Q('pro', 'x', "Quel lait donner à un bébé de 8 mois qui n'est pas allaité ?",
    "Un lait infantile adapté à son âge", "Du lait de vache entier", "Une boisson végétale (amande, avoine, soja)",
    "Avant 1 an, le lait de vache et les boissons végétales ne couvrent pas les besoins du bébé (fer, graisses, vitamines).");
  Q('pro', 'e', "Avant de préparer ou de servir le repas des enfants, l'adulte…",
    "Se lave les mains au savon, surtout après un change", "Met simplement un tablier par-dessus sa tenue", "Passe un peu de gel sur des mains visiblement sales",
    "Un gel ne remplace pas le savon sur des mains souillées. L'hygiène des mains est la base de la sécurité des repas.");
  Q('pro', 'e', "Lors d'un change où il n'y a que des urines, que fait-on ?",
    "On rince à l'eau : le savon n'est pas nécessaire à chaque change", "On lave systématiquement au savon pour être sûr que la peau est propre", "On n'essuie pas du tout, pour ne pas irriter la peau fragile du bébé",
    "Les savons utilisés sont sans produits chimiques. Les produits de soin comme le liniment protègent la peau mais ne nettoient pas, et ne s'appliquent pas en cas d'irritation.");
  D('x', "Quels rituels du coucher ou de la sieste fonctionnent bien pour vous (en famille ou en crèche) ?",
    "Pistes : lumière tamisée, histoire ou chanson toujours identique, câlin, doudou, signaux de fin de journée, chuchoter pour annoncer ce qui va se passer.");
  D('x', "Comment rendre le temps du repas agréable pour un enfant qui mange peu ou refuse de goûter ?",
    "Pistes : manger avec lui, présenter de petites quantités, nommer les aliments, le laisser se servir, éviter les récompenses et les pressions, patience (8 à 10 essais).");

  /* ───────── 🧴 Hygiène et 🛡️ sécurité ───────── */
  Q('par', 'e', "Que contient le mail envoyé à une famille après la première rencontre ?",
    "Un remerciement chaleureux, les dates des prochaines venues et le code de la porte d'entrée", "Le règlement de fonctionnement complet à signer et à renvoyer avant la prochaine venue de l'enfant", "Le questionnaire de santé à renvoyer, avec le carnet de vaccination et une photocopie d'un justificatif de domicile",
    "La famille a ainsi une trace écrite, facile à retrouver. L'équipe complète aussi l'album de l'enfant et note les informations utiles dans le cahier d'équipe.");
  Q('pro', 'x', "Peut-on mélanger de l'eau de Javel avec un détartrant ou un autre produit ménager ?",
    "Jamais : le mélange peut dégager un gaz toxique", "Oui, ça nettoie mieux", "Oui, dans une pièce fermée",
    "On n'associe pas les produits, on suit le mode d'emploi et on aère. Les produits restent dans leur emballage d'origine.");
  Q('pro', 'x', "Où range-t-on les produits d'entretien ?",
    "Hors de portée des enfants, dans leur emballage d'origine, dans un placard fermé ou en hauteur", "Dans une bouteille d'eau vide pour gagner de la place et les ranger plus facilement dans le placard", "Sous l'évier, la porte entrouverte pour pouvoir les attraper facilement pendant le nettoyage de la journée",
    "Une bouteille d'eau ou de jus attire l'enfant : un produit ménager avalé est une urgence (15 ou centre antipoison).");
  Q('pro', 'x', "Après avoir mouché un enfant, l'adulte…",
    "Jette le mouchoir à usage unique et se lave les mains", "Garde le mouchoir dans sa poche pour le réutiliser", "Essuie simplement ses doigts sur son vêtement",
    "Un mouchoir à usage unique, une poubelle fermée et des mains lavées limitent la propagation des rhumes et des gastros.");
  Q('pro', 'x', "Dès 2-3 ans, quel geste apprend-on à un enfant qui tousse ou éternue ?",
    "Tousser ou éternuer dans son coude", "Dans ses mains", "À l'air libre, sans rien faire",
    "Le pli du coude évite de contaminer les mains, donc les objets et les autres enfants. Les adultes montrent l'exemple.");
  Q('dev', 'x', "Vers quel âge le sommeil de l'enfant ressemble-t-il à celui de l'adulte (mêmes cycles et mêmes phases) ?",
    "Vers 3 ans", "Dès la naissance", "Vers 8 ans",
    "De 0 à 3 ans, l'organisation du sommeil se met en place : cycles courts au début, puis de plus en plus longs, avec de nouvelles phases.");
  Q('pro', 'e', "Le matelas à langer est nettoyé…",
    "Après chaque change, ou protégé par un papier à usage unique changé à chaque enfant", "Une fois par jour, en fin de journée, avec un produit désinfectant adapté à la peau des enfants de la section", "Une fois par semaine, le vendredi soir, avec un détergent désinfectant et un temps de contact assez long",
    "Le plan à langer touche les fesses de chaque enfant : le nettoyage après chaque change est la règle.");
  Q('pro', 'e', "Pour la literie et le linge, la règle est…",
    "Une literie personnelle pour chaque enfant, changée dès qu'elle est souillée et régulièrement", "Un drap commun à tous les enfants de la section, changé une fois par semaine seulement", "Un lavage uniquement en fin d'année, lors du grand nettoyage de la crèche, pour user moins le linge",
    "Un enfant malade peut contaminer les autres par la literie. Les doudous sont aussi personnels, et lavés selon le protocole.");
  Q('par', 'p', "Où ranger les médicaments à la maison ?",
    "En hauteur, dans un placard fermé, hors de portée des enfants", "Dans le sac à main posé par terre", "Dans la salle de bain, à portée de main",
    "Les médicaments sont une cause fréquente d'intoxication des tout-petits. Même un sirop doux n'est pas anodin.");
  Q('pro', 'e', "À quelle fréquence aérer les pièces où vivent les enfants ?",
    "Chaque jour, au moins 10 minutes, même en hiver", "Seulement l'été", "Jamais, pour éviter de refroidir les enfants",
    "L'air des pièces se charge en humidité, microbes et polluants. On aère pendant que les enfants sont dans une autre pièce.");

  Q('par', 'p', "Que faire des prises électriques accessibles aux tout-petits ?",
    "Les équiper d'obturateurs ou de prises sécurisées", "Les laisser telles quelles : l'enfant apprendra à ne pas y toucher", "Les cacher derrière un rideau",
    "Un enfant explore avec les doigts : l'obturateur évite l'électrisation. Les rallonges et multiprises sont aussi rangées.");
  Q('pro', 'x', "Une barrière d'escalier doit être…",
    "Fixée en haut et en bas, et vérifiée régulièrement", "Posée de temps en temps quand on y pense", "Inutile dès que l'enfant sait marcher",
    "Les chutes dans les escaliers sont fréquentes entre 1 et 3 ans. On vérifie aussi que l'enfant ne peut pas l'escalader.");
  Q('par', 'p', "Fenêtres et balcons : que faire avec un jeune enfant ?",
    "Ne laisser aucun meuble sous la fenêtre et sécuriser l'ouverture (entrebâilleur, verrou)", "Compter sur le fait qu'il a peur du vide : un jeune enfant n'ira jamais près d'une fenêtre ouverte", "L'envoyer jouer sur le balcon seul, pour qu'il prenne l'air pendant qu'on prépare le repas à côté",
    "Un enfant peut grimper en quelques secondes. Un meuble ou une chaise sous une fenêtre devient un escabeau.");
  Q('par', 'p', "Les cordons de rideaux ou de stores sont…",
    "Un risque de strangulation : ils doivent être hors de portée", "Sans danger s'ils sont courts", "Un jeu intéressant pour éveiller l'enfant",
    "On attache ou on enlève les cordons, et on éloigne le lit des rideaux.");
  Q('par', 'x', "Piscine gonflable, seau, baignoire : que faut-il retenir ?",
    "Un enfant peut se noyer en quelques centimètres d'eau et en silence : surveillance constante à portée de bras", "Dès qu'il porte des brassards, il ne risque plus rien : on peut le laisser jouer seul un moment dans l'eau", "On peut s'éloigner brièvement si l'eau est basse, puisqu'on reste dans le même jardin et qu'on entend les enfants",
    "La noyade est silencieuse. On vide les récipients après usage et on garde le regard sur l'enfant, sans téléphone.");
  Q('pro', 'x', "Dans une chaise haute, l'enfant doit être…",
    "Attaché avec le harnais complet et jamais laissé seul", "Assis sans harnais s'il se tient droit", "Laissé seul quelques minutes pour manger",
    "Le harnais empêche les glissades sous le plateau et les chutes. L'adulte reste à proximité.");
  Q('pro', 'e', "Une alarme incendie sonne dans la crèche. Quel est le bon réflexe ?",
    "Évacuer les enfants selon le plan d'évacuation et faire l'appel avec la liste des présents", "Éteindre soi-même le feu avant de faire sortir les enfants, si la flamme est encore petite, puis évacuer", "Rassembler les enfants à l'intérieur, loin des fenêtres, en attendant l'arrivée des pompiers sur place",
    "On appelle le 18 et on attend l'accord des pompiers pour raccrocher, on ouvre les portes de secours, on sort les lits d'évacuation, on prend la feuille de présence, le téléphone et le sac d'évacuation, on désigne une personne pour vérifier les locaux et les lits, et on ne réintègre la crèche que sur consigne.");
  Q('pro', 'x', "Un enfant avale une pile bouton. Que faire ?",
    "Appeler le 15 tout de suite, sans le faire vomir ni manger", "Attendre qu'elle sorte naturellement", "Lui faire boire beaucoup d'eau",
    "Une pile bouton peut brûler l'œsophage en quelques heures. Les aimants avalés sont aussi une urgence. On garde l'emballage ou la référence.");
  Q('pro', 'e', "Un parent inconnu vient chercher un enfant. Vous…",
    "Ne le lui remettez que s'il est autorisé par les parents et que son identité est vérifiée", "Le lui remettez s'il connaît le prénom de l'enfant, celui de ses parents et l'adresse de la famille", "Le lui remettez s'il apporte le doudou ou un objet que l'enfant reconnaît tout de suite, car l'enfant lui fait confiance",
    "On suit la liste des personnes autorisées. En cas de doute, on contacte les parents ou la direction avant toute remise.");
  Q('pro', 'e', "Comment reconnaît-on une couche bien ajustée ?",
    "On passe deux doigts au niveau de l'abdomen, elle ne serre pas les cuisses et ses élastiques sont sortis", "Elle est bien serrée à la taille et aux cuisses, sans aucun espace, pour éviter toute fuite", "Elle est d'une taille au-dessus, pour qu'elle dure plus longtemps et coûte moins cher",
    "Il faut la bonne taille, en fonction du poids de l'enfant, pour que la couche ne serre pas et n'irrite pas sa peau.");
  Q('dev', 'x', "Jusqu'à quel âge l'allaitement exclusif est-il recommandé ?",
    "Jusqu'à 6 mois, puis il peut se poursuivre aussi longtemps qu'on le souhaite", "Jusqu'à 3 mois, puis il faut passer au lait infantile pour que le bébé grandisse bien", "Jusqu'à 12 mois exactement, puis il doit s'arrêter complètement",
    "Même s'il dure moins de six mois, l'allaitement reste très bénéfique. Après 6 mois, le lait seul ne suffit plus : la diversification se met en place entre 4 et 6 mois.");
  Q('ped', 'x', "Pourquoi sortir même quand il fait froid ou qu'il pleut ?",
    "L'air frais limite les infections respiratoires ; on sort avec une tenue adaptée", "Pour fatiguer les enfants avant la sieste, car le froid et la pluie les épuisent vite", "Pour que les enfants s'habituent au froid et ne tombent plus jamais malades ensuite",
    "Recevoir les sensations liées au climat permet aux enfants d'apprendre leur environnement. Surpantalon imperméable, vêtement chaud et bottes sont prévus pour cela.");
  Q('pro', 'e', "Après un accident ou un incident, que consigne-t-on ?",
    "Les faits, l'heure, les gestes réalisés, et on prévient les parents et la direction", "Rien si l'enfant va bien : on ne note que les accidents qui ont demandé un soin médical ou un passage à l'hôpital", "Uniquement le nom de l'enfant et l'heure de l'incident, pour ne pas surcharger son dossier",
    "Une trace écrite précise protège l'enfant, la famille et l'équipe, et sert à améliorer la prévention.");
  Q('pro', 'e', "Lors d'une sortie à l'extérieur, que fait-on avant de partir ?",
    "Compter les enfants avec la liste (départ, pendant, retour), emporter la trousse de secours et un téléphone", "Partir sans compter : on connaît les enfants, et le taux d'encadrement suffit à les surveiller tout au long du trajet", "Laisser les enfants marcher sans surveillance rapprochée, pour qu'ils puissent explorer librement la rue et le parc",
    "On compte à chaque étape et on garde les enfants dans son champ de vision, avec le taux d'encadrement prévu.");
  D('x', "À hauteur d'enfant (environ 80 cm du sol), quels dangers repérez-vous dans la pièce où vous êtes ?",
    "Pistes : prises, câbles, angles de meubles, objets coupants, produits à portée, fenêtres, petits objets au sol. Qu'est-ce qui peut être réglé tout de suite ?");
  D('e', "Racontez un « presque-accident » dont vous avez tiré une leçon. Qu'avez-vous changé ensuite ?",
    "Pistes : on parle de faits et d'organisation, pas de fautes. L'objectif est d'améliorer la prévention ensemble.");

  /* ───────── Pour tous les âges de la micro-crèche : dès 2 mois et demi, jusqu'à 3-4 ans ───────── */
  Q('dev', 'x', "Vers quel âge un bébé tient-il sa tête seul ?",
    "Vers 3-4 mois", "Dès la naissance", "Vers 8 mois",
    "Avant, on soutient toujours la tête et la nuque, au change, au portage et au biberon.");
  Q('pro', 'e', "Un bébé de 3 mois éveillé est posé sur le ventre sur un tapis. Qu'en pensez-vous ?",
    "C'est bénéfique tant qu'il est éveillé et surveillé : nuque et dos se renforcent", "C'est dangereux jusqu'à 1 an : on ne le pose jamais sur le ventre, même éveillé et surveillé", "On peut l'y laisser dormir un moment, tant qu'on reste dans la pièce et qu'il respire bien",
    "Ce temps « ventre » éveillé aide la motricité. Pour dormir, on couche toujours le bébé sur le dos.");
  Q('dev', 'x', "Vers 4-6 mois, un bébé porte tout à la bouche. Pourquoi ?",
    "C'est sa façon d'explorer le monde : on lui propose des objets propres et adaptés", "C'est une mauvaise habitude à corriger tout de suite, en lui retirant les objets des mains", "Il a toujours faim, il faut donc lui donner à manger plus souvent entre les repas",
    "La bouche est son principal outil d'exploration. On surveille la taille des objets et on lave les jouets régulièrement.");
  Q('pro', 'e', "Pendant les soins d'un petit bébé (change, habillage), on…",
    "Lui annonce ce qu'on fait, on le regarde et on lui parle : le soin devient un moment de relation", "Va le plus vite possible sans rien dire, pour gagner du temps et limiter les pleurs", "Profite du soin pour parler avec ses collègues de la journée ou des autres enfants",
    "Les soins sont des temps privilégiés d'attention individuelle : respect du rythme, gestes doux, regards et paroles.");
  Q('par', 'e', "Combien de principes compte la charte nationale pour l'accueil du jeune enfant ?",
    "10", "5", "20",
    "Les projets éducatifs de tous les modes d'accueil doivent respecter ces dix principes, qui reconnaissent les lieux d'accueil comme des lieux à haute valeur éducative.");

  /* ───────── Projet éducatif et pédagogique Koalakids (01/10/2025) ───────── */
  Q('dev', 'x', "Quelles sont les trois grandes découvertes de base du jeune enfant ?",
    "Moi et mon corps dans l'espace, moi et les objets, moi et les autres", "Lire, écrire et compter, pour bien préparer l'entrée en école maternelle", "Marcher, parler et manger seul, trois acquis à obtenir le plus tôt possible",
    "Le bébé dispose dès la naissance de savoirs initiaux. Il les développe en explorant son corps, les objets et les autres personnes, dans un environnement sécurisant et stimulant.");
  Q('ped', 'e', "Comment organise-t-on les objets de jeu au fil de la matinée ?",
    "On les réorganise et on les enrichit de nouveaux objets quand une proposition ouvre ou ferme", "On sort tout dès le matin pour toute la journée, afin que les enfants aient le choix", "On ne change rien de la matinée, pour ne pas perturber les enfants qui jouent",
    "Équilibrer régularité et nouveauté : les bébés comprennent mieux ce qui est régulier, et la nouveauté les intrigue et favorise de nouvelles recherches.");
  Q('ped', 'e', "Pour favoriser les échanges entre jeunes enfants, on propose…",
    "Plusieurs objets identiques en nombre suffisant, pour qu'ils puissent s'imiter", "Des objets tous différents, pour qu'ils apprennent à se les échanger et à partager", "Un seul objet très attractif, pour qu'ils apprennent à attendre leur tour",
    "L'imitation simultanée est une forme de communication entre enfants de cet âge : la notion d'échange est encore trop abstraite. Cela évite aussi bien des conflits.");
  Q('ped', 'e', "Un professionnel doit s'absenter un instant pour un soin. Que fait-il ?",
    "Il prévient un collègue qui reste présent pour les enfants, et il s'absente le moins longtemps possible", "Il part sans rien dire, pour ne pas interrompre le jeu et ne pas inquiéter les enfants", "Il demande aux enfants de le suivre, pour qu'ils ne restent jamais sans lui",
    "Celui qui accompagne les bébés ne se déplace pas : c'est l'autre professionnel qui se mobilise, pour ne pas laisser les enfants sans regard d'adulte.");
  Q('ped', 'e', "Pour un jeu salissant (patouille, peinture, pâtisserie), il est préférable d'être…",
    "Deux professionnels : l'un gère les entrées, les sorties et le matériel, l'autre accompagne le jeu", "Un seul professionnel, pour tout superviser et garder tous les enfants sous son regard", "Aucun : on laisse les enfants jouer seuls pour développer leur autonomie sans surveillance",
    "La manipulation salissante demande une organisation : un adulte disponible pour les enfants, un autre pour ce que cela suppose en nettoyage et en circulation.");
  Q('ped', 'e', "Combien de propositions de jeu sont ouvertes dès que possible le matin ?",
    "Au moins deux, pour ne pas concentrer tous les enfants au même endroit", "Une seule, plus facile et plus sûre à surveiller quand l'équipe est peu nombreuse", "Autant que d'enfants, avec un jouet différent pour chacun",
    "Les enfants jouent là où se trouvent l'adulte et les objets. Deux propositions leur permettent de choisir et d'exercer leur autonomie.");
  Q('ped', 'e', "Pourquoi évite-t-on de regrouper tous les enfants pour le lavage des mains ou pour des « temps forts » ?",
    "Parce que les jeunes enfants ne fonctionnent pas encore en groupe : c'est frustrant et stressant", "Parce que cela prend trop de place et gêne la circulation des adultes dans la salle de jeu", "Parce que les enfants n'aiment pas se laver les mains et finissent toujours par pleurer",
    "Les soins, le repas et le sommeil se font individuellement, au rythme de chacun, avec une organisation « en orchestre » où chaque professionnel joue sa partition.");
  Q('ped', 'e', "Un enfant veut faire seul quelque chose qu'on pense trop difficile pour lui. Que propose-t-on ?",
    "Trouver l'astuce qui lui laisse une participation dans l'action", "Faire à sa place pour aller plus vite et éviter qu'il se mette en difficulté", "Lui interdire d'essayer tant qu'il n'est pas assez grand pour y arriver",
    "Chaque enfant est à son maximum de développement : pas de comparaison, pas de brusquerie pour aller plus vite, pas de refus pour le ralentir.");
  Q('pro', 'e', "Où range-t-on les vêtements de rechange des enfants ?",
    "Dans leur casier, pour limiter les déplacements inutiles", "Dans le vestiaire d'entrée, avec les manteaux et les chaussures", "Au bureau de la direction",
    "Les parents sont invités à fournir des vêtements de rechange pour que l'enfant dispose chaque jour de vêtements propres et agréables à porter. Le réassort des produits d'hygiène se fait le soir ou tôt le matin.");
  Q('pro', 'e', "Un enfant refuse le change. Quels choix peut-on lui proposer ?",
    "Finir son jeu avant, choisir la personne, être changé debout ou allongé", "Aucun : le change est obligatoire et immédiat, quoi que dise l'enfant ou son humeur", "Choisir s'il veut être changé ou non, et attendre qu'il soit d'accord",
    "Les choix portent sur la façon dont se déroule le soin. Un enfant qui marche peut être changé debout : c'est plus rapide et il est plus acteur.");
  Q('ped', 'e', "Quelle formule respecte le mieux l'enfant pendant un change ?",
    "« Je vais changer ta couche »", "« Je vais changer tes fesses »", "« Tu es tout sale, je te change »",
    "Nos mots reflètent la façon dont l'enfant et le soin sont considérés : c'est la couche qui est changée, et le langage doit permettre d'envisager le soin, pas juger l'enfant qui n'a pas encore acquis la continence.");
  Q('pro', 'e', "Avant de commencer un soin, l'adulte…",
    "Annonce à l'enfant ce qui va se passer et lui laisse la possibilité d'accepter", "Le prend et le change rapidement sans rien dire, pour ne pas l'inquiéter ni le retarder", "Le déshabille entièrement dès le début pour gagner du temps pendant le soin",
    "Pas de déshabillage inutile, une main toujours sur l'enfant, une température agréable, des gestes doux (le rouler sur le côté, sans le soulever par les pieds) : le soin est un moment de relation individuelle.");
  Q('pro', 'e', "Quels produits et quelles quantités sert-on aux enfants ?",
    "Des produits et du matériel réglementaires (loi Egalim) et des quantités adaptées aux recommandations nationales", "Ce que les parents apportent chaque jour dans le sac de leur enfant, sans autre contrôle", "Les quantités maximales, pour que les enfants finissent toujours leur assiette",
    "On reste attentif à ce que l'enfant éprouve : faim, plaisir, dégoût, satiété. On n'exige pas qu'il finisse son assiette.");
  Q('pro', 'x', "Un enfant recrache un aliment qu'il n'aime pas. Que fait l'adulte ?",
    "Il l'accepte, ne force pas à goûter et représente régulièrement l'aliment", "Il lui fait finir son assiette, en insistant doucement jusqu'à ce qu'il goûte", "Il le garde à table jusqu'à ce qu'il avale, pour qu'il apprenne à manger de tout",
    "On entend le « non » du premier coup, sans chantage. Les enfants se méfient parfois d'aliments inconnus : on les leur présente régulièrement pour les familiariser.");
  Q('pro', 'e', "Comment s'assure-t-on que les jeunes enfants boivent entre les repas ?",
    "De l'eau est en libre accès (broc et verres, « bar à eau ») et on en propose à ceux qui ne demandent pas", "On ne donne de l'eau qu'au moment des repas, pour ne pas couper l'appétit avant le repas suivant", "On attend qu'ils réclament à boire, car un enfant sait demander quand il a soif",
    "Les jeunes enfants expriment peu leur soif : en dehors des repas, elle doit être prise en considération.");
  Q('pro', 'x', "Un bébé de 3 mois montre des signes de faim. Que fait-on ?",
    "On prépare son biberon tout de suite : avant 4 mois, pas de réserve, il ne peut pas attendre", "On attend l'heure prévue du biberon : un bébé s'habitue vite à un rythme fixe, même à 3 mois", "On lui donne un biberon préparé à l'avance et conservé au frais, pour qu'il n'attende pas du tout",
    "On repère les signes de faim et on propose à manger avant qu'il ne réclame à cor et à cris. La préparation respecte les règles d'hygiène et de conservation.");
  Q('pro', 'e', "Pour donner la cuillère à un enfant, l'adulte…",
    "Se place à sa hauteur, face à lui, suit son rythme et reste en relation du début à la fin du repas", "Reste debout et enchaîne les cuillères pour gagner du temps pendant le service", "Se relève pour préparer la suite pendant le repas, sans quitter l'enfant du regard",
    "Le nourrissage est une relation : l'enfant vit mal que l'adulte la rompe pour des raisons matérielles. On prévoit tout à portée de main et on propose dès que possible une double cuillère.");
  Q('pro', 'x', "Vers quel âge propose-t-on des aliments en texture granuleuse (écrasés) ?",
    "Vers 8 mois, après des purées lisses au début", "Dès le début de la diversification", "Seulement après 2 ans",
    "Diversification entre 4 et 6 mois, textures lisses puis granuleuses vers 8 mois, morceaux vers un an. L'enfant mange sans texture adaptée entre 2 et 3 ans.");
  Q('pro', 'e', "À table, on accepte que les enfants…",
    "Se salissent, manipulent les aliments, bougent et mangent à leur rythme", "Ne touchent pas la nourriture avec leurs mains, pour apprendre les bonnes manières", "Restent assis jusqu'à avoir fini leur assiette, même si cela dure longtemps",
    "Il est normal que l'enfant se salisse : c'est à l'adulte de prévoir des facilités de nettoyage. Les enfants apprennent à manger en touchant et en imitant.");
  Q('pro', 'e', "Un enfant qui marche dort en lit bas. Porte-t-il une gigoteuse ?",
    "Non : il risquerait de tomber en voulant se lever ; on le couvre d'un drap ou d'une couverture", "Oui, toujours, comme pour les bébés, pour qu'il n'ait pas froid et reste bien couvert pendant la sieste", "Oui, pour qu'il ne puisse pas se lever seul et reste couché jusqu'à la fin de la sieste des autres",
    "Les bébés qui ne se déplacent pas dorment sur le dos, sans oreiller ni couette ni couverture. Les enfants qui marchent sortent seuls de leur lit bas : cela favorise leur autonomie.");
  Q('pro', 'e', "Quand couche-t-on un enfant ?",
    "Dès qu'il montre des signes de fatigue, encore éveillé, pour qu'il fasse le lien entre fatigue et sommeil", "À heure fixe pour tous, dès que l'horloge indique l'heure de la sieste", "Quand il s'est endormi dans nos bras, pour qu'on le dépose sans qu'il se réveille",
    "Bâillements, yeux frottés, doudou réclamé, excitation, pâleur : chaque enfant a ses signes. L'enfant apprend à dormir par la répétition et les rituels de coucher et de lever.");
  Q('pro', 'e', "Si possible, comment place-t-on le lit d'un jeune enfant ?",
    "De façon qu'il voie entrer les personnes, pour que les visages n'apparaissent pas d'un coup au-dessus de sa tête", "Face au mur, pour qu'il ne soit pas distrait par les allées et venues et s'endorme plus vite", "Au centre de la pièce, pour que les adultes puissent le surveiller depuis tous les côtés",
    "Son lit lui est propre : s'il est partagé avec un autre enfant, ses draps sont conservés pour son retour afin qu'il retrouve son odeur. L'enfant a besoin d'un nid sensoriel qui le sécurise.");
  Q('par', 'e', "La communication « collective » avec les parents, c'est…",
    "Les informations destinées à tous en même temps : mails collectifs, planning affiché, expositions de photos, newsletter", "Le cahier d'échange propre à chaque enfant, où l'on note ses repas, ses siestes et ses soins de la journée, pour chaque famille", "Les entretiens individuels sur rendez-vous, où l'on aborde le développement de l'enfant avec chacun de ses parents",
    "Elle s'accompagne d'une communication individuelle (cahier parental, tableaux de la vie quotidienne, album) et des réunions de rentrée, cafés parentaux ou ateliers.");
  Q('par', 'e', "Que privilégie-t-on lors de la première rencontre avec une famille ?",
    "L'écoute de ce que les parents ont envie de dire, plutôt qu'un questionnaire préétabli", "Un questionnaire détaillé à remplir ensemble, pour connaître tout de suite la famille et l'enfant", "La lecture complète du règlement et la signature des documents administratifs obligatoires",
    "Laisser la main aux parents donne plus de renseignements et leur signifie que ce sont eux qui décident ce que l'équipe a besoin de savoir. On présente aussi les grandes lignes du projet éducatif, sans les noyer d'informations.");
  Q('par', 'e', "Où note-t-on les informations confidentielles (traitement, incident) ?",
    "Dans le cahier d'équipe, réservé aux professionnels", "Dans le cahier parental à l'entrée", "Sur le tableau des repas visible de tous",
    "Le cahier parental sert à la communication courante avec la famille ; le cahier d'équipe garantit la confidentialité. Chaque professionnel lit les deux chaque jour.");
  Q('par', 'e', "Un parent est mécontent à propos de la santé de son enfant. Qui lui répond ?",
    "La référente santé et accueil inclusif, à l'oral (appel ou rencontre), avec un écrit au besoin ; la réclamation est tracée", "Le premier collègue disponible, sans en garder trace, pour que l'échange reste informel et ne donne pas lieu à une réclamation officielle", "Personne : on laisse passer quelques jours, le temps que le parent se calme et que la situation se règle d'elle-même",
    "Pour les conditions d'accueil, c'est la responsable de la crèche, avec la coordinatrice pédagogique au besoin. Pour une question administrative, l'interlocuteur dédié du siège. Toutes les réclamations sont tracées.");
  Q('par', 'e', "Que doit refléter la newsletter envoyée aux parents ?",
    "La vie de la crèche (photos, vidéos, recettes, chansons), sans injonctions : celles-ci se disent à l'oral", "Les rappels du règlement et des consignes à respecter, comme les horaires et les tenues à apporter chaque mois", "La liste des absences et des retards du mois, pour que chaque parent puisse y voir sa situation personnelle",
    "La newsletter est le « rendez-vous plaisir » des parents : elle met en valeur les expériences et les apprentissages des enfants.");
  Q('par', 'e', "À quoi sert l'album de l'enfant ?",
    "À raconter sa vie à la crèche (photos, mots doux, anecdotes), en libre accès et remis à son départ", "À noter ses repas, ses siestes et ses changes de la journée pour informer les parents chaque soir, comme sur un cahier de liaison", "À garder ses dessins et ses bricolages pour les remettre aux parents à chaque fin de mois",
    "C'est un outil de communication enfant-parents-professionnels qui s'inscrit dans le partenariat éducatif.");
  Q('par', 'e', "Une famille arrive en urgence, sans temps de préparation. Que fait l'équipe ?",
    "Elle l'accueille avec la même chaleur, sans ajouter d'inquiétude, et fait confiance à l'enfant pour tisser des liens", "Elle refuse tant que l'entrée n'est pas préparée, car une arrivée sans adaptation est dangereuse pour l'enfant comme pour l'équipe", "Elle impose un protocole d'adaptation accéléré à la famille, avec des horaires précis à respecter dès le premier jour",
    "On s'appuie sur l'observation de l'enfant et sur ses signaux. On fera plus ample connaissance avec la famille au fil des arrivées et des départs.");
  D('e', "Racontez une situation où vous avez laissé l'enfant « vous guider » (modèle de l'accompagnement). Qu'est-ce que cela a changé ?",
    "Pistes : regarder ce que l'enfant fait avant d'intervenir, lui laisser le choix de la façon, accepter son rythme, se demander ce qu'il cherche à comprendre.");

  /* ───────── Vos protocoles (catégories « Protocoles » du module Documents) ───────── */
  Q('pro', 'e', "À partir de combien de selles liquides demande-t-on aux parents de venir chercher leur enfant ?",
    "Dès la 3e : on les prévient par message dès la 2e", "Dès la 1re", "Dès la 5e",
    "Les selles molles ne sont pas une diarrhée. On réhydrate l'enfant toutes les 15 minutes (eau ou soluté de réhydratation orale), on renforce l'hygiène et on prévient la responsable et la direction.");
  Q('pro', 'e', "Comment prépare-t-on le soluté de réhydratation orale pour un enfant qui a la diarrhée ?",
    "Un sachet dans 200 ml d'eau, sans le mélanger à rien d'autre", "Un sachet dans un biberon de lait", "Un sachet dans un jus de fruits pour qu'il le boive",
    "L'enfant le boit à volonté. En cas de léthargie, de comportement anormal ou de respiration très rapide, on appelle le 15 ; un enfant de moins de 4 mois est considéré comme à risque.");
  Q('pro', 'e', "Quand soupçonne-t-on une toxi-infection alimentaire collective (TIAC) ?",
    "Quand au moins deux personnes ayant mangé le même repas ont en même temps des symptômes similaires, souvent digestifs", "Dès qu'un enfant a une seule selle liquide, car cela prouve que le repas de la veille était forcément contaminé", "Quand un parent se plaint du goût du repas servi à son enfant, ou si le menu a été préparé à la dernière minute",
    "On arrête la distribution, on surveille les enfants, on prévient la responsable et la direction, puis la DDPP, la PMI et le prestataire de repas. La TIAC est une maladie à déclaration obligatoire : on garde les fiches d'autocontrôle et le plan de maîtrise sanitaire à disposition.");
  Q('pro', 'e', "Pour combien de maladies l'éviction de la collectivité est-elle une obligation réglementaire ?",
    "11 pathologies seulement, sur avis médical", "Toutes les maladies contagieuses", "Uniquement la rougeole",
    "Parmi elles : angine à streptocoque, coqueluche, hépatite A, impétigo à lésions étendues, méningocoque, oreillons, rougeole, scarlatine, tuberculose, gastro-entérites à E. coli et à Shigelles. La direction est informée de toute éviction par téléphone ou SMS.");
  Q('pro', 'e', "Un enfant revient chez le médecin et n'a pas de certificat. Que fait l'équipe ?",
    "Rien de particulier : ce n'est pas obligatoire, on le surveille et on appelle les parents s'il ne va pas bien", "Elle refuse l'enfant, tant que le médecin n'a pas confirmé par écrit qu'il n'est plus contagieux et qu'il peut revenir", "Elle exige un certificat avant de l'accueillir, même si l'enfant ne semble pas malade ce matin-là, pour la protection du groupe",
    "Un enfant malade le matin peut être accueilli si la direction ou le référent technique, en accord avec l'équipe, le juge apte à rester. S'il y a des médicaments, l'ordonnance, l'autorisation parentale et le médicament fermé dans sa boîte d'origine sont obligatoires.");
  Q('pro', 'e', "Un enfant a une conjonctivite. Quelle mesure est prévue ?",
    "Pas d'éviction obligatoire : on nettoie chaque œil avec du sérum physiologique et une compresse stérile par œil", "Éviction obligatoire de 8 jours, avec un certificat de guérison à fournir avant le retour dans la structure de l'enfant", "Un collyre antibiotique donné par l'équipe dès les premiers signes, sans ordonnance, pour éviter la contagion aux autres",
    "On nettoie 3 fois par jour et à chaque écoulement, on se lave les mains avant et après, on désinfecte le plan de change et les jouets, et on incite les parents à consulter. Un collyre n'est instillé que sur ordonnance.");
  Q('pro', 'e', "Un enfant bave beaucoup, mordille et geint : on soupçonne une douleur dentaire. Que fait-on ?",
    "On envoie un SMS aux parents pour demander l'autorisation de donner une dose adaptée à son poids, et on attend leur réponse", "On donne tout de suite une dose de paracétamol, sans prévenir personne, puisque la douleur dentaire est fréquente à cet âge", "On appelle le 15 en urgence, car toute douleur d'un jeune enfant nécessite un avis immédiat du SAMU",
    "Le registre de soin est rempli à chaque fois qu'un médicament est donné.");
  Q('pro', 'e', "Un enfant a une détresse respiratoire. Que ne fait-on jamais ?",
    "Lui donner à boire ou à manger", "L'installer en position semi-assise", "Rester auprès de lui",
    "On l'installe semi-assis, au calme, on desserre ses vêtements, on demande de l'aide, on ne le quitte pas des yeux et on appelle le 15. Signes : respiration rapide, lèvres bleues, creusement des côtes, bruits anormaux.");
  Q('pro', 'e', "Dans quel délai maximum doit-on suturer une plaie qui en a besoin ?",
    "6 heures", "24 heures", "48 heures",
    "On nettoie la plaie à l'eau claire et au savon, on appuie 5 à 10 minutes avec un linge propre si elle saigne, puis on met un pansement. On prévient les parents si elle est profonde, au visage, sur une main ou une articulation.");
  Q('pro', 'e', "Un enfant se cogne la tête et a une bosse. Comment applique-t-on du froid ?",
    "Jamais directement sur la peau : gant d'eau froide ou poche de glace dans un gant", "Directement avec un glaçon, qu'on passe sur la bosse pendant plusieurs minutes pour la faire dégonfler", "On n'applique rien, jamais de froid : le froid cache les signes de gravité du choc",
    "Sans signe de gravité (perte de connaissance, vomissements, comportement inhabituel, convulsions), on surveille l'enfant et on poursuit la surveillance pendant 48 heures en prévenant les parents.");
  Q('pro', 'x', "Un enfant est piqué par une abeille, une guêpe ou un frelon. Comment retire-t-on le dard ?",
    "On le racle avec un objet rigide, par exemple le côté non tranchant d'un couteau", "On le pince avec les doigts ou une pince à épiler, en tirant doucement au plus près de la peau", "On ne le retire jamais : on laisse le dard en place et on recouvre la zone d'un pansement propre",
    "On lave à l'eau et au savon, on désinfecte et on surveille attentivement : au moindre gonflement excessif ou difficulté respiratoire, on appelle le 15.");
  Q('pro', 'e', "Lors d'une réaction allergique grave avec un stylo d'adrénaline, une 2e injection est possible…",
    "5 à 15 minutes après la 1re, en l'absence d'amélioration ou en cas d'aggravation", "Jamais : une seule injection est autorisée, on attend ensuite les secours sans en refaire une autre", "Immédiatement après la 1re, sans attendre, puisque l'effet de la première dose est toujours trop lent",
    "Si l'enfant a un PAI, on le suit et on récupère le stylo (Anapen, Jext ou Epipen). On met l'enfant au calme demi-assis, on appelle le 15, on ne lui donne rien et on le garde en surveillance visuelle.");
  Q('pro', 'e', "Quand on appelle le 15, quelle information donne-t-on en premier ?",
    "Son nom, puis la micro-crèche et son adresse exacte, avant de décrire l'enfant", "L'état de l'enfant d'abord, puis l'adresse et le nom de la direction à la fin de l'appel", "Le nom de la direction, puis celui de l'enfant, avant de donner l'adresse de la crèche",
    "Ensuite le numéro de téléphone, l'enfant (date de naissance, antécédents et allergies) et ce qu'il présente (convulsion, perte de connaissance, gêne respiratoire, éruption, plaie…). On précise ce qu'il y a à la crèche si on le demande.");
  Q('pro', 'e', "Pour la surveillance du dortoir, quelle lumière laisse-t-on ?",
    "Une pénombre qui permet de voir la respiration de chaque enfant", "Le noir complet, pour favoriser un endormissement rapide et profond de tous les enfants du dortoir", "Une lumière vive, pour pouvoir surveiller facilement chaque enfant depuis la porte de la chambre",
    "Les lits sont disposés pour voir tous les enfants par les oculi des portes. Un enfant malade et inquiétant dort dans la salle de jeux pour être mieux surveillé.");
  Q('pro', 'e', "Où range-t-on la pharmacie de la crèche ?",
    "Dans la salle de bain, en hauteur, inaccessible aux enfants et fermée à clé", "Dans le bureau, dans un tiroir ouvert pour que l'équipe y accède sans perdre de temps", "Dans la cuisine, près du réfrigérateur, avec les médicaments qui doivent rester au frais",
    "Tous les médicaments des enfants sont identifiés à leur nom. La pharmacie ne contient aucun médicament d'adulte et on vérifie régulièrement les dates de péremption.");
  Q('pro', 'e', "Après l'administration d'un médicament, que fait-on ?",
    "On l'inscrit tout de suite dans le registre dédié (enfant, date et heure, professionnel, médicament, posologie)", "On le note en fin de journée, d'après ce que chacun se rappelle de ce qui a été donné à chaque enfant", "On prévient seulement les parents à leur arrivée, sans rien écrire : ce sont eux qui sont responsables du traitement",
    "Toute réaction anormale est signalée par écrit. Les PAI sont renouvelables chaque année : l'original est dans le dossier de l'enfant, une copie est affichée et placée dans la trousse d'urgence.");
  Q('pro', 'e', "Quel matériel de lavage de nez n'utilise-t-on pas en crèche ?",
    "Le mouche-bébé", "La pipette de sérum physiologique", "La seringue individuelle",
    "La seringue, avec embout individuel fourni par la famille, ne s'utilise que si l'enfant a un tonus suffisant (en général à partir de 6 mois). Ce soin reste limité au maximum à la crèche.");
  Q('pro', 'e', "En période de canicule, comment couche-t-on les enfants pour la sieste ?",
    "En couche ou en culotte, éventuellement avec un t-shirt, sans turbulette ni couverture", "Avec une gigoteuse, comme d'habitude, pour que l'enfant ne se découvre pas pendant la sieste", "Avec une couverture légère et un pyjama, pour qu'il ne prenne pas froid avec le ventilateur",
    "Le dortoir doit se rapprocher de 20 °C, on ferme les stores, on surveille étroitement le sommeil, on propose à boire toutes les heures, on met en place le bar à eau et on favorise les jeux d'eau.");
  Q('pro', 'e', "Quelles chaussures le personnel porte-t-il auprès des enfants ?",
    "Des chaussures « crèche » fermées, antidérapantes et sans talon", "Des chaussettes, pour être plus silencieux", "Des sandales ouvertes en été",
    "En cuisine, la charlotte et le tablier sont obligatoires. Les gants sont changés entre deux enfants ou deux activités, jetés dans une poubelle fermée, puis on se lave les mains.");
  Q('pro', 'e', "Les jouets en bois sont nettoyés…",
    "Après chaque proposition de jeu, avec un détergent désinfectant (15 minutes de contact), puis rincés et séchés", "Une fois par mois, avec une éponge humide passée rapidement sur chaque jouet, sans produit, puis séchés à l'air libre", "Seulement en cas d'épidémie ou quand un jouet est visiblement sale après être tombé par terre dans la journée",
    "Le nettoyage est inscrit sur la feuille de traçabilité. Les jouets en plastique sont lavés au minimum une fois par semaine, les peluches après chaque proposition à 40 °C.");
  Q('pro', 'e', "Des poux sont découverts dans les peluches. Que fait-on ?",
    "On les enferme dans un sac poubelle au moins une semaine, puis on les lave à 60 °C", "On les lave à 40 °C comme d'habitude, avec la lessive habituelle, puis on les sèche au grand air", "On les jette à la poubelle sans prévenir personne, pour ne pas inquiéter les familles de la crèche",
    "En cas d'infection du cuir chevelu, on lave aussi soigneusement les taies d'oreiller et les objets utilisés pour coiffer l'enfant.");
  Q('pro', 'e', "Peut-on laver ensemble le linge de la cuisine et celui des changes ?",
    "Non : on utilise deux machines distinctes, avec une lessive désinfectante", "Oui, à 60 °C : une seule machine suffit si la température est assez haute pour tout désinfecter", "Oui, si on rince bien : le rinçage supplémentaire élimine ensuite tous les risques de contamination",
    "Le linge sale est manipulé avec des gants à usage unique et déposé dans une poubelle à linge fermée.");
  Q('pro', 'e', "À quel moment sort-on les poubelles de la crèche ?",
    "En fin de journée, et aussi quand elles sont pleines ou sentent mauvais, en cours de journée si nécessaire", "Une fois par semaine, le jour du ramassage de la commune, pour limiter les allées et venues dans la crèche pendant la journée", "Seulement quand une famille s'en plaint, ou quand le contrôleur de la PMI annonce sa visite à la crèche",
    "On met des gants jetables, on ferme le sac, on le vide dans le container, on lave le bac s'il est souillé, on met un sac propre, puis on jette les gants et on se lave les mains.");
  Q('pro', 'e', "Comment dilue-t-on le vinaigre blanc pour détartrer le chauffe-biberon ?",
    "50 % d'eau et 50 % de vinaigre blanc", "Du vinaigre pur", "Un quart de vinaigre et trois quarts d'eau",
    "On nettoie l'extérieur chaque jour, on détartre une fois par semaine, on laisse agir 15 à 20 minutes puis on rince avec un cycle d'eau claire.");
  Q('pro', 'e', "Quand prépare-t-on un biberon de lait ?",
    "À la demande : aucun biberon n'est préparé à l'avance", "Le matin, pour toute la journée", "Dès qu'on a un moment de libre",
    "On utilise l'eau froide du robinet, après un temps d'écoulement de quelques secondes. Le biberon est identifié au nom de l'enfant avec la date et l'heure de préparation.");
  Q('pro', 'e', "Du lait maternel a été décongelé. Que fait-on ?",
    "On le consomme dans les 24 heures et on ne le recongèle jamais", "On le recongèle s'il en reste, sans attendre, pour ne pas gaspiller le lait de la maman", "On le garde 4 jours au réfrigérateur et on le réchauffe au micro-ondes à la demande",
    "Le lait est apporté chaque jour dans une poche isotherme, avec 4 heures maximum entre le réfrigérateur de la famille et celui de la crèche. Il est stocké à 4 °C, pas dans la porte.");
  Q('pro', 'e', "Quelle boisson est autorisée dans un panier repas apporté par la famille (PAI) ?",
    "L'eau, qui reste la seule boisson autorisée", "Les jus de fruits sans sucre ajouté", "Les sodas allégés",
    "Les produits sucrés (viennoiseries, pâtisseries, crèmes dessert) et gras (sauces, charcuterie, chips) ne sont pas autorisés. Le panier voyage à 0-6 °C maximum, avec des packs réfrigérés, dans une boîte hermétique identifiée.");
  Q('pro', 'e', "À partir de combien d'enfants prélève-t-on un plat témoin ?",
    "À partir de 2 enfants", "Dès le premier enfant", "À partir de 10 enfants",
    "Pour les produits ayant subi une manipulation : un plat témoin pour l'entrée, le plat protidique, les purées bébé, les accompagnements, les laitages et les desserts. On évite de les congeler.");
  Q('pro', 'e', "Quelle température faut-il vérifier à la livraison des repas ?",
    "Idéalement entre 0 et 3 °C, acceptable jusqu'à 6 °C ; au-delà de 6 °C, on refuse et on utilise les plats secours", "Celle du four, pour vérifier que les plats pourront être réchauffés correctement avant le service du repas des enfants", "Celle de la voiture du livreur, pour vérifier que la chaîne du froid a été respectée pendant le trajet jusqu'à la crèche",
    "On installe les barquettes au réfrigérateur dans les 30 minutes après la livraison, en les déconditionnant. Le réfrigérateur est contrôlé deux fois par jour.");
  Q('pro', 'e', "À quelle température sert-on les plats aux enfants ?",
    "Entre 37 et 45 °C au maximum", "À 63 °C, à la sortie du four", "Aussi chaud que possible pour tuer les microbes",
    "Les plats sont chauffés puis contrôlés avant le service : ils doivent avoir atteint 63 °C pour pouvoir être servis, puis être servis tièdes.");
  Q('pro', 'e', "Pour préparer un gâteau à la crèche, comment casse-t-on les œufs ?",
    "Un à un, dans un récipient à part, avant de les incorporer à la préparation", "Tous directement dans le saladier, pour gagner du temps pendant la proposition de jeu", "À l'avance, la veille, puis on les conserve cassés dans un récipient au réfrigérateur",
    "Tablier et charlotte, lavage des mains, traçabilité des matières premières, œufs propres et intacts. Le gâteau est consommé dans la journée, et peut être partagé le soir avec les parents.");
  Q('pro', 'e', "Combien d'exercices de mise en sûreté sont obligatoires chaque année ?",
    "Deux, dont les dates sont notées dans le registre de sécurité", "Un seul, organisé en début d'année, dont la date est notée dans le registre de sécurité", "Aucun, c'est facultatif et laissé à l'appréciation de la responsable de la crèche",
    "En cas d'intrusion en l'absence de la référente technique, la dernière personne arrivée prend en charge la mise en sûreté.");
  Q('pro', 'e', "Un stagiaire accompagne une sortie. Comment est-il pris en compte ?",
    "Il est un soutien, mais n'est pas compté dans les professionnels de la sortie", "Il compte comme un professionnel diplômé dans le taux d'encadrement, s'il accompagne la sortie", "Il n'a pas le droit de venir : seuls les professionnels titulaires peuvent sortir avec les enfants",
    "Un sac de sortie est obligatoire (téléphone avec les numéros des secours, de la direction et de la référente santé ; trousse de secours ; couches ; lingettes ; eau). Le numéro de la crèche est affiché sur la poussette.");
  Q('pro', 'e', "Un contrôleur de la PMI se présente. Que demande-t-on d'abord ?",
    "Son nom, son prénom, sa fonction et sa carte professionnelle, puis on lui fait signer la feuille de présence", "Rien : un contrôleur officiel entre librement, et on le laisse circuler seul auprès des enfants pour ne pas gêner", "De revenir un autre jour, car les contrôles ne se font pas pendant la présence des enfants dans la structure",
    "Les professionnels restent auprès des enfants ; la visite est gérée par le référent technique, ou, en son absence, la direction est prévenue immédiatement par téléphone et SMS.");
  Q('pro', 'e', "Une ecchymose chez un nourrisson qui ne se déplace pas est…",
    "Un signe qui doit alerter et être signalé", "Normale à cet âge", "Sans importance si les parents l'expliquent",
    "Le responsable de la structure rédige l'information préoccupante à transmettre à la cellule de recueil (CRIP), avec des faits précis. En cas de danger avéré nécessitant une protection immédiate, on appelle le Procureur de la République.");
  Q('pro', 'e', "Les repas ne sont pas livrés ou sont partiellement livrés. Que fait-on ?",
    "On appelle le prestataire, on utilise les repas secours et on complète si besoin en achetant ce qui manque", "On donne un goûter à la place, en attendant que les parents viennent chercher leur enfant plus tôt que prévu", "On demande à chaque parent d'apporter un repas pour son enfant, qu'on réchauffera sur place le midi",
    "Les repas secours existent pour les livraisons refusées (température au-dessus de 6 °C) ou manquantes.");

  /* ───────── Nouvelles cartes pédagogie et développement ─────────
   * Sources : projet éducatif et pédagogique Koalakids (01/10/2025) pour la posture de l'adulte, le jeu, l'autonomie ;
   * tableau de synthèse « Le développement de l'enfant au quotidien, de 0 à 6 ans » (F. Ferland, 2e éd.) pour les âges.
   * Les âges sont des repères : chaque enfant a son rythme. À faire relire par la direction.
   * Les offrandes, les objets pris des mains et les règles sociales sont laissés au module 2 (quiz). */

  /* Pédagogie : le jeu, l'étayage, l'autonomie */
  Q('ped', 'x', "Inès, 18 mois, remplit puis vide le même seau vingt fois de suite. Que fait l'adulte ?",
    "Il la laisse faire : en répétant, elle consolide ce qu'elle apprend", "Il lui propose vite une autre activité, car elle va s'ennuyer et il faut la stimuler", "Il lui montre une façon plus utile de se servir du seau, pour qu'elle progresse",
    "Répéter les mêmes gestes (remplir, vider) est une façon d'apprendre : l'enfant a besoin de régularité pour consolider, et de nouveauté de temps en temps pour aller plus loin.");
  Q('ped', 'x', "Un enfant de 2 ans coiffe sa poupée avec un râteau de sable. Que pense l'adulte ?",
    "Il explore ce que l'objet lui permet de faire : ce n'est pas une erreur", "Il se trompe d'objet : il faut lui montrer à quoi sert vraiment un râteau", "Il fait une bêtise pour faire rire les autres enfants",
    "Les jeunes enfants abordent les objets par leurs propriétés plus que par leur fonction (théorie de l'affordance). Le râteau devient un peigne : l'enfant cherche à comprendre, il n'est ni bête ni en train de provoquer.");
  Q('ped', 'x', "Noé invente son propre jeu avec des boîtes. Comment l'adulte l'accompagne-t-il ?",
    "Il reste près de lui, s'intéresse à ce qu'il fait et le rejoint s'il l'invite", "Il lui montre comment bien jouer avec les boîtes pour qu'il progresse", "Il s'éloigne pour ne pas le déranger : il joue mieux sans personne",
    "L'enfant reste l'auteur de son jeu. L'adulte est une présence qui l'éclaire, comme un phare, par son intérêt, ses mots et son enthousiasme, sans le guider.");
  Q('ped', 'x', "À quelle proposition de jeu faut-il plutôt renoncer avec des enfants de 2 ans ?",
    "Un jeu où l'adulte dicte ce qu'il faut faire, ou qui doit aboutir à un joli résultat", "Un jeu de transvasement avec de l'eau, des cuillères et des récipients variés", "Un jeu avec des objets du quotidien que les enfants détournent à leur guise",
    "Mieux vaut éviter les propositions qui guident le jeu (« donne à manger à ta poupée »), attendent une production (un joli dessin pour maman) ou une restitution : à l'intérieur du cadre, l'enfant doit pouvoir créer son jeu.");
  Q('ped', 'e', "La crèche doit-elle préparer les enfants à l'école avec des fiches ou des exercices ?",
    "Non : à cet âge on apprend en jouant, sans « travail » demandé ni résultat attendu", "Oui, dès 2 ans, pour que les enfants aient de l'avance en petite section", "Oui, mais seulement le matin, quand les enfants sont plus attentifs",
    "Le rôle des professionnels n'est pas de préparer à l'école : aucun « travail » ni résultat de réussite ou d'échec ne peut être attendu d'un jeune enfant. Un environnement riche et sécurisant le prépare pourtant bien à ses futurs apprentissages.");
  Q('ped', 'p', "Mon enfant de 2 ans sort tout des étagères dès que j'ai le dos tourné. Que puis-je faire ?",
    "Aménager un coin à sa hauteur, sans danger, où il peut sortir et ranger", "Tout mettre hors de portée et lui dire « non » à chaque tentative, jusqu'à ce qu'il comprenne", "L'asseoir devant un écran pour qu'il cesse de toucher à ce qui n'est pas pour lui",
    "Un environnement sans danger et sans trop d'interdits laisse l'enfant explorer sans que l'adulte intervienne sans cesse. Un coin à sa hauteur vaut mieux que mille « non » : à cet âge, explorer est sa façon d'apprendre.");
  Q('ped', 'p', "Mon enfant de 2 ans sait enlever ses chaussons mais réclame que je le fasse. Que faire ?",
    "Accepter qu'il soit encore petit et rendre le geste amusant pour lui donner envie", "Refuser tant qu'il ne le fait pas seul, pour qu'il devienne autonome plus vite", "Le comparer à un autre enfant du même âge pour le motiver",
    "Si l'enfant ne veut pas faire seul ce dont il est capable, il a peut-être encore besoin de nous : on peut faire à sa place, tout en créant des situations ludiques qui lui donnent envie (la négociation). Ni comparaison, ni brusquerie.");
  Q('ped', 'x', "On propose à un enfant de 18 mois : « Tu veux faire un gâteau ou aller jouer dehors ? ». Que peut-il se passer ?",
    "Il choisit « gâteau » parce qu'il a retenu ce mot et croit qu'il va en manger", "Il compare les deux activités, imagine ce qu'on va faire et choisit celle qu'il préfère", "Il ne répond pas : un enfant ne sait pas choisir avant 3 ans",
    "Un jeune enfant peut répondre à des choix très tôt, mais il choisit selon ce qu'il a compris, parfois un seul mot de la phrase. Mieux vaut des choix simples, entre deux éléments, dans un cadre stable, et tenir compte de ce qu'il a compris.");
  Q('ped', 'p', "Comment laisser choisir un enfant de 2 ans au moment de s'habiller ?",
    "En lui proposant deux possibilités : « le pull rouge ou le bleu ? »", "En ouvrant l'armoire : « Qu'est-ce que tu veux mettre aujourd'hui ? »", "En le laissant choisir seul, sans cadre : on ne dit rien, quoi qu'il mette",
    "Le cadre est donné par l'adulte, et à l'intérieur un choix est possible. Tant que l'enfant est petit, on évite de multiplier les possibilités : il ne sait pas où cela s'arrête et risque de se perdre.");
  Q('ped', 'x', "Quelle place donner aux objets du quotidien et de récupération (boîtes, tissus, casseroles) ?",
    "Une grande place : plus neutres, ils offrent plus de possibilités que beaucoup de jouets", "Aucune : ce ne sont pas des jouets, et ils risquent d'être mal utilisés par les enfants", "Seulement pour imiter la cuisine ou le bricolage, comme le font les adultes",
    "Ce ne sont pas des jouets, mais des jeux par excellence : ils sont neutres et offrent souvent plus de possibilités de manipulation. On vérifie qu'ils sont sans danger, et on peut associer les parents à la collecte.");
  Q('ped', 'e', "Quel espace propose-t-on aux enfants qui ne se déplacent pas encore ?",
    "Un tapis ferme et confortable au sol, sans enclos, avec vue sur les autres enfants", "Un transat ou un cosy où ils restent bien calés, pour les sécuriser et les surveiller", "Un parc fermé à l'écart des plus grands, pour les protéger de tout risque",
    "Un espace délimité sensoriellement (tapis ferme et confortable), où les enfants sont installés au sol, sur le dos ou sur le ventre, tant qu'ils ne s'assoient pas seuls. Il n'est pas fermé : ils voient les autres venir et partir, et les plus aguerris peuvent en sortir et y revenir.");
  Q('ped', 'e', "Que signifie « suivre l'enfant dans son jeu » ?",
    "Comprendre ce qu'il initie, soutenir son jeu et le poursuivre s'il nous y invite", "Le suivre partout dans la crèche pour qu'il ne se mette jamais en danger", "Lui montrer, étape par étape, comment utiliser les objets pour aller plus loin",
    "Le jeune enfant a besoin de l'adulte pour jouer, pas pour qu'on lui montre comment : il reste l'auteur de son jeu. L'adulte participe à ce qu'il initie, en répondant à son invitation, et son attitude doit l'étayer, pas le guider.");
  Q('ped', 'e', "Observer l'enfant jouer ne suffit pas : que fait l'adulte pour étayer ses apprentissages ?",
    "Il interagit avec lui : il nomme ses actions et lui permet d'aller plus loin dans ses recherches", "Rien de plus : intervenir, même pour parler, risquerait de gêner l'enfant dans ses découvertes", "Il corrige ses gestes pour qu'il réussisse vite et sans erreur ce qu'il a entrepris",
    "Organiser l'environnement et observer ne suffisent pas : l'enfant initie le jeu, mais l'adulte s'en saisit pour lui donner la possibilité d'apprendre (l'étayage), toujours dans l'accompagnement et non dans le guidage.");
  Q('ped', 'e', "Dans le modèle de l'accompagnement du projet éducatif, qui guide qui ?",
    "L'enfant guide le professionnel : « montre-moi comment tu apprends »", "Le professionnel guide l'enfant vers ce qu'il doit apprendre à son âge", "Le professionnel décide et l'enfant l'imite pour apprendre les codes du monde",
    "Dans ce modèle, les paradigmes sont inversés : c'est l'enfant qui guide le professionnel (« Montre-moi le chemin dans lequel tu es », « Montre-moi comment tu apprends »). Les deux autres réponses relèvent du modèle du guidage.");
  Q('ped', 'e', "Dans quel cas le modèle du guidage (l'adulte décide) reste-t-il nécessaire ?",
    "Dans les situations d'urgence, pour éviter de mettre l'enfant en danger", "Pour faire apprendre des gestes de politesse aux enfants, en les exigeant dès 2 ans", "Pour toutes les propositions de jeu faites en début de matinée, quand les enfants sont frais",
    "En dehors des situations d'urgence, pour lesquelles le guidage est nécessaire afin d'éviter la mise en danger de l'enfant, le modèle de l'accompagnement est le plus adapté au développement de son plein potentiel.");

  /* Développement : repères par âge (ordre : motricité, main, langage, cognition, vie quotidienne) */
  Q('dev', 'x', "Vers quel âge un bébé passe-t-il un objet d'une main à l'autre ?",
    "Entre 6 et 12 mois", "Dès la naissance, grâce au réflexe d'agrippement", "Vers 2 ans, quand sa main est mieux coordonnée",
    "Entre 6 et 12 mois : il passe un objet d'une main à l'autre, tient deux objets à la fois, les frappe ensemble, fait « bravo », pointe du doigt et saisit de petits objets entre le pouce et l'index.");
  Q('dev', 'x', "Vers quel âge un enfant commence-t-il à courir ?",
    "Vers 18 mois à 2 ans, d'abord de façon maladroite", "Dès ses premiers pas, vers 12 mois, il court déjà très bien", "Seulement vers 4 ans, quand il alterne bien ses pieds",
    "Il commence à courir entre 1 et 2 ans, puis court, grimpe, glisse et saute sur place à pieds joints entre 2 et 3 ans. Vers 3-4 ans il court avec plus de grâce. Les âges varient d'un enfant à l'autre.");
  Q('dev', 'x', "Un enfant de 2 ans monte l'escalier en tenant la rampe, en posant les deux pieds sur chaque marche. Est-ce normal ?",
    "Oui : il n'alterne les pieds que vers 3-4 ans", "Non, à cet âge il devrait déjà alterner les pieds, comme un adulte", "Non, il devrait déjà monter sans rampe et sans aucune aide",
    "Entre 1 et 3 ans, il monte d'abord à quatre pattes, puis debout en se tenant à la rampe et sans alterner les pieds. Il alterne vers 3-4 ans. On le laisse s'exercer en sécurité : chaque enfant a son rythme.");
  Q('dev', 'x', "Vers quel âge un enfant empile-t-il deux ou trois blocs pour faire une tour ?",
    "Vers 15 mois, puis six ou sept blocs vers 2 ans", "Dès 6 mois, il en empile déjà cinq ou six sans les faire tomber", "Seulement vers 4 ans, quand sa main est devenue assez précise",
    "Tour de 2 ou 3 blocs vers 15 mois, de 3 ou 4 blocs vers 18 mois, de 6 ou 7 blocs entre 2 et 3 ans, puis de 9 ou 10 blocs vers 3 ans.");
  Q('dev', 'x', "Vers quel âge un enfant commence-t-il à faire des traits avec une craie de cire ?",
    "Entre 1 et 2 ans, il commence à gribouiller", "Pas avant 3 ans, quand il sait tenir un crayon entre le pouce et l'index", "Dès 6 mois, avec des feutres fins qu'il serre dans sa main",
    "Vers 1-2 ans, l'enfant gribouille et fait des traits à la craie de cire. Vers 2-3 ans, il reproduit par imitation un trait vertical, horizontal ou un cercle. Vers 3-4 ans il commence à dessiner, mais lui seul peut dire ce que son dessin représente.");
  Q('dev', 'p', "Mon bébé de 10 mois ne dit pas encore « papa » ni « maman ». Que faire ?",
    "Pas d'inquiétude s'il babille et réagit à son prénom ; sinon j'en parle au médecin", "Lui faire répéter chaque mot en insistant, jusqu'à ce qu'il le dise correctement", "Consulter en urgence : un bébé doit déjà dire ses premiers mots à 10 mois",
    "Entre 6 et 12 mois, il babille (« bababa », « mamama »), réagit à son prénom et au mot « non », comprend l'intonation et se fait comprendre par des gestes. Les premiers mots arrivent autour de 12 mois. En cas de doute, on en parle au médecin.");
  Q('dev', 'x', "Un bébé de 9 mois lâche sa cuillère par terre, encore et encore. Pourquoi ?",
    "Il teste la cause et l'effet : lâcher, regarder tomber, chercher l'objet", "Pour que l'adulte la ramasse : il cherche à le faire obéir pour s'amuser", "Parce qu'il n'a plus faim et refuse de manger",
    "Entre 6 et 12 mois, le bébé comprend la relation de cause à effet, relâche volontairement les objets et cherche ceux qu'il a fait tomber. C'est une vraie expérience, pas un caprice : on lui ramasse l'objet sans s'impatienter.");
  Q('dev', 'x', "Vers 1-2 ans, un enfant rejoue le lendemain une scène vue chez sa grand-mère. Comment s'appelle cette capacité ?",
    "L'imitation différée : il garde en mémoire ce qu'il a vu", "La permanence de l'objet : il comprend qu'un objet existe même caché", "L'angoisse de l'étranger : il compare ce qu'il connaît à ce qui est nouveau",
    "Vers 1-2 ans, l'enfant imite une situation vue quelques jours plus tôt : c'est l'imitation différée. Il commence aussi à jouer à « faire semblant », à utiliser des symboles (mots, images, objets) et à se reconnaître dans le miroir.");
  Q('dev', 'x', "Sacha, 2 ans, dit que sa peluche a faim et la console. Que se passe-t-il ?",
    "L'enfant prête des intentions et des sentiments aux objets : c'est l'âge du faire semblant", "L'enfant confond la réalité et le rêve : il faut lui rappeler que ce n'est qu'un jouet", "L'enfant cherche à attirer l'attention de l'adulte avec une histoire inventée",
    "Vers 2-3 ans, l'enfant joue à « faire semblant », prête des intentions et des sentiments aux objets et peut être sensible à la peine d'un autre enfant. Ces jeux symboliques font partie de son développement cognitif.");
  Q('dev', 'x', "Vers quel âge un enfant fait-il des phrases de quatre mots ou plus, comprises par des inconnus ?",
    "Vers 3-4 ans", "Dès 12 mois, avec les mots qu'il entend à la maison", "Vers 5-6 ans, juste avant l'entrée à l'école",
    "Vers 3-4 ans : phrases complètes de quatre mots et plus, compréhensibles par des personnes non familières, vocabulaire de plus de 1 000 mots, comptines et chansons. L'enfant monologue aussi quand il joue.");
  Q('dev', 'x', "Maya, 3 ans, se parle à elle-même en jouant. Que penser ?",
    "C'est normal : à cet âge, beaucoup d'enfants monologuent en jouant", "C'est un signe d'isolement qu'il vaut mieux signaler rapidement au médecin", "C'est qu'elle s'ennuie : on lui propose tout de suite une autre activité",
    "À 3-4 ans, l'enfant monologue quand il joue : cela accompagne son jeu et son langage. On l'écoute sans l'interrompre ni le corriger, et on le laisse inventer.");
  Q('dev', 'p', "Mon enfant de 3 ans parle avec un ami imaginaire. Dois-je m'inquiéter ?",
    "Pas en soi : c'est courant à cet âge et cela nourrit son imagination", "Oui, c'est un signe d'isolement : j'en parle en urgence au pédiatre", "Oui, c'est un mensonge : je lui interdis d'en parler pour qu'il revienne au réel",
    "Vers 3-4 ans, l'enfant peut se créer un ami imaginaire, imaginer des associations insolites (une bicyclette aux roues carrées) et sa créativité se développe. Si l'enfant semble souffrir ou s'isole durablement, on en parle au médecin.");
  Q('dev', 'x', "Vers quel âge un enfant se nourrit-il à la cuillère sans faire de dégâts ?",
    "Vers 2-3 ans : avant, la cuillère va souvent à côté", "Dès 8 mois : il n'a plus besoin d'aide pour la diriger vers sa bouche", "Pas avant 4 ans, quand il peut utiliser une fourchette et un couteau",
    "Vers 1-2 ans, il mange avec une cuillère mais dirige difficilement la nourriture vers sa bouche. Vers 2-3 ans, il se nourrit sans faire de dégâts et commence la fourchette ; vers 3-4 ans, il pique ses aliments.");
  Q('dev', 'x', "Que sait déjà faire la plupart des enfants de 2 à 3 ans en matière d'hygiène ?",
    "Avertir qu'il est mouillé, se laver les mains et ouvrir le robinet", "Se moucher efficacement et se brosser les dents sans aucune aide", "Prendre son bain seul et s'essuyer seul après chaque passage aux toilettes",
    "Vers 2-3 ans, l'enfant peut avertir quand il est mouillé, reste sec une grande partie de la journée, apprend à se laver les mains, ouvre le robinet et actionne la chasse d'eau. Se moucher ou s'essuyer seul vient plus tard (4 à 6 ans).");
  Q('dev', 'x', "Vers quel âge un enfant commence-t-il à s'habiller seul avec des vêtements amples ?",
    "Vers 2-3 ans : il enlève déjà ses souliers, ses bas et son pyjama", "Vers 12 mois : il enfile seul son pantalon et son manteau avec la fermeture", "Pas avant 5 ans, quand il sait faire ses lacets et ses boutons",
    "Vers 1-2 ans il aide à l'habillage en tendant bras et jambes ; vers 2-3 ans il enlève souliers, bas et pyjama, déboutonne de gros boutons et commence à s'habiller seul ; vers 4-5 ans il s'habille seul sauf pour les attaches. Des vêtements faciles à enfiler l'y aident.");

  /* ───────── Seconde série : affectif et jeu extérieur ─────────
   * Sources : projet éducatif et pédagogique Koalakids (01/10/2025) ; tableau de développement de F. Ferland.
   * L'attachement, les pleurs, la colère, les émotions (boussole) et les limites restent au module 2 (quiz). */

  /* Affectif et relation (hors thèmes du module 2) */
  Q('dev', 'x', "Vers quel âge un bébé fait-il ses premiers vrais sourires adressés à une personne ?",
    "Vers 6 semaines : c'est le premier sourire social", "Dès la naissance : le sourire des premiers jours s'adresse déjà à ses parents", "Vers 6 mois seulement, quand il reconnaît ses proches",
    "Le « sourire aux anges » des premiers jours est un réflexe, que les parents interprètent comme un échange. Le premier sourire social apparaît vers 6 semaines : le bébé suit alors des yeux, bouge les jambes et les bras, gazouille.");
  Q('dev', 'x', "Un bébé de 8 mois regarde le visage de l'adulte quand une personne inconnue arrive. Pourquoi ?",
    "Il décode déjà les émotions des autres par l'expression de leur visage", "Il cherche surtout à être pris dans les bras pour se rassurer", "Il ne comprend pas encore les visages : il suit seulement les mouvements",
    "Entre 6 et 12 mois, le bébé décode les émotions des autres par leur visage, et ce sont les yeux qui l'attirent le plus. Il reconnaît ceux qui lui sont familiers et distingue les inconnus.");
  Q('ped', 'e', "Que peut faire un professionnel pour qu'un jeune enfant comprenne mieux ses intentions ?",
    "Se mettre à sa hauteur et lui montrer son visage, ses yeux compris, en accord avec ses mots", "Parler plus fort et répéter la même phrase plusieurs fois de suite, en détachant bien chaque mot", "Lui expliquer longuement ses raisons pour qu'il les comprenne",
    "Les enfants lisent plus facilement les expressions des visages qu'ils ne saisissent les mots. Ils ont besoin de bien voir les visages des professionnels, et particulièrement leurs yeux, pour comprendre leurs intentions.");
  Q('ped', 'x', "Un bébé de 6 mois vocalise vers l'adulte, puis s'arrête et le regarde. Que fait l'adulte ?",
    "Il répond à son tour, avec le regard, la voix et un geste", "Il continue ce qu'il faisait : à cet âge, un bébé ne peut pas encore converser", "Il répète ses sons plus fort pour l'exciter et prolonger le jeu",
    "La synchronisation des échanges (regards, vocalises, imitations) est un modèle de base par lequel l'enfant apprend à être avec l'autre et à prendre son tour de parole. L'adulte répond sans précipitation, en respectant l'investissement du bébé.");
  Q('ped', 'x', "Un enfant de 2 ans montre fièrement sa tour de cubes à l'adulte. Quelle réaction soutient le plus sa confiance en lui ?",
    "Montrer qu'on s'y intéresse : « Tu as mis le cube rouge sur le bleu »", "« Bravo, c'est magnifique ! » pour l'encourager à recommencer", "« C'est bien, mais tu pourrais la faire plus haute » pour le faire progresser",
    "S'intéresser au jeu de l'enfant lui fait comprendre que ses actions sont importantes et lui permet d'aller plus loin. Cette prise en considération n'est pas à confondre avec des « bravo » qui le propulsent plutôt dans le système échec / réussite.");
  Q('dev', 'x', "Un enfant de 2 ans a peur du noir. Est-ce courant ?",
    "Oui : certaines peurs, comme celle du noir, apparaissent souvent vers 2-3 ans", "Non, c'est le signe d'un trouble anxieux qu'il faut signaler rapidement", "Oui, mais il faut le laisser seul dans le noir pour qu'il s'y habitue",
    "Vers 2-3 ans, l'enfant éprouve certaines peurs (le noir, des personnages) et fait parfois des cauchemars. La présence et la voix de l'adulte le rassurent mieux qu'une mise à l'épreuve. Si ses peurs durent ou le gênent beaucoup, on en parle au médecin.");
  Q('dev', 'p', "Mon enfant de 2 ans fait parfois des cauchemars. Que puis-je faire ?",
    "Le rassurer par ma présence et ma voix, puis rester près de lui un moment", "Lui expliquer longuement que les monstres n'existent pas, jusqu'à ce qu'il le comprenne", "Le laisser dans le noir sans réagir, pour qu'il apprenne à se rendormir",
    "Les cauchemars arrivent parfois vers 2-3 ans. L'enfant a surtout besoin d'être rassuré : un jeune enfant ne comprend pas encore le monde comme un adulte, et de longues explications ne l'apaisent pas.");

  /* Jeu extérieur */
  Q('ped', 'e', "Une crèche n'a pas de jardin. Comment propose-t-on le jeu en extérieur ?",
    "Par des sorties organisées chaque jour : à pied, en poussette, au parc, à la médiathèque", "Par une sortie par semaine, quand la météo est vraiment clémente et que l'équipe est au complet", "On n'en propose pas : le jeu en intérieur suffit à l'enfant",
    "Les crèches sans espace extérieur organisent des sorties chaque jour (poussettes, à pied, transports, parc, médiathèque, espace culturel). La sortie permet de s'aérer, d'exercer sa motricité dans un autre environnement et de jouer avec des matières de la nature comme le sable ou la terre.");
  Q('ped', 'x', "Qu'est-ce que les enfants découvrent dehors qu'ils trouvent peu en intérieur ?",
    "Le climat, la terre, le sable, les plantes et les animaux", "Rien de plus : tout peut être reproduit à l'intérieur avec des jouets adaptés", "Surtout du matériel de sport pour dépenser leur énergie",
    "Le contact réel avec la nature est essentiel au développement de l'enfant (principe C de la charte nationale). Dehors, il découvre les variations sensorielles du climat, explore les matériaux, les plantes et les animaux, et s'éveille à la beauté de la nature en l'appréciant et en la respectant.");
  Q('ped', 'e', "En été, comment organise-t-on le passage entre le dedans et le jardin ?",
    "Les portes sont ouvertes et les enfants circulent à leur guise entre le dedans et le dehors", "Un adulte emmène un groupe dehors à heure fixe, puis le ramène tout entier", "Les enfants sortent un par un, à tour de rôle, avec l'adulte qui les accompagne",
    "L'été, les portes donnant sur l'extérieur sont ouvertes et les enfants circulent à leur guise. Des propositions de jeu peuvent être installées dehors selon la météo, et le repas du midi comme le goûter peuvent s'y dérouler.");
  Q('ped', 'e', "Quelle tenue prévoit-on pour les propositions de jeu planifiées en extérieur ?",
    "Une tenue adaptée à la météo : surpantalon imperméable, vêtement chaud imperméable et bottes", "Les vêtements de la journée, pour ne pas multiplier les changements et gagner du temps à chaque sortie", "Des vêtements fins et légers, pour que les enfants bougent librement par tous les temps",
    "Les propositions de jeu en extérieur et les sorties sont intégrées à la planification, avec une tenue adaptée (surpantalon imperméable, vêtement chaud et imperméable, bottes). Les enfants peuvent ainsi sortir aussi par temps froid ou pluvieux.");
  Q('par', 'e', "Comment demander aux parents d'apporter des bottes ou un chapeau ?",
    "À l'oral, lors des échanges du quotidien : la newsletter reste le rendez-vous plaisir", "Par un message dans la newsletter, qui touche tous les parents d'un coup", "Par une affiche sur la porte d'entrée à l'approche de chaque saison",
    "La newsletter reflète ce qui se passe à la crèche (photos, recettes, chansons, livres) et ne sert pas à formuler des injonctions, comme apporter des chapeaux l'été ou des bottes l'hiver. Ces demandes sont plutôt faites à l'oral.");
  Q('ped', 'p', "Mon enfant revient de la crèche couvert de terre et de sable. Que dois-je comprendre ?",
    "Qu'il a exploré des matières de la nature : c'est une vraie découverte pour lui", "Qu'il n'a pas été assez surveillé pendant la sortie", "Qu'il faut lui interdire de se salir à l'avenir, pour qu'il apprenne à rester propre comme les autres",
    "Dehors, l'enfant joue avec d'autres éléments et matières issus de la nature, comme le sable ou la terre : il y explore, il découvre. Mieux vaut prévoir des vêtements simples à salir, plutôt que de lui demander de rester propre.");
  Q('dev', 'x', "Vers quel âge un enfant frappe-t-il un ballon avec le pied ?",
    "Entre 2 et 3 ans", "Dès 9 mois, quand il tient bien assis", "Pas avant 5 ans, quand il court avec aisance",
    "Vers 2-3 ans, il frappe un ballon avec le pied, lance une balle vers l'avant sans tomber, saute sur place à pieds joints et sautille. Vers 3-4 ans, il lance et attrape un ballon avec plus d'adresse.");
  Q('dev', 'x', "Vers quel âge un enfant dirige-t-il bien son tricycle ?",
    "Vers 3-4 ans", "Dès 18 mois, quand il marche bien", "Pas avant 6 ans, en même temps que la bicyclette",
    "Vers 3-4 ans, il dirige bien son tricycle, court avec plus de grâce, monte et descend les escaliers en alternant les pieds, et tient quelques secondes en équilibre sur un pied. Vers 4-5 ans, il conduit une bicyclette munie de roues stabilisatrices.");
  Q('dev', 'x', "Un enfant de 18 mois grimpe sur tout ce qu'il trouve. Que penser ?",
    "C'est normal à cet âge : on aménage l'espace pour qu'il puisse grimper en sécurité", "C'est un défi lancé à l'adulte, qu'il faut décourager dès les premières fois", "C'est dangereux : mieux vaut l'empêcher de grimper quel que soit l'endroit",
    "Vers 1-2 ans, l'enfant grimpe, par exemple sur une chaise d'adulte, et monte l'escalier à quatre pattes. Un environnement sans danger et sans trop de restrictions lui évite des interdits constants et soutient ses explorations.");

  window.KK_JEU_CARTES = CARTES;

  /* Cartes « Chance » */
  window.KK_JEU_CHANCE = [
    { t: "Un grand sourire d'enfant te donne de l'énergie !", e: "Avance de 2 cases.", move: 2 },
    { t: "Une chanson commune détend tout le monde.", e: "Avance de 3 cases.", move: 3 },
    { t: "Le doudou est introuvable…", e: "Recule de 2 cases.", move: -2 },
    { t: "Embouteillage devant le portillon !", e: "Passe ton prochain tour.", passe: true },
    { t: "Journée parfaite, tout s'enchaîne.", e: "Rejoue !", rejoue: true },
    { t: "Un câlin réconfortant.", e: "Gagne une feuille d'eucalyptus 🌿.", feuille: 1 },
    { t: "Un oubli de dernière minute.", e: "Recule d'une case.", move: -1 },
    { t: "Un merci spontané d'un parent ou d'un collègue.", e: "Gagne une feuille 🌿 et avance d'une case.", feuille: 1, move: 1 }
  ];
})();
