-- TEI SMKN 1 Jabon Portal
-- Backend uses the Supabase service-role key, so browser clients never receive it.
create table if not exists public.tei_collections (
  collection text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create or replace function public.tei_set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists tei_collections_updated_at on public.tei_collections;
create trigger tei_collections_updated_at
before update on public.tei_collections
for each row execute function public.tei_set_updated_at();

create table if not exists public.tei_messages (
  id text primary key,
  name text not null,
  email text not null,
  phone text not null default '',
  category text not null,
  message text not null,
  created_at timestamptz not null default now(),
  status text not null default 'belum_dibaca'
    check (status in ('belum_dibaca','sudah_dibalas'))
);

create index if not exists tei_messages_created_at_idx
on public.tei_messages (created_at desc);

-- Lock browser-side access. The Express backend uses service_role and bypasses RLS.
alter table public.tei_collections enable row level security;
alter table public.tei_messages enable row level security;

comment on table public.tei_collections is
'JSON collections for the TEI SMKN 1 Jabon portal. Managed through the Express backend.';
comment on table public.tei_messages is
'Public contact messages. Managed through the Express backend.';

-- Optional: seed rows are created automatically by the portal after the first admin login.
