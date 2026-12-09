-- ============================================================================
-- PARTIE 41 — Extraits du règlement intérieur affichés après chaque réponse
-- (quiz « Quiz : règlement intérieur, les obligations des salariées », partie 40).
-- Une colonne facultative `questions.extrait` : quand elle est renseignée, index.html
-- affiche l'extrait sous le corrigé d'une question, que la réponse soit bonne ou fausse.
-- Les autres quiz ne sont pas touchés (colonne vide = rien d'affiché).
-- Les extraits recopient le texte du règlement (version de décembre 2026) ; à relire.
-- À EXÉCUTER UNE PARTIE À LA FOIS, dans l'ordre : 41.1, 41.2, 41.3, 41c. Relançable.
-- Prérequis : partie 40 exécutée.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 41.1 Colonne. Attendu : aucune ligne retournée.
-- ---------------------------------------------------------------------------
alter table public.questions add column if not exists extrait text;
-- FIN 41.1

-- ---------------------------------------------------------------------------
-- 41.2 Extraits des questions 1 à 8. Attendu : aucune ligne retournée.
-- ---------------------------------------------------------------------------
update public.questions q set extrait = v.extrait
from (values
  (0, $kk$Titre II, Horaires et temps de travail : « Aucun salarié ne peut quitter son poste si cela constitue un manquement à la règlementation des crèches en vigueur concernant le ratio minimal adulte/enfants, et ce quel que soit son planning initial, sous réserve de l’exercice du droit de se retirer en cas de danger grave et imminent, tel que prévu par l’article L. 4131-1 du Code du Travail. »$kk$),
  (1, $kk$Titre II, Retards et absences : « Dans le cas d'une absence non prévisible (maladie ou accident) et sauf cas de force majeure l'absence doit être notifiée à la direction, le plus rapidement possible par téléphone puis confirmée par courrier dans un délai de 48 heures, par l'envoi d'un certificat médical indiquant la durée prévue de l'arrêt de travail. »$kk$),
  (2, $kk$Titre II, Entrées et sorties : « Les salariés à qui la société a confié un jeu de clefs en ont, à titre personnel, la responsabilité. Ils ne peuvent en faire une copie, et ne peuvent les remettre à quiconque, qu’il soit membre du personnel ou personne étrangère à l’entreprise. Ils signent une décharge à la remise des clefs et en cas de départ définitif ou d’absence prolongée au-delà de 15 jours, ils sont tenus de rendre le trousseau de clefs qui leur a été confié contre signature de leur Direction. »$kk$),
  (3, $kk$Titre II, Tenue vestimentaire : « […] les ongles des mains doivent être courts et propres. » « Pour des raisons de sécurité également, les salariés doivent porter des chaussures à semelle antidérapante, à talon plat et à bouts fermés. » « Tant dans la crèche que lors d’accompagnement des enfants en sortie, les salariés doivent avoir le visage aisément reconnaissable […]. » « […] tout signe distinctif ostentatoire notamment à caractère idéologique, philosophique, politique ou confessionnel est interdit. »$kk$),
  (4, $kk$Titre II, Attitude à l’égard des tiers : « Le personnel ne doit en aucune circonstance accepter des sommes d’argent aussi minimes soient-elles de la part des familles. » « D’une manière générale, tout don ou pourboire doit être signifié et transmis à la Direction qui décidera de la bonne utilisation des fonds. »$kk$),
  (5, $kk$Titre II, Obligation générale de discrétion : « Tout salarié ayant connaissance d'une situation de maltraitance d’un enfant doit immédiatement alerter la Direction afin d’être accompagné pour en informer les autorités judiciaires ou administratives. » Article 434-3 du Code pénal : ne pas informer les autorités « est puni de trois ans d'emprisonnement et de 45 000 euros d'amende ».$kk$),
  (6, $kk$Titre II, Téléphone portable personnel : « L’usage du téléphone portable personnel est strictement interdit en présence des enfants. Il est autorisé dans la salle du personnel et les vestiaires, aux heures de coupure et des pauses du personnel. Le personnel sera appelé en cas d’urgence sur le téléphone de la crèche. » « Il est également strictement interdit aux salariés de prendre des photos des enfants avec son téléphone personnel […]. »$kk$),
  (7, $kk$Titre II, Usage général des locaux et des matériels : « Les salariés qui déjeunent sur place, ont l’obligation de prendre leurs repas dans les locaux prévus à cet effet (cuisine ou salle du personnel ou bureau sur autorisation expresse de la Direction.) » « […] il est interdit au personnel de prendre ses repas dans les locaux affectés au travail et en présence des enfants (notamment salles d’accueil des enfants), sauf autorisation expresse de la Direction. »$kk$)
) as v(ordre, extrait)
where q.ordre = v.ordre
  and q.quiz_id = (select id from public.quiz where titre = $kk$Quiz : règlement intérieur, les obligations des salariées$kk$);
-- FIN 41.2

-- ---------------------------------------------------------------------------
-- 41.3 Extraits des questions 9 à 16. Attendu : aucune ligne retournée.
-- ---------------------------------------------------------------------------
update public.questions q set extrait = v.extrait
from (values
  (8, $kk$Titre III, Accident du travail : « Tout accident du travail ou de trajet, même bénin ou tout autre dommage corporel ou non causé à un tiers, doit immédiatement être porté à la connaissance du supérieur hiérarchique OU de la Direction par le salarié ou par tout témoin afin que toutes les mesures nécessaires soient prises, notamment celles relatives aux soins et aux formalités. »$kk$),
  (9, $kk$Titre III, Non-conformité : « Si le fonctionnement d'un équipement, mécanique ou électrique, présente un danger réel […], le salarié appelé à l'utiliser doit s'abstenir de le mettre en marche ou l'arrêter, et prévenir immédiatement la direction […]. En aucun cas, le salarié ne doit procéder aux réparations sans y avoir été préalablement autorisé ou invité. »$kk$),
  (10, $kk$Titre III, Boissons alcoolisées et stupéfiants : « Il est interdit de pénétrer ou demeurer dans l’établissement en état d’ivresse ou sous l’emprise de stupéfiants ou d’y introduire ou consommer de tels produits. » Interdiction de fumer : « Il est formellement interdit de fumer dans l’enceinte de l’établissement. » Elle s’applique « sur les balcons et les terrasses, dans le jardin et devant la crèche » et « à l'utilisation de cigarettes électroniques ». L’alcool reste possible lors de circonstances exceptionnelles (pot d'arrivée ou de départ…), avec l'accord de la Direction.$kk$),
  (11, $kk$Titre III, Consignes de sécurité : « Il est interdit de limiter l’accès aux matériels de sécurité (extincteurs, brancards, trousses de secours, etc.), de les déplacer sans nécessité ou de les employer à un autre usage. Toute violation de ces dispositions constitue une faute particulièrement grave. » Prévention des risques, incendie : les salariés « doivent prendre connaissance des consignes de sécurité et d’évacuation en cas d’incendie qui sont affichées et notamment veiller au libre accès aux moyens matériels de lutte […] ainsi qu’aux issues de secours » et « participer aux exercices annuels d’évacuation ».$kk$),
  (12, $kk$Titre II, Santé : « […] l'ensemble du personnel est tenu de se soumettre aux visites médicales obligatoires (périodiques, de reprise, …) et aux éventuels examens complémentaires. » « Le refus du salarié de se soumettre aux visites médicales, ou de respecter les mesures de préventions peut entraîner le prononcé de l’une des sanctions prévues au présent règlement. »$kk$),
  (13, $kk$Titre V, Procédure applicable aux autres sanctions : « L'entretien a lieu au moins 5 jours ouvrables après la convocation adressée par l'employeur. » Le salarié « peut se faire assister au cours de cet entretien par une personne de son choix appartenant au personnel de la Société […] ». La notification « ne peut intervenir moins de deux jours ouvrables ni plus d’un mois après le jour fixé pour l’entretien » et « indique les motifs de la sanction ».$kk$),
  (14, $kk$Titre V, Délai de forclusion : « Aucun fait fautif ne peut donner lieu à lui seul à l’engagement de poursuites disciplinaires au-delà de deux mois à compter du jour où l’employeur en a connaissance, à moins que ce fait ait donné lieu dans le même délai à l’exercice de poursuites pénales. »$kk$),
  (15, $kk$Titre II, Horaires et temps de travail : « Aucun salarié ne peut quitter son poste si cela constitue un manquement à la règlementation des crèches en vigueur concernant le ratio minimal adulte/enfants, et ce quel que soit son planning initial, sous réserve de l’exercice du droit de se retirer en cas de danger grave et imminent, tel que prévu par l’article L. 4131-1 du Code du Travail. » Le règlement ne détaille pas l’organisation à mettre en place : c’est à la direction de garantir le ratio.$kk$)
) as v(ordre, extrait)
where q.ordre = v.ordre
  and q.quiz_id = (select id from public.quiz where titre = $kk$Quiz : règlement intérieur, les obligations des salariées$kk$);
-- FIN 41.3

-- ---------------------------------------------------------------------------
-- 41c Contrôle (lecture seule). Attendu : 16 questions, 16 avec extrait.
-- ---------------------------------------------------------------------------
select count(*) as questions, count(q.extrait) as avec_extrait
from public.questions q
where q.quiz_id = (select id from public.quiz where titre = $kk$Quiz : règlement intérieur, les obligations des salariées$kk$);
-- FIN 41c
