-- ============================================================
-- LOS LINKS DE LOS GRUPOS DE INGRESANTES
--
-- Lo decidido el 31/12/2026 (Máximo): sin formulario. En `ingreso/`
-- se tocan tres pasos (carrera, por dónde vas, entrar) y el último
-- botón abre el grupo de WhatsApp de la carrera. Los links se cargan
-- en el panel, solapa «Ingresantes».
--
-- LOS LINKS SON PÚBLICOS: cualquiera que abra la app los puede usar.
-- Si entra gente de más, en WhatsApp se activa «aprobar participantes»
-- o se cambia el link y se pega el nuevo en el panel.
--
-- Cómo se corre:
--   supabase.com -> proyecto -> SQL Editor -> New query -> pegar -> Run
-- Se puede correr más de una vez sin romper nada.
-- ============================================================

create table if not exists public.grupos_whatsapp (
  carrera        text primary key check (carrera in ('ts', 'tgcr', 'fono', 'nose')),
  link           text not null
                 check (link ~ '^https://chat\.whatsapp\.com/[A-Za-z0-9_-]+(\?[A-Za-z0-9_=&.-]*)?$'),
  actualizado_at timestamptz not null default now()
);

alter table public.grupos_whatsapp enable row level security;

revoke all on public.grupos_whatsapp from anon, authenticated;
grant select on public.grupos_whatsapp to anon, authenticated;
grant insert, update, delete on public.grupos_whatsapp to authenticated;

drop policy if exists "grupos los lee cualquiera" on public.grupos_whatsapp;
create policy "grupos los lee cualquiera"
  on public.grupos_whatsapp for select to anon, authenticated using (true);

drop policy if exists "grupos los maneja el equipo" on public.grupos_whatsapp;
create policy "grupos los maneja el equipo"
  on public.grupos_whatsapp for all to authenticated
  using ((select public.es_equipo())) with check ((select public.es_equipo()));
