-- RSVP guest list.
-- Public read-only data; managed via Supabase dashboard or SQL editor.

create table public.guests (
  id uuid primary key default gen_random_uuid(),
  role text not null check (
    role in (
      'Bridesmaid',
      'Groomsman',
      'Best Man',
      'Maid of Honor',
      'Guest',
      'Ninang',
      'Ninong'
    )
  ),
  firstname text not null check (length(btrim(firstname)) > 0),
  lastname text not null check (length(btrim(lastname)) > 0),
  seat_count integer not null default 1 check (seat_count between 1 and 10),
  age integer check (age between 1 and 99),
  confirmation_email text,
  rsvped_at timestamptz,
  created_at timestamptz not null default now()
);

create index guests_name_idx
  on public.guests (lastname, firstname, created_at);

alter table public.guests enable row level security;

create policy "Public can read guests"
  on public.guests
  for select
  to anon, authenticated
  using (true);

create policy "Public can mark guests as rsvped"
  on public.guests
  for update
  to anon, authenticated
  using (rsvped_at is null)
  with check (rsvped_at is not null);

grant select on public.guests to anon, authenticated;
grant update (age, confirmation_email, rsvped_at) on public.guests to anon, authenticated;
revoke insert, delete on public.guests from anon, authenticated;

create table public.guest_companions (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid not null references public.guests(id) on delete cascade,
  firstname text not null check (length(btrim(firstname)) > 0),
  lastname text not null check (length(btrim(lastname)) > 0),
  age integer check (age between 1 and 99),
  created_at timestamptz not null default now()
);

create index guest_companions_guest_id_idx
  on public.guest_companions (guest_id, created_at);

alter table public.guest_companions enable row level security;

create policy "Public can add guest companions"
  on public.guest_companions
  for insert
  to anon, authenticated
  with check (
    exists (
      select 1
      from public.guests
      where guests.id = guest_id
        and guests.seat_count > 1
    )
  );

create policy "Public can read guest companions"
  on public.guest_companions
  for select
  to anon, authenticated
  using (true);

grant select, insert on public.guest_companions to anon, authenticated;
revoke update, delete on public.guest_companions from anon, authenticated;

insert into public.guests (role, firstname, lastname, seat_count)
values
  ('Bridesmaid', 'DHENRY JHOYCE', 'ELAMPARO', 1),
  ('Groomsman', 'MARK JEROME', 'BASILIO', 1),
  ('Groomsman', 'KYM', 'VALMOCENA', 1),
  ('Bridesmaid', 'MARIE MICHAELA', 'LISING', 1),
  ('Best Man', 'JULES DIELLEN', 'MERCADO', 1),
  ('Maid of Honor', 'ANGELICA', 'MATIC', 1),
  ('Guest', 'JOHN ANGELO', 'BALATBAT', 1),
  ('Guest', 'JOYCE ANTONETTE', 'DE CLARO', 1),
  ('Guest', 'JOHN MICHAEL', 'LIGTAS', 1),
  ('Guest', 'KURT DAUSON', 'COLLADA', 1),
  ('Guest', 'CHRISTINE JOY', 'CRISTOBAL', 1),
  ('Guest', 'MAE ANTONETTE', 'VALCOS', 1),
  ('Guest', 'RIZIA ANNE', 'ROBLES', 1),
  ('Ninang', 'LEILANIE', 'CRISTOBAL', 2),
  ('Ninang', 'LEONY', 'LAYUG', 2),
  ('Ninong', 'ALFREDO', 'VITANGCOL JR.', 2),
  ('Ninong', 'EDUARDO', 'DELOS SANTOS', 2),
  ('Ninang', 'ESMERALDA', 'BARTOLOME', 1),
  ('Ninang', 'JASMIN', 'BAUTISTA', 1);
