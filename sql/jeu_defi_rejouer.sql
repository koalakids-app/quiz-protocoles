-- ============================================================================
-- Défi inter-crèches : arriver à la case 41, on rejoue par « tours de table »
-- ============================================================================
-- À appliquer APRÈS sql/jeu_defi_tours.sql, dans le projet QUIZ (phbcqxjzobzwuzetgbem),
-- UNE PARTIE À LA FOIS (l'éditeur s'arrête à la première erreur sans la montrer).
-- Relançable.
-- Règle : le but est d'atteindre la case 41. La première crèche arrivée gagne (heure
-- du tour qui atteint l'arrivée). Un·e joueur·se ne rejoue que lorsque toute l'équipe
-- (effectif de la crèche) a joué le tour de table en cours : tour de table n = tours
-- numéro (n-1)×effectif+1 à n×effectif, une seule fois par personne. Sans effectif
-- renseigné, un tour de table compte 8 joueur·ses. Une crèche arrivée ne joue plus.
-- L'effectif ne plafonne donc plus le nombre de tours : il fixe la taille d'un tour de table.
-- ============================================================================


-- ============ PARTIE 1 : un prénom peut jouer à chaque tour de table ============
drop index if exists public.jeu_defis_tours_joueur_idx;
create index if not exists jeu_defis_tours_joueur_idx on public.jeu_defis_tours (defi_id, creche, lower(joueur));


-- ======== PARTIE 2 : jouer un tour (tour de table, arrivée, plus de plafond) ========
create or replace function public.kk_jeu_defi_jouer(
  p_code text, p_creche text, p_joueur text, p_rang int, p_case_avant int,
  p_de int, p_case_apres int, p_cat text, p_carte_id int, p_ok boolean, p_temps boolean)
returns text
language plpgsql security definer set search_path = public as $$
declare d public.jeu_defis; eff int; n int; derniere int; manche int; deja int; nom text := trim(p_joueur);
begin
  select * into d from public.jeu_defis where upper(code) = upper(trim(p_code));
  if not found then return 'code_inconnu'; end if;
  if current_date < d.debut or current_date > d.fin then return 'hors_periode'; end if;
  if not (p_creche = any (d.creches)) then return 'creche_inconnue'; end if;
  if nom is null or length(nom) < 1 or length(nom) > 24 then return 'nom_invalide'; end if;
  eff := greatest(coalesce(nullif(d.effectifs ->> p_creche, '')::int, 8), 1);
  select count(*) into n from public.jeu_defis_tours t where t.defi_id = d.id and t.creche = p_creche;
  select coalesce((select t.case_apres from public.jeu_defis_tours t where t.defi_id = d.id and t.creche = p_creche order by t.rang desc limit 1), 0) into derniere;
  if derniere >= 41 then return 'arrivee_atteinte'; end if;
  manche := n / eff;                                   -- tours de table déjà terminés
  select count(*) into deja from public.jeu_defis_tours t where t.defi_id = d.id and t.creche = p_creche and lower(t.joueur) = lower(nom);
  if deja > manche then return 'deja_joue'; end if;    -- a déjà joué ce tour de table
  if deja < manche then return 'prenom_inconnu'; end if; -- n'a pas joué les tours de table précédents
  if p_rang <> n + 1 then return 'rang_pris'; end if;
  if p_case_avant <> derniere then return 'etat_perime'; end if;
  if p_de not between 1 and 6 or p_case_apres not between 0 and 41 or p_cat not in ('dev', 'ped', 'pro', 'par')
     or p_carte_id < 0 or p_ok is null then return 'valeurs_invalides'; end if;
  insert into public.jeu_defis_tours (defi_id, creche, rang, joueur, de, case_avant, case_apres, cat, carte_id, ok, temps)
  values (d.id, p_creche, p_rang, nom, p_de, p_case_avant, p_case_apres, p_cat, p_carte_id, p_ok, coalesce(p_temps, false));
  return 'ok';
exception when unique_violation then
  return 'rang_pris';
end $$;


-- ===== PARTIE 3 : suivi (arrivée d'abord, la plus rapide en premier) et accès =====
drop function if exists public.kk_jeu_defi_suivi(text);
create function public.kk_jeu_defi_suivi(p_code text)
returns table(creche text, nb_tours int, effectif int, ok int, total int, pos int, arrivee boolean, arrivee_le timestamptz, manche int)
language sql security definer set search_path = public as $$
  with base as (
    select c.creche,
           count(t.id)::int as nb_tours,
           nullif(d.effectifs ->> c.creche, '')::int as effectif,
           (count(t.id) filter (where t.ok))::int as ok,
           coalesce(max(t.case_apres), 0)::int as pos,
           min(t.created_at) filter (where t.case_apres >= 41) as arrivee_le
      from public.jeu_defis d
      cross join lateral unnest(d.creches) as c(creche)
      left join public.jeu_defis_tours t on t.defi_id = d.id and t.creche = c.creche
     where upper(d.code) = upper(trim(p_code))
     group by d.id, d.effectifs, c.creche
  )
  select b.creche, b.nb_tours, b.effectif, b.ok, b.nb_tours, b.pos, (b.arrivee_le is not null), b.arrivee_le,
         (b.nb_tours / greatest(coalesce(b.effectif, 8), 1) + 1)::int
    from base b
   order by (b.arrivee_le is null), b.arrivee_le, b.pos desc,
            b.ok::numeric / nullif(b.nb_tours, 0) desc nulls last, b.creche;
$$;

revoke all on function public.kk_jeu_defi_jouer(text, text, text, int, int, int, int, text, int, boolean, boolean) from public;
revoke all on function public.kk_jeu_defi_suivi(text) from public;
grant execute on function public.kk_jeu_defi_jouer(text, text, text, int, int, int, int, text, int, boolean, boolean) to anon, authenticated;
grant execute on function public.kk_jeu_defi_suivi(text) to anon, authenticated;

-- Droits de l'admin (compte direction) : sans ce grant, l'admin affichait « permission denied ».
grant select, insert, update, delete on public.jeu_defis, public.jeu_defis_tours to authenticated;
