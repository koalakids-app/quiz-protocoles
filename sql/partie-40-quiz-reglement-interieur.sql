-- ============================================================================
-- PARTIE 40 — Quiz « Règlement intérieur : les obligations des salariées »
-- Source : règlement intérieur des crèches, version de décembre 2026.
-- Même format que les autres quiz de validation : mode « score », corrigé immédiat,
-- seuil de réussite de 80 % (appliqué côté gestion-stock).
-- 16 questions (dont 6 à réponses multiples) qui font ressortir ce que le règlement
-- impose aux salariées : présence et ratio, absences, clés, tenue, relation avec les
-- familles, signalement de maltraitance, téléphone, repas, accident, matériel, tabac et
-- alcool, sécurité incendie, santé, procédure disciplinaire et délai de poursuite, plus un cas pratique sur le renfort à organiser
-- quand une salariée doit partir.
-- LE QUIZ EST CRÉÉ NON PUBLIÉ et n'est rattaché à aucun thème : la partie 40.4
-- (publication) est à exécuter seulement après relecture. Un lien vers un thème se fait
-- ensuite depuis l'administration ou par un update de theme.quiz_id.
-- À EXÉCUTER UNE PARTIE À LA FOIS, dans l'ordre : 40.1, 40.2, 40.3, 40.3b, 40c, puis (après
-- relecture) 40.4 et 40d. Chaque partie est relançable sans doublon.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 40.1 Création du quiz (non publié). Attendu : aucune ligne retournée.
-- ---------------------------------------------------------------------------
do $do$
begin
  if not exists (select 1 from public.quiz where titre = $kk$Quiz : règlement intérieur, les obligations des salariées$kk$) then
    insert into public.quiz(titre, description, publie, mode)
    values ($kk$Quiz : règlement intérieur, les obligations des salariées$kk$,
            $kk$À faire après la lecture du règlement intérieur des crèches (version de décembre 2026). 16 questions, corrigé immédiat. Seuil de réussite : 80 %.$kk$,
            false, 'score');
  end if;
end
$do$;
-- FIN 40.1

-- ---------------------------------------------------------------------------
-- 40.2 Questions 1 à 8. Attendu : aucune ligne retournée.
-- ---------------------------------------------------------------------------
do $do$
declare qid public.quiz.id%type;
begin
  select id into qid from public.quiz where titre = $kk$Quiz : règlement intérieur, les obligations des salariées$kk$;
  if qid is null then raise notice '40.2 : quiz introuvable, exécuter 40.1'; return; end if;

  insert into public.questions(quiz_id, ordre, enonce, options, reponses, multi)
  select qid, v.ordre, v.enonce, v.options, v.reponses, v.multi
  from (values
  (0, $kk$Il est 17 h 30. Plusieurs enfants sont déjà partis et l'horaire de fin de service d'Inès, salariée, est atteint, mais si elle quitte son poste, le ratio minimal adulte/enfants ne serait plus respecté. Que prévoit le règlement ?$kk$, $kk$["Elle part à l'heure de son planning : le respect du ratio relève de la Direction et non d'elle.", "Elle ne peut pas quitter son poste si cela fait passer sous le ratio réglementaire, sauf exercice du droit de retrait en cas de danger grave et imminent.", "Elle peut partir si elle prévient une collègue, qui restera seule avec les enfants restants.", "Elle part si elle a averti par téléphone les parents des derniers enfants du retard éventuel."]$kk$::jsonb, '[1]'::jsonb, false),
  (1, $kk$Un matin, Samia est malade et ne peut pas venir travailler. Que doit-elle faire ?$kk$, $kk$["Prévenir une collègue par message, puis remettre son certificat médical à son retour.", "Attendre de connaître la durée de l'arrêt pour prévenir, afin de n'avoir qu'un seul échange à faire.", "Prévenir la Direction par téléphone le plus vite possible, puis confirmer dans les 48 heures par l'envoi d'un certificat médical indiquant la durée de l'arrêt.", "Prévenir la Direction dans la semaine par un simple courrier, sans certificat si l'arrêt est court."]$kk$::jsonb, '[2]'::jsonb, false),
  (2, $kk$Parmi ces règles sur le jeu de clés confié par la Société, lesquelles figurent au règlement ? (plusieurs réponses)$kk$, $kk$["La salariée en est personnellement responsable et signe une décharge à la remise.", "Elle peut en faire une copie, à condition de la garder sur elle.", "Elle rend le trousseau, contre signature de la Direction, en cas de départ définitif ou d'absence de plus de 15 jours.", "Elle ne les remet à personne, pas même à un membre du personnel."]$kk$::jsonb, '[0, 2, 3]'::jsonb, true),
  (3, $kk$Quelles exigences de tenue et de comportement s'imposent au personnel en contact avec les enfants ? (plusieurs réponses)$kk$, $kk$["Chaussures à semelle antidérapante, à talon plat et à bouts fermés.", "Ongles courts et propres ; bagues, boucles d'oreilles et pendentifs sans danger pour les enfants.", "Visage aisément reconnaissable, y compris lors des sorties avec les enfants.", "Port de signes confessionnels autorisé en dehors des moments d'accueil des parents."]$kk$::jsonb, '[0, 1, 2]'::jsonb, true),
  (4, $kk$À la fin de l'accueil de son enfant, un parent glisse une enveloppe d'argent à une salariée pour la remercier. Que prévoit le règlement ?$kk$, $kk$["Aucune somme d'argent ne peut être acceptée, même minime ; tout don est signalé et transmis à la Direction, qui décide de son utilisation.", "Elle peut l'accepter si la somme est minime, puisque le geste est spontané et sincère.", "Elle l'accepte et la partage avec l'équipe, sans en parler à la Direction pour ne pas la gêner.", "Elle l'accepte si le parent insiste, puis en informe la Direction le mois suivant."]$kk$::jsonb, '[0]'::jsonb, false),
  (5, $kk$Une salariée voit une collègue avoir un geste brutal envers un enfant. Quelle est son obligation ?$kk$, $kk$["En parler d'abord à sa collègue et attendre de voir si cela se reproduit avant d'agir.", "Le noter pour elle-même et ne le signaler que si les parents posent la question.", "Laisser faire : seule la Direction a l'obligation de signaler ce type de situation.", "Alerter immédiatement la Direction pour être accompagnée dans l'information des autorités ; ne pas informer est puni de 3 ans d'emprisonnement et de 45 000 € d'amende (art. 434-3 du Code pénal)."]$kk$::jsonb, '[3]'::jsonb, false),
  (6, $kk$Concernant le téléphone portable personnel et les photos, lesquelles de ces règles sont exactes ? (plusieurs réponses)$kk$, $kk$["Son usage est interdit en présence des enfants.", "Il est autorisé en salle du personnel et aux vestiaires, aux heures de coupure et de pause.", "Une photo d'un enfant peut être prise avec son téléphone personnel si elle n'est pas publiée.", "En cas d'urgence, la salariée est appelée sur le téléphone de la crèche."]$kk$::jsonb, '[0, 1, 3]'::jsonb, true),
  (7, $kk$Où une salariée peut-elle prendre son repas ?$kk$, $kk$["Dans les locaux prévus à cet effet (cuisine, salle du personnel), ou au bureau avec l'autorisation expresse de la Direction.", "Dans la salle d'accueil, pendant le repas des enfants, pour leur montrer l'exemple.", "Dans le jardin ou sur la terrasse, à proximité des enfants, quand le temps le permet.", "Où elle le souhaite dans la crèche, dès lors qu'elle a terminé avant la fin de sa pause."]$kk$::jsonb, '[0]'::jsonb, false)
  ) as v(ordre, enonce, options, reponses, multi)
  where not exists (select 1 from public.questions q where q.quiz_id = qid and q.ordre = v.ordre);
end
$do$;
-- FIN 40.2

-- ---------------------------------------------------------------------------
-- 40.3 Questions 9 à 15. Attendu : aucune ligne retournée.
-- ---------------------------------------------------------------------------
do $do$
declare qid public.quiz.id%type;
begin
  select id into qid from public.quiz where titre = $kk$Quiz : règlement intérieur, les obligations des salariées$kk$;
  if qid is null then raise notice '40.3 : quiz introuvable, exécuter 40.1'; return; end if;

  insert into public.questions(quiz_id, ordre, enonce, options, reponses, multi)
  select qid, v.ordre, v.enonce, v.options, v.reponses, v.multi
  from (values
  (8, $kk$Léa se coince légèrement le doigt dans une porte pendant son service. Il n'y a pas de blessure apparente. Que doit-elle faire ?$kk$, $kk$["Rien : un accident bénin n'a pas à être déclaré.", "Attendre de voir si une douleur apparaît dans les jours qui suivent avant d'en parler.", "Le signaler à la fin de la semaine, lors de la réunion d'équipe.", "Prévenir immédiatement sa hiérarchie ou la Direction : tout accident du travail ou de trajet, même bénin, doit être porté à leur connaissance."]$kk$::jsonb, '[3]'::jsonb, false),
  (9, $kk$Le lave-linge de la buanderie fait des étincelles et un bruit anormal. Que doit faire la salariée qui doit l'utiliser ?$kk$, $kk$["Le terminer en dernier recours jusqu'à la fin du cycle, puis le signaler en fin de journée.", "Le réparer elle-même si elle sait faire, pour ne pas désorganiser le service.", "S'abstenir de le mettre en marche (ou l'arrêter), prévenir immédiatement la Direction et ne pas le réparer sans y avoir été autorisée ou invitée.", "Contourner le dispositif de sécurité qui se déclenche, pour terminer le linge du jour."]$kk$::jsonb, '[2]'::jsonb, false),
  (10, $kk$Lesquelles de ces interdictions figurent au règlement ? (plusieurs réponses)$kk$, $kk$["Fumer dans l'enceinte, sur les balcons et terrasses, dans le jardin et devant la crèche.", "Utiliser une cigarette électronique dans ces mêmes lieux.", "Entrer ou rester dans l'établissement en état d'ivresse ou sous l'emprise de stupéfiants.", "Lever son verre lors d'un pot de départ organisé avec l'accord de la Direction."]$kk$::jsonb, '[0, 1, 2]'::jsonb, true),
  (11, $kk$Que demande le règlement à propos de la sécurité incendie et du matériel de sécurité ? (plusieurs réponses)$kk$, $kk$["Prendre connaissance des consignes affichées et participer aux exercices annuels d'évacuation.", "Déplacer les extincteurs ou les trousses de secours quand ils gênent le rangement.", "Ne jamais limiter l'accès aux matériels de sécurité : c'est une faute particulièrement grave.", "Laisser libres d'accès les moyens de lutte contre l'incendie et les issues de secours."]$kk$::jsonb, '[0, 2, 3]'::jsonb, true),
  (12, $kk$Une salariée refuse de se rendre à sa visite médicale périodique, estimant qu'elle se porte bien. Que prévoit le règlement ?$kk$, $kk$["La visite est facultative si elle signe une décharge à la Direction.", "Les visites médicales obligatoires s'imposent à tout le personnel, et le refus peut entraîner l'une des sanctions prévues au règlement.", "Seules les vaccinations sont obligatoires : les visites médicales relèvent de son choix.", "Son refus n'a aucune conséquence : la médecine du travail ne relève pas du règlement."]$kk$::jsonb, '[1]'::jsonb, false),
  (13, $kk$Une mise à pied disciplinaire est envisagée à l'égard d'une salariée. Quelle procédure le règlement prévoit-il ?$kk$, $kk$["Une convocation à un entretien préalable, qui a lieu au moins 5 jours ouvrables plus tard, avec assistance possible d'un membre du personnel, puis une notification motivée entre 2 jours ouvrables et 1 mois après l'entretien.", "Une annonce orale le jour de la faute, sans entretien, la salariée étant ensuite informée par affichage.", "Un entretien dans les 24 heures sans possibilité de se faire assister, puis une notification dans un délai de 3 mois.", "Un entretien après 5 jours ouvrables, mais sans que la sanction soit notifiée par écrit ni motivée."]$kk$::jsonb, '[0]'::jsonb, false),
  (14, $kk$À compter du jour où l'employeur en a connaissance, au bout de combien de temps un fait fautif ne peut-il plus, à lui seul, donner lieu à des poursuites disciplinaires (sauf poursuites pénales engagées dans ce délai) ?$kk$, $kk$["15 jours.", "2 mois.", "6 mois.", "1 an."]$kk$::jsonb, '[1]'::jsonb, false)
  ) as v(ordre, enonce, options, reponses, multi)
  where not exists (select 1 from public.questions q where q.quiz_id = qid and q.ordre = v.ordre);
end
$do$;
-- FIN 40.3

-- ---------------------------------------------------------------------------
-- 40.3b Question 16 : cas pratique du ratio quand une salariée doit partir
-- (la direction organise le renfort). Attendu : aucune ligne retournée.
-- ---------------------------------------------------------------------------
do $do$
declare qid public.quiz.id%type;
begin
  select id into qid from public.quiz where titre = $kk$Quiz : règlement intérieur, les obligations des salariées$kk$;
  if qid is null then raise notice '40.3b : quiz introuvable, exécuter 40.1'; return; end if;

  insert into public.questions(quiz_id, ordre, enonce, options, reponses, multi)
  select qid, v.ordre, v.enonce, v.options, v.reponses, v.multi
  from (values
  (15, $kk$Il y a 12 enfants dans la crèche. Une salariée se sent mal et doit aller chez le médecin. Si elle part, il ne reste qu'une seule professionnelle pour la fermeture, car les deux autres terminent à 14 h 30 et à 15 h 30. Quelles solutions respectent le règlement et le ratio ? (plusieurs réponses)$kk$, $kk$["Si son état de santé le permet, la salariée malade reste jusqu'à ce qu'il ne reste plus que 3 enfants : une professionnelle diplômée peut alors être seule avec eux.", "La direction demande à l'une des deux salariées restantes de prolonger sa journée jusqu'à ce qu'il ne reste plus que 3 enfants.", "La direction sollicite le réseau pour qu'une professionnelle vienne en renfort.", "La salariée part tout de suite et la dernière professionnelle reste seule jusqu'à la fermeture, même s'il y a encore 12 enfants.", "La direction prévient les parents que la crèche fermera plus tôt, sans chercher d'autre solution d'organisation."]$kk$::jsonb, '[0, 1, 2]'::jsonb, true)
  ) as v(ordre, enonce, options, reponses, multi)
  where not exists (select 1 from public.questions q where q.quiz_id = qid and q.ordre = v.ordre);
end
$do$;
-- FIN 40.3b

-- ---------------------------------------------------------------------------
-- 40c Contrôle (lecture seule). Attendu : 1 quiz, mode score, 16 questions dont 5 à
-- réponses multiples, publie = false, themes_rattaches = 0.
-- ---------------------------------------------------------------------------
select q.titre, q.mode, q.publie, count(s.id) as questions,
       count(*) filter (where s.multi) as a_reponses_multiples,
       (select count(*) from public.theme t where t.quiz_id = q.id::text) as themes_rattaches
from public.quiz q left join public.questions s on s.quiz_id = q.id
where q.titre = $kk$Quiz : règlement intérieur, les obligations des salariées$kk$
group by q.id, q.titre, q.mode, q.publie;
-- FIN 40c

-- ---------------------------------------------------------------------------
-- 40.4 Publication. À EXÉCUTER SEULEMENT APRÈS RELECTURE. Le quiz devient accessible
-- (aucun thème n'y est rattaché ici). Attendu : aucune ligne retournée.
-- ---------------------------------------------------------------------------
update public.quiz set publie = true
where titre = $kk$Quiz : règlement intérieur, les obligations des salariées$kk$;
-- FIN 40.4

-- ---------------------------------------------------------------------------
-- 40d Contrôle après publication (lecture seule). Attendu : 1 ligne, publie = true.
-- ---------------------------------------------------------------------------
select titre, mode, publie from public.quiz
where titre = $kk$Quiz : règlement intérieur, les obligations des salariées$kk$;
-- FIN 40d
