-- ============================================================
-- LA PREVIA  ·  el juego para ingresantes 2027 (`previa/`)
--
-- Tres tablas y cinco funciones. No toca `ingresantes`.
--
--   previa_config    una sola fila: el interruptor del premio (apagado
--                    de entrada) y los datos del cupón. Los edita el
--                    equipo desde el panel, sección «La Previa».
--   previa_cupones   un cupón por marca de teléfono. La lee solo el
--                    equipo; nadie la escribe directo.
--   previa_numeros   contadores por día, sin un solo dato de nadie:
--                    partidas empezadas y terminadas, y por pregunta
--                    cuántas veces salió y cuántas se falló.
--
-- LO QUE EL PREMIO NO PUEDE GARANTIZAR. Las preguntas viven en el
-- teléfono (para poder editarlas en un archivo), así que la base no
-- puede saber si se jugó: quien sepa programar puede pedir el cupón
-- sin jugar, y borrando los datos del navegador se saca otro. Lo
-- acotan el máximo de cupones, el freno por minuto y que se usa en
-- persona, en la caja.
--
-- Cómo se corre:
--   supabase.com -> proyecto -> SQL Editor -> New query -> pegar -> Run
-- Se puede correr más de una vez sin romper nada.
-- ============================================================


-- ------------------------------------------------------------
-- 1. LAS TABLAS
-- ------------------------------------------------------------
create table if not exists public.previa_config (
  id            int     primary key default 1 check (id = 1),
  premio_activo boolean not null default false,
  incluye       text    check (char_length(incluye) <= 200),
  minimo        text    check (char_length(minimo) <= 100),
  dias_horarios text    check (char_length(dias_horarios) <= 200),
  vence         date,
  maximo        int     check (maximo >= 0),
  -- Un cupón sin vencimiento no se puede mostrar: sin fecha no se prende.
  constraint previa_premio_con_fecha check (not premio_activo or vence is not null)
);
insert into public.previa_config (id) values (1) on conflict (id) do nothing;

create table if not exists public.previa_cupones (
  codigo    text        primary key,
  marca     text        not null unique check (marca ~ '^[0-9a-f]{32}$'),
  creado_at timestamptz not null default now(),
  vence     date        not null,
  usado_at  timestamptz
);
create index if not exists previa_cupones_creado_idx on public.previa_cupones (creado_at);

create table if not exists public.previa_numeros (
  dia     date not null,
  que     text not null check (que ~ '^(empezada|terminada|(salio|fallo):[a-z0-9_-]{1,20})$'),
  cuantos int  not null default 0,
  primary key (dia, que)
);

alter table public.previa_config  enable row level security;
alter table public.previa_cupones enable row level security;
alter table public.previa_numeros enable row level security;

revoke all on public.previa_config, public.previa_cupones, public.previa_numeros from anon, authenticated;
grant select, update on public.previa_config  to authenticated;
grant select         on public.previa_cupones to authenticated;
grant select         on public.previa_numeros to authenticated;

drop policy if exists "previa config la ve el equipo" on public.previa_config;
create policy "previa config la ve el equipo" on public.previa_config
  for select to authenticated using ((select public.es_equipo()));

drop policy if exists "previa config la edita el equipo" on public.previa_config;
create policy "previa config la edita el equipo" on public.previa_config
  for update to authenticated
  using ((select public.es_equipo())) with check ((select public.es_equipo()));

drop policy if exists "previa cupones los ve el equipo" on public.previa_cupones;
create policy "previa cupones los ve el equipo" on public.previa_cupones
  for select to authenticated using ((select public.es_equipo()));

drop policy if exists "previa numeros los ve el equipo" on public.previa_numeros;
create policy "previa numeros los ve el equipo" on public.previa_numeros
  for select to authenticated using ((select public.es_equipo()));


-- ------------------------------------------------------------
-- 2. LO QUE PUEDE PEDIR EL TELÉFONO
-- ------------------------------------------------------------

-- Cómo está el premio. Apagado, no cuenta nada más.
create or replace function public.previa_premio() returns jsonb
language plpgsql stable security definer set search_path = public as $fn$
declare
  c public.previa_config;
  v_hoy date := (now() at time zone 'America/Argentina/Buenos_Aires')::date;
begin
  select * into c from public.previa_config where id = 1;
  if c.premio_activo is not true or c.vence < v_hoy then
    return jsonb_build_object('activo', false);
  end if;
  return jsonb_build_object('activo', true,
    'incluye', c.incluye, 'minimo', c.minimo,
    'dias_horarios', c.dias_horarios, 'vence', c.vence,
    'agotado', c.maximo is not null
               and (select count(*) from public.previa_cupones) >= c.maximo);
end;
$fn$;

-- Un cupón como lo ve la pantalla.
create or replace function public.previa_cupon_json(q public.previa_cupones) returns jsonb
language sql stable security definer set search_path = public as $fn$
  select jsonb_build_object('codigo', q.codigo, 'vence', q.vence, 'usado_at', q.usado_at,
    'vencido', q.vence < (now() at time zone 'America/Argentina/Buenos_Aires')::date,
    'incluye', c.incluye, 'minimo', c.minimo, 'dias_horarios', c.dias_horarios)
  from public.previa_config c where c.id = 1
$fn$;

create or replace function public.previa_mi_cupon(p_marca text) returns jsonb
language plpgsql stable security definer set search_path = public as $fn$
declare
  q public.previa_cupones;
begin
  select * into q from public.previa_cupones where marca = p_marca;
  if not found then return null; end if;
  return public.previa_cupon_json(q);
end;
$fn$;

-- Ganar. Si el teléfono ya tiene uno, devuelve ese mismo.
create or replace function public.previa_ganar(p_marca text) returns jsonb
language plpgsql security definer set search_path = public as $fn$
declare
  c public.previa_config;
  q public.previa_cupones;
  v_hoy date := (now() at time zone 'America/Argentina/Buenos_Aires')::date;
  v_codigo text;
begin
  if p_marca is null or p_marca !~ '^[0-9a-f]{32}$' then
    raise exception 'marca inválida';
  end if;
  -- De a uno, para que el máximo no se pase con dos pedidos a la vez.
  perform pg_advisory_xact_lock(hashtext('previa_ganar'));

  select * into q from public.previa_cupones where marca = p_marca;
  if found then return public.previa_cupon_json(q); end if;

  select * into c from public.previa_config where id = 1;
  if c.premio_activo is not true or c.vence < v_hoy then
    raise exception 'el premio no está activo';
  end if;
  if c.maximo is not null and (select count(*) from public.previa_cupones) >= c.maximo then
    raise exception 'no quedan cupones';
  end if;
  if (select count(*) from public.previa_cupones
       where creado_at > now() - interval '1 minute') >= 30 then
    raise exception 'Llegaron demasiadas juntas.' using errcode = '54000';
  end if;

  loop
    v_codigo := 'LP-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
    exit when not exists (select 1 from public.previa_cupones where codigo = v_codigo);
  end loop;

  insert into public.previa_cupones (codigo, marca, vence)
  values (v_codigo, p_marca, c.vence) returning * into q;
  return public.previa_cupon_json(q);
end;
$fn$;

-- «Usar ahora», en la caja. Una sola vez: el `usado_at is null` del
-- update es lo que impide el segundo uso, aun con dos toques juntos.
create or replace function public.previa_usar(p_marca text) returns jsonb
language plpgsql security definer set search_path = public as $fn$
declare
  q public.previa_cupones;
  v_hoy date := (now() at time zone 'America/Argentina/Buenos_Aires')::date;
begin
  update public.previa_cupones set usado_at = now()
   where marca = p_marca and usado_at is null and vence >= v_hoy
   returning * into q;
  if found then return public.previa_cupon_json(q); end if;

  select * into q from public.previa_cupones where marca = p_marca;
  if not found then raise exception 'no hay cupón'; end if;
  if q.usado_at is not null then raise exception 'el cupón ya se usó'; end if;
  raise exception 'el cupón venció';
end;
$fn$;

-- Los contadores. Recibe nombres de cosas que pasaron, nunca quién.
create or replace function public.previa_anotar(p_que text[]) returns void
language plpgsql security definer set search_path = public as $fn$
begin
  if p_que is null or cardinality(p_que) > 25 then return; end if;
  insert into public.previa_numeros as n (dia, que, cuantos)
  select (now() at time zone 'America/Argentina/Buenos_Aires')::date, x, 1
    from (select distinct unnest(p_que) as x) t
   where x ~ '^(empezada|terminada|(salio|fallo):[a-z0-9_-]{1,20})$'
  on conflict (dia, que) do update set cuantos = n.cuantos + 1;
end;
$fn$;

revoke all on function public.previa_premio()                          from public, anon, authenticated;
revoke all on function public.previa_cupon_json(public.previa_cupones) from public, anon, authenticated;
revoke all on function public.previa_mi_cupon(text)                    from public, anon, authenticated;
revoke all on function public.previa_ganar(text)                       from public, anon, authenticated;
revoke all on function public.previa_usar(text)                        from public, anon, authenticated;
revoke all on function public.previa_anotar(text[])                    from public, anon, authenticated;
grant execute on function public.previa_premio()       to anon, authenticated;
grant execute on function public.previa_mi_cupon(text) to anon, authenticated;
grant execute on function public.previa_ganar(text)    to anon, authenticated;
grant execute on function public.previa_usar(text)     to anon, authenticated;
grant execute on function public.previa_anotar(text[]) to anon, authenticated;
