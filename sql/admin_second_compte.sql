-- Second compte administrateur : a.janin@koalakids.fr (a62a59ff-0c23-42a5-8ce8-502399162b1c),
-- en plus de cp1.koalakids@outlook.fr (d1d86385-9b4f-45e0-8feb-9a790da79ef7).
-- À appliquer à la main dans le projet quiz, UNE PARTIE À LA FOIS (l'éditeur s'arrête à la première erreur sans la signaler).
-- Pour retirer un compte, retirer son identifiant de la liste `in (...)` et relancer les trois parties.

-- ===== PARTIE 1 : tables du schéma public =====
alter policy "admin quiz" on public.quiz
  using (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid))
  with check (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
alter policy "admin questions" on public.questions
  using (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid))
  with check (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
alter policy "admin resultats" on public.resultats
  using (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid))
  with check (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
alter policy "admin theme" on public.theme
  using (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid))
  with check (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
alter policy "admin module" on public.module
  using (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid))
  with check (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
alter policy "admin bloc" on public.bloc
  using (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid))
  with check (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
alter policy "admin echanges" on public.echanges
  using (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid))
  with check (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
alter policy "axe_formation_gestion" on public.axe_formation
  using (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid))
  with check (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));

-- ===== PARTIE 2 : jeu =====
alter policy "admin jeu_defis" on public.jeu_defis
  using (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid))
  with check (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
alter policy "admin jeu_defis_tours" on public.jeu_defis_tours
  using (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid))
  with check (auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));

-- ===== PARTIE 3 : fichiers (storage) =====
alter policy "videos admin envoi" on storage.objects
  with check (bucket_id = 'videos-formations' and auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
alter policy "videos admin suppr" on storage.objects
  using (bucket_id = 'videos-formations' and auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
alter policy "videos admin maj" on storage.objects
  using (bucket_id = 'videos-formations' and auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
alter policy "admin depot images" on storage.objects
  with check (bucket_id = 'images-formations' and auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
alter policy "admin suppression images" on storage.objects
  using (bucket_id = 'images-formations' and auth.uid() in ('d1d86385-9b4f-45e0-8feb-9a790da79ef7'::uuid,'a62a59ff-0c23-42a5-8ce8-502399162b1c'::uuid));
