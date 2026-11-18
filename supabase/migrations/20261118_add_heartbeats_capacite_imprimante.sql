-- Capacite du rouleau papier de l'imprimante, envoyee par l'agent Memento dans le heartbeat
-- (400 pour une DNP DS620, 700 pour une DS-RX1, ...). Null tant que l'agent n'a pas la
-- version qui la remonte : le dashboard replie alors sur 400.

alter table public.heartbeats
  add column if not exists capacite_imprimante integer;

comment on column public.heartbeats.capacite_imprimante is
  'Nombre de feuilles d''un rouleau plein pour l''imprimante de la borne (null = inconnu, repli dashboard 400)';

notify pgrst, 'reload schema';
