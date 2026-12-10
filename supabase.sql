create table boards (id uuid primary key default gen_random_uuid(), nombre text, resumen text, items jsonb not null default '[]', created_at timestamptz default now());
alter table boards enable row level security;
create policy "public insert" on boards for insert to anon with check (true);
create policy "public read" on boards for select to anon using (true);
