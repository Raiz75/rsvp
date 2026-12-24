-- Entourage + RSVP guest list (single table).
-- Public read-only data; managed via Supabase dashboard or SQL editor.

create table public.entourage_members (
  id uuid primary key default gen_random_uuid(),
  group_name text not null check (group_name in ('Bridesmaids', 'Groomsmen')),
  name text not null check (length(btrim(name)) > 0),
  seats integer not null default 1 check (seats between 1 and 10),
  sort_order integer not null default 0,
  rsvped_at timestamptz,
  created_at timestamptz not null default now()
);

create index entourage_members_group_sort_idx
  on public.entourage_members (group_name, sort_order, created_at);

alter table public.entourage_members enable row level security;

create policy "Public can read entourage members"
  on public.entourage_members
  for select
  to anon, authenticated
  using (true);

create policy "Public can mark entourage members as rsvped"
  on public.entourage_members
  for update
  to anon, authenticated
  using (rsvped_at is null)
  with check (rsvped_at is not null);

grant select on public.entourage_members to anon, authenticated;
grant update (rsvped_at) on public.entourage_members to anon, authenticated;
revoke insert, delete on public.entourage_members from anon, authenticated;

insert into public.entourage_members (group_name, name, seats, sort_order)
values
  ('Bridesmaids', 'Bea Santos', 1, 1),
  ('Bridesmaids', 'Camille Reyes', 1, 2),
  ('Bridesmaids', 'Dana Villanueva', 1, 3),
  ('Bridesmaids', 'Erika Cruz', 1, 4),
  ('Bridesmaids', 'Faith Mendoza', 1, 5),
  ('Bridesmaids', 'Gia Bautista', 1, 6),
  ('Bridesmaids', 'Hannah Lim', 1, 7),
  ('Bridesmaids', 'Isabel Navarro', 1, 8),
  ('Bridesmaids', 'Jasmine Torres', 1, 9),
  ('Bridesmaids', 'Kaye Domingo', 1, 10),
  ('Groomsmen', 'Marco Dela Cruz', 1, 1),
  ('Groomsmen', 'Nathan Garcia', 1, 2),
  ('Groomsmen', 'Paolo Ramos', 1, 3),
  ('Groomsmen', 'Quincy Aquino', 1, 4),
  ('Groomsmen', 'Rafael Flores', 1, 5),
  ('Groomsmen', 'Sam Castillo', 1, 6),
  ('Groomsmen', 'Tomas Herrera', 1, 7),
  ('Groomsmen', 'Victor Tan', 1, 8),
  ('Groomsmen', 'Wesley Ong', 1, 9),
  ('Groomsmen', 'Zach Mercado', 1, 10);
