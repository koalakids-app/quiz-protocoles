-- ============================================================================
-- Défi inter-crèches du mois (jeu « Le Sentier du Koala »)
-- ============================================================================
-- Chaque crèche joue UNE partie en collaboration, quand elle le peut pendant la
-- période du défi. Toutes les crèches ont le même tirage (dés, cartes, ordre des
-- réponses : `graine`), donc la case atteinte ne dépend que des bonnes réponses.
-- Seul le résultat est enregistré (pas les prénoms ni les réponses).
--
-- À appliquer dans le projet QUIZ (phbcqxjzobzwuzetgbem), dans l'éditeur SQL,
-- UNE PARTIE À LA FOIS (l'éditeur s'arrête à la première erreur sans la montrer).
-- Les quatre parties sont relançables.
--
-- NOTE (décembre 2026) : ce fichier est HISTORIQUE. L'enregistrement d'une partie unique
-- par crèche (table `jeu_defis_resultats`, fonctions `kk_jeu_defi_enregistrer` et
-- `kk_jeu_defi_classement` de la version initiale) a été remplacé par un tour par membre
-- (`sql/jeu_defi_tours.sql`) puis retiré de la base. Ne pas rejouer les parties 3 et 4 ni
-- la table `jeu_defis_resultats` de la partie 1 sur la base actuelle : elles recréeraient
-- l'ancien enregistrement, devenu inutile. Pour une base neuve, appliquer dans l'ordre :
-- partie 1 (table `jeu_defis` seulement), partie 2, `sql/jeu_defi_effectifs.sql`
-- (parties 1 et 2), puis `sql/jeu_defi_tours.sql`. Enfin `sql/jeu_defi_rejouer.sql` (règle actuelle : arriver à la case 41,
-- tours de table, droits de l'admin).
-- ============================================================================


-- ============================ PARTIE 1 : tables ============================
create table if not exists public.jeu_defis (
  id          uuid primary key default gen_random_uuid(),
  titre       text not null,
  code        text not null,                 -- code du défi, communiqué aux référentes (majuscules)
  debut       date not null,
  fin         date not null,                 -- dernier jour inclus
  graine      integer not null default (floor(random() * 2000000000))::integer,
  creches     text[] not null default '{}',  -- crèches invitées (noms affichés)
  nb_min      integer not null default 2,    -- participants minimum pour que la partie compte
  created_at  timestamptz not null default now(),
  constraint jeu_defis_periode check (fin >= debut)
);
create unique index if not exists jeu_defis_code_idx on public.jeu_defis (upper(code));

create table if not exists public.jeu_defis_resultats (
  id          uuid primary key default gen_random_uuid(),
  defi_id     uuid not null references public.jeu_defis(id) on delete cascade,
  creche      text not null,
  nb_joueurs  integer not null,
  ok          integer not null,              -- bonnes réponses
  total       integer not null,              -- questions posées
  pos         integer not null,              -- case atteinte (0 à 41)
  victoire    boolean not null default false,
  tours       integer not null,
  feuilles    integer not null default 0,
  created_at  timestamptz not null default now(),
  unique (defi_id, creche)
);


-- ================= PARTIE 2 : droits (direction seulement) =================
alter table public.jeu_defis enable row level security;
alter table public.jeu_defis_resultats enable row level security;

drop policy if exists "admin jeu_defis" on public.jeu_defis;
create policy "admin jeu_defis" on public.jeu_defis for all
  using (auth.uid() = 'd1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid)
  with check (auth.uid() = 'd1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid);

drop policy if exists "admin jeu_defis_resultats" on public.jeu_defis_resultats;
create policy "admin jeu_defis_resultats" on public.jeu_defis_resultats for all
  using (auth.uid() = 'd1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid)
  with check (auth.uid() = 'd1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid);

revoke all on public.jeu_defis, public.jeu_defis_resultats from anon;


-- ===== PARTIE 3 : ouvrir un défi avec son code, et enregistrer un résultat =====
-- Le jeu (sans compte) n'accède aux tables que par ces deux fonctions, et il faut le code.
create or replace function public.kk_jeu_defi_ouvrir(p_code text)
returns table(id uuid, titre text, debut date, fin date, graine integer, creches text[], nb_min integer, ouvert boolean)
language sql security definer set search_path = public as $$
  select d.id, d.titre, d.debut, d.fin, d.graine, d.creches, d.nb_min,
         (current_date between d.debut and d.fin)
    from public.jeu_defis d
   where upper(d.code) = upper(trim(p_code));
$$;

create or replace function public.kk_jeu_defi_enregistrer(
  p_code text, p_creche text, p_nb_joueurs int, p_ok int, p_total int,
  p_pos int, p_victoire boolean, p_tours int, p_feuilles int)
returns text
language plpgsql security definer set search_path = public as $$
declare d public.jeu_defis;
begin
  select * into d from public.jeu_defis where upper(code) = upper(trim(p_code));
  if not found then return 'code_inconnu'; end if;
  if current_date < d.debut or current_date > d.fin then return 'hors_periode'; end if;
  if not (p_creche = any (d.creches)) then return 'creche_inconnue'; end if;
  if p_nb_joueurs < d.nb_min then return 'pas_assez_de_joueurs'; end if;
  if p_nb_joueurs > 30 or p_pos < 0 or p_pos > 41 or p_ok < 0 or p_total < 0 or p_ok > p_total
     or p_tours < 0 or p_tours > 16 or p_feuilles < 0 then return 'valeurs_invalides'; end if;
  insert into public.jeu_defis_resultats (defi_id, creche, nb_joueurs, ok, total, pos, victoire, tours, feuilles)
  values (d.id, p_creche, p_nb_joueurs, p_ok, p_total, p_pos, coalesce(p_victoire, false), p_tours, p_feuilles)
  on conflict (defi_id, creche) do nothing;
  if not found then return 'deja_enregistre'; end if;
  return 'ok';
end $$;


-- ===================== PARTIE 4 : classement, et accès =====================
-- Classement : case atteinte, puis % de bonnes réponses, puis moins de tours.
-- Les crèches qui n'ont pas encore joué sont listées sans résultat.
create or replace function public.kk_jeu_defi_classement(p_code text)
returns table(creche text, joue boolean, pos int, victoire boolean, ok int, total int, tours int, nb_joueurs int)
language sql security definer set search_path = public as $$
  select c.creche, (r.id is not null), r.pos, r.victoire, r.ok, r.total, r.tours, r.nb_joueurs
    from public.jeu_defis d
    cross join lateral unnest(d.creches) as c(creche)
    left join public.jeu_defis_resultats r on r.defi_id = d.id and r.creche = c.creche
   where upper(d.code) = upper(trim(p_code))
   order by (r.id is null), r.victoire desc, r.pos desc,
            (r.ok::numeric / nullif(r.total, 0)) desc nulls last, r.tours asc, c.creche;
$$;

revoke all on function public.kk_jeu_defi_ouvrir(text) from public;
revoke all on function public.kk_jeu_defi_enregistrer(text, text, int, int, int, int, boolean, int, int) from public;
revoke all on function public.kk_jeu_defi_classement(text) from public;
grant execute on function public.kk_jeu_defi_ouvrir(text) to anon, authenticated;
grant execute on function public.kk_jeu_defi_enregistrer(text, text, int, int, int, int, boolean, int, int) to anon, authenticated;
grant execute on function public.kk_jeu_defi_classement(text) to anon, authenticated;

-- Exemple de défi (à adapter : crèches, dates, code) :
-- insert into public.jeu_defis (titre, code, debut, fin, creches)
-- values ('Défi de décembre 2026', 'KOALA1', '2026-12-14', '2026-12-31', array['Crèche A','Crèche B','Crèche C']);
