-- ============================================================================
-- Défi inter-crèches : une question par membre de l'équipe, effectif par crèche
-- ============================================================================
-- À appliquer APRÈS sql/jeu_defi_mensuel.sql, dans le projet QUIZ, UNE PARTIE À LA
-- FOIS (l'éditeur s'arrête à la première erreur sans la montrer). Relançable.
-- Effectif : `jeu_defis.effectifs` = {"Brunet": 5, "Cuers": 4, ...}. Une crèche sans
-- effectif n'est pas contrôlée. Le résultat est refusé si moins de participant·es
-- que l'effectif (la direction peut ajuster l'effectif depuis l'admin).
-- Classement : % de bonnes réponses, puis case atteinte, puis moins de tours.
-- ============================================================================


-- ======================= PARTIE 1 : colonne des effectifs =======================
alter table public.jeu_defis add column if not exists effectifs jsonb not null default '{}'::jsonb;


-- ============ PARTIE 2 : ouverture du défi (renvoie aussi les effectifs) ============
drop function if exists public.kk_jeu_defi_ouvrir(text);
create function public.kk_jeu_defi_ouvrir(p_code text)
returns table(id uuid, titre text, debut date, fin date, graine integer, creches text[], nb_min integer, ouvert boolean, effectifs jsonb)
language sql security definer set search_path = public as $$
  select d.id, d.titre, d.debut, d.fin, d.graine, d.creches, d.nb_min,
         (current_date between d.debut and d.fin), d.effectifs
    from public.jeu_defis d
   where upper(d.code) = upper(trim(p_code));
$$;


-- ============ PARTIE 3 : enregistrement (contrôle de l'effectif) ============
create or replace function public.kk_jeu_defi_enregistrer(
  p_code text, p_creche text, p_nb_joueurs int, p_ok int, p_total int,
  p_pos int, p_victoire boolean, p_tours int, p_feuilles int)
returns text
language plpgsql security definer set search_path = public as $$
declare d public.jeu_defis; eff int;
begin
  select * into d from public.jeu_defis where upper(code) = upper(trim(p_code));
  if not found then return 'code_inconnu'; end if;
  if current_date < d.debut or current_date > d.fin then return 'hors_periode'; end if;
  if not (p_creche = any (d.creches)) then return 'creche_inconnue'; end if;
  if p_nb_joueurs < d.nb_min then return 'pas_assez_de_joueurs'; end if;
  eff := nullif(d.effectifs ->> p_creche, '')::int;
  if eff is not null and p_nb_joueurs < eff then return 'effectif_incomplet'; end if;
  if p_nb_joueurs > 30 or p_pos < 0 or p_pos > 41 or p_ok < 0 or p_total < 0 or p_ok > p_total
     or p_tours < 0 or p_tours > 16 or p_feuilles < 0 then return 'valeurs_invalides'; end if;
  insert into public.jeu_defis_resultats (defi_id, creche, nb_joueurs, ok, total, pos, victoire, tours, feuilles)
  values (d.id, p_creche, p_nb_joueurs, p_ok, p_total, p_pos, coalesce(p_victoire, false), p_tours, p_feuilles)
  on conflict (defi_id, creche) do nothing;
  if not found then return 'deja_enregistre'; end if;
  return 'ok';
end $$;


-- ======= PARTIE 4 : classement (% de bonnes réponses d'abord) et accès =======
drop function if exists public.kk_jeu_defi_classement(text);
create function public.kk_jeu_defi_classement(p_code text)
returns table(creche text, joue boolean, pos int, victoire boolean, ok int, total int, tours int, nb_joueurs int, effectif int)
language sql security definer set search_path = public as $$
  select c.creche, (r.id is not null), r.pos, r.victoire, r.ok, r.total, r.tours, r.nb_joueurs,
         nullif(d.effectifs ->> c.creche, '')::int
    from public.jeu_defis d
    cross join lateral unnest(d.creches) as c(creche)
    left join public.jeu_defis_resultats r on r.defi_id = d.id and r.creche = c.creche
   where upper(d.code) = upper(trim(p_code))
   order by (r.id is null), (r.ok::numeric / nullif(r.total, 0)) desc nulls last, r.pos desc, r.tours asc, c.creche;
$$;

revoke all on function public.kk_jeu_defi_ouvrir(text) from public;
revoke all on function public.kk_jeu_defi_classement(text) from public;
grant execute on function public.kk_jeu_defi_ouvrir(text) to anon, authenticated;
grant execute on function public.kk_jeu_defi_classement(text) to anon, authenticated;
