-- ============================================================================
-- Défi inter-crèches : chaque membre joue son tour séparément, sur le plateau
-- commun de sa crèche (remplace l'enregistrement d'une partie unique)
-- ============================================================================
-- À appliquer APRÈS sql/jeu_defi_mensuel.sql et sql/jeu_defi_effectifs.sql, dans le
-- projet QUIZ, UNE PARTIE À LA FOIS (l'éditeur s'arrête à la première erreur sans la
-- montrer). Relançable.
-- Un tour = un lancer de dé + une question, joué par un membre de l'équipe quand ses
-- horaires le permettent. La position du pion de la crèche est celle du dernier tour.
-- Le dé et la question dépendent de la graine du défi et du rang du tour : à rang égal,
-- toutes les crèches ont le même dé et la même question. Les bonnes réponses ne sont
-- jamais renvoyées au jeu (seules la catégorie et la carte le sont, pour reconstituer
-- le tirage). Classement : seules les crèches au complet (effectif atteint) sont
-- classées : % de bonnes réponses, puis case atteinte.
-- ============================================================================


-- ============================ PARTIE 1 : table des tours ============================
create table if not exists public.jeu_defis_tours (
  id          uuid primary key default gen_random_uuid(),
  defi_id     uuid not null references public.jeu_defis(id) on delete cascade,
  creche      text not null,
  rang        integer not null check (rang >= 1),
  joueur      text not null,
  de          integer not null check (de between 1 and 6),
  case_avant  integer not null check (case_avant between 0 and 41),
  case_apres  integer not null check (case_apres between 0 and 41),
  cat         text not null check (cat in ('dev', 'ped', 'pro', 'par')),
  carte_id    integer not null,
  ok          boolean not null,
  temps       boolean not null default false,
  created_at  timestamptz not null default now(),
  unique (defi_id, creche, rang)
);
create unique index if not exists jeu_defis_tours_joueur_idx on public.jeu_defis_tours (defi_id, creche, lower(joueur));


-- ================= PARTIE 2 : droits (direction seulement) =================
alter table public.jeu_defis_tours enable row level security;
drop policy if exists "admin jeu_defis_tours" on public.jeu_defis_tours;
create policy "admin jeu_defis_tours" on public.jeu_defis_tours for all
  using (auth.uid() = 'd1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid)
  with check (auth.uid() = 'd1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid);
revoke all on public.jeu_defis_tours from anon;


-- ===== PARTIE 3 : lire l'état du plateau d'une crèche, et jouer un tour =====
create or replace function public.kk_jeu_defi_etat(p_code text, p_creche text)
returns table(rang int, joueur text, case_apres int, cat text, carte_id int)
language sql security definer set search_path = public as $$
  select t.rang, t.joueur, t.case_apres, t.cat, t.carte_id
    from public.jeu_defis d
    join public.jeu_defis_tours t on t.defi_id = d.id
   where upper(d.code) = upper(trim(p_code)) and t.creche = p_creche
   order by t.rang;
$$;

create or replace function public.kk_jeu_defi_jouer(
  p_code text, p_creche text, p_joueur text, p_rang int, p_case_avant int,
  p_de int, p_case_apres int, p_cat text, p_carte_id int, p_ok boolean, p_temps boolean)
returns text
language plpgsql security definer set search_path = public as $$
declare d public.jeu_defis; eff int; n int; derniere int; nom text := trim(p_joueur);
begin
  select * into d from public.jeu_defis where upper(code) = upper(trim(p_code));
  if not found then return 'code_inconnu'; end if;
  if current_date < d.debut or current_date > d.fin then return 'hors_periode'; end if;
  if not (p_creche = any (d.creches)) then return 'creche_inconnue'; end if;
  if nom is null or length(nom) < 1 or length(nom) > 24 then return 'nom_invalide'; end if;
  eff := coalesce(nullif(d.effectifs ->> p_creche, '')::int, 8);
  if exists (select 1 from public.jeu_defis_tours t where t.defi_id = d.id and t.creche = p_creche and lower(t.joueur) = lower(nom)) then
    return 'deja_joue';
  end if;
  select count(*) into n from public.jeu_defis_tours t where t.defi_id = d.id and t.creche = p_creche;
  select coalesce((select t.case_apres from public.jeu_defis_tours t where t.defi_id = d.id and t.creche = p_creche order by t.rang desc limit 1), 0) into derniere;
  if n >= eff then return 'equipe_complete'; end if;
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


-- ================ PARTIE 4 : suivi / classement et accès ================
create or replace function public.kk_jeu_defi_suivi(p_code text)
returns table(creche text, nb_tours int, effectif int, ok int, total int, pos int, complet boolean)
language sql security definer set search_path = public as $$
  select c.creche,
         count(t.id)::int,
         nullif(d.effectifs ->> c.creche, '')::int,
         (count(t.id) filter (where t.ok))::int,
         count(t.id)::int,
         coalesce((select t2.case_apres from public.jeu_defis_tours t2 where t2.defi_id = d.id and t2.creche = c.creche order by t2.rang desc limit 1), 0),
         (nullif(d.effectifs ->> c.creche, '') is not null and count(t.id) >= nullif(d.effectifs ->> c.creche, '')::int)
    from public.jeu_defis d
    cross join lateral unnest(d.creches) as c(creche)
    left join public.jeu_defis_tours t on t.defi_id = d.id and t.creche = c.creche
   where upper(d.code) = upper(trim(p_code))
   group by d.id, d.effectifs, c.creche
   order by (nullif(d.effectifs ->> c.creche, '') is not null and count(t.id) >= nullif(d.effectifs ->> c.creche, '')::int) desc,
            (count(t.id) = 0),
            (count(t.id) filter (where t.ok))::numeric / nullif(count(t.id), 0) desc nulls last,
            6 desc, c.creche;
$$;

revoke all on function public.kk_jeu_defi_etat(text, text) from public;
revoke all on function public.kk_jeu_defi_jouer(text, text, text, int, int, int, int, text, int, boolean, boolean) from public;
revoke all on function public.kk_jeu_defi_suivi(text) from public;
grant execute on function public.kk_jeu_defi_etat(text, text) to anon, authenticated;
grant execute on function public.kk_jeu_defi_jouer(text, text, text, int, int, int, int, text, int, boolean, boolean) to anon, authenticated;
grant execute on function public.kk_jeu_defi_suivi(text) to anon, authenticated;


-- ==== PARTIE 5 (APRÈS mise en ligne du nouveau jeu) : retirer l'ancien enregistrement ====
-- drop function if exists public.kk_jeu_defi_enregistrer(text, text, int, int, int, int, boolean, int, int);
-- drop function if exists public.kk_jeu_defi_classement(text);
-- drop table if exists public.jeu_defis_resultats;
