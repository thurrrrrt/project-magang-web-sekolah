-- ============================================================
-- TEI SMKN 1 JABON - FINAL SUPABASE DATABASE SCHEMA
-- Derived from the current frontend TypeScript types,
-- DataContext, AdminPage, API and initialData in the project.
--
-- IMPORTANT:
-- 1. This is a normalized replacement for tei_collections.
-- 2. The existing tei_messages can be replaced by messages below.
-- 3. Backend currently uses SUPABASE_SERVICE_ROLE_KEY, so RLS
--    can remain locked to browser clients.
-- 4. IDs remain TEXT so the current frontend IDs keep working.
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- Utility: updated_at trigger
-- ------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ------------------------------------------------------------
-- 1. Department profile / singleton
-- ------------------------------------------------------------
create table if not exists public.department_info (
  id smallint primary key default 1 check (id = 1),
  name text not null,
  short_name text not null,
  school_name text not null,
  accreditation text not null default '',
  head_of_department text not null default '',
  head_image_url text,
  established_year text not null default '',
  tagline text not null default '',
  description text not null default '',
  vision text not null default '',
  legal_basis text,
  rombel_info text,
  students_count integer not null default 0 check (students_count >= 0),
  teachers_count integer not null default 0 check (teachers_count >= 0),
  labs_count integer not null default 0 check (labs_count >= 0),
  industry_partners_count integer not null default 0 check (industry_partners_count >= 0),
  absorption_rate numeric(5,2) not null default 0 check (absorption_rate >= 0 and absorption_rate <= 100),
  hero_image_url text,
  hero_tagline text,
  hero_title text,
  hero_subtitle text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Department contact information
create table if not exists public.department_contact (
  id smallint primary key default 1 check (id = 1),
  department_id smallint not null default 1 references public.department_info(id) on delete cascade,
  address text not null default '',
  city text not null default '',
  province text not null default '',
  postal_code text not null default '',
  email text not null default '',
  phone text not null default '',
  whatsapp text not null default '',
  instagram text not null default '',
  youtube text not null default '',
  tiktok text not null default '',
  workshop_hours text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(department_id)
);

-- 3-6. Ordered text lists belonging to department_info
create table if not exists public.department_missions (
  id bigserial primary key,
  department_id smallint not null default 1 references public.department_info(id) on delete cascade,
  content text not null,
  sort_order integer not null default 0,
  unique(department_id, sort_order)
);

create table if not exists public.department_goals (
  id bigserial primary key,
  department_id smallint not null default 1 references public.department_info(id) on delete cascade,
  content text not null,
  sort_order integer not null default 0,
  unique(department_id, sort_order)
);

create table if not exists public.department_student_applications (
  id bigserial primary key,
  department_id smallint not null default 1 references public.department_info(id) on delete cascade,
  content text not null,
  sort_order integer not null default 0,
  unique(department_id, sort_order)
);

create table if not exists public.department_graduate_capabilities (
  id bigserial primary key,
  department_id smallint not null default 1 references public.department_info(id) on delete cascade,
  content text not null,
  sort_order integer not null default 0,
  unique(department_id, sort_order)
);

-- ------------------------------------------------------------
-- 7. Head speech
-- ------------------------------------------------------------
create table if not exists public.head_speech (
  id smallint primary key default 1 check (id = 1),
  badge text not null default '',
  title text not null default '',
  greeting_paragraph1 text not null default '',
  greeting_paragraph2 text not null default '',
  focus_area text not null default '',
  certification text not null default '',
  education text not null default '',
  head_name text,
  head_role text,
  head_nip text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 8. Organization structure
-- ------------------------------------------------------------
create table if not exists public.org_members (
  id text primary key,
  level text not null default '',
  role text not null default '',
  name text not null default '',
  note text not null default '',
  color text,
  sort_order integer not null default 0,
  photo text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 9. Teachers
-- ------------------------------------------------------------
create table if not exists public.teachers (
  id text primary key,
  name text not null,
  nip text,
  title text not null default '',
  role text not null default '',
  specialization text not null default '',
  education text not null default '',
  certifications text[] not null default '{}',
  subjects text[] not null default '{}',
  image_url text not null default '',
  quote text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 10. Facilities / laboratories
-- ------------------------------------------------------------
create table if not exists public.facilities (
  id text primary key,
  name text not null,
  category text not null check (category in ('plc','elektronika','robotika','pneumatik','cad','semua')),
  capacity text not null default '',
  description text not null default '',
  equipment text[] not null default '{}',
  image_url text not null default '',
  room_number text not null default '',
  specifications text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 11. Student projects / portfolio
-- ------------------------------------------------------------
create table if not exists public.projects (
  id text primary key,
  title text not null,
  category text not null check (category in ('iot','plc','robotika','hardware','lainnya')),
  year text not null default '',
  students text[] not null default '{}',
  supervisor text not null default '',
  description text not null default '',
  features text[] not null default '{}',
  components text[] not null default '{}',
  image_url text not null default '',
  award text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 12. Activities / gallery / PKL / industrial visits
-- ------------------------------------------------------------
create table if not exists public.activities (
  id text primary key,
  title text not null,
  type text not null check (type in ('pkl','kunjungan_industri','bengkel','kegiatan')),
  date text not null default '',
  location text not null default '',
  description text not null default '',
  image_url text not null default '',
  partner_company text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 13. Achievements
-- ------------------------------------------------------------
create table if not exists public.achievements (
  id text primary key,
  title text not null,
  event text not null default '',
  level text not null check (level in ('Kabupaten','Wilayah Kerja','Provinsi','Nasional','Internasional')),
  year text not null default '',
  winner text not null default '',
  field text not null default '',
  supervisor text,
  mentors text[] not null default '{}',
  certificate_info text,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 14. Alumni
-- ------------------------------------------------------------
create table if not exists public.alumni (
  id text primary key,
  name text not null,
  graduation_year text not null default '',
  current_position text not null default '',
  company_or_campus text not null default '',
  type text not null check (type in ('bekerja','kuliah','wirausaha')),
  testimonial text not null default '',
  image_url text not null default '',
  linkedin text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 15. Industry partners / DUDI
-- ------------------------------------------------------------
create table if not exists public.partners (
  id text primary key,
  name text not null,
  sector text not null default '',
  location text not null default '',
  cooperation_type text[] not null default '{}',
  logo_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 16. Announcements / news
-- ------------------------------------------------------------
create table if not exists public.announcements (
  id text primary key,
  title text not null,
  category text not null check (category in ('Akademik','LKS & Prestasi','PKL / Industri','Uji Kompetensi','Umum')),
  date text not null default '',
  author text not null default '',
  content text not null default '',
  pinned boolean not null default false,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 17. Business units / TEI entrepreneurship
-- ------------------------------------------------------------
create table if not exists public.business_units (
  id text primary key,
  title text not null,
  category text not null check (category in ('produk','jasa','daur_ulang')),
  tagline text not null default '',
  description text not null default '',
  full_details text,
  price_range text not null default '',
  availability text not null check (availability in ('Tersedia','Siap Panggilan','Pre-Order / Custom','Sedia Selalu')),
  image_url text not null default '',
  features text[] not null default '{}',
  specs text[] not null default '{}',
  target_audience text not null default '',
  order_contact text,
  contact_person text,
  whatsapp_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 18. Robotics / achievement spotlight configuration
-- ------------------------------------------------------------
create table if not exists public.spotlight_settings (
  id smallint primary key default 1 check (id = 1),
  robotics_championship_url text,
  contingent_jatim_url text,
  robotics_mentors text[] not null default '{}',
  contingent_mentors text[] not null default '{}',
  robotics_members text[] not null default '{}',
  contingent_members text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 19. Spotlight gallery photos
-- ------------------------------------------------------------
create table if not exists public.spotlight_gallery (
  id text primary key,
  title text not null,
  badge text not null default '',
  badge_color text,
  prize_text text,
  location text,
  description text not null default '',
  photo_url text not null default '',
  team_members text[] not null default '{}',
  mentors text[] not null default '{}',
  banner_text text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 20. Contact messages
-- ------------------------------------------------------------
create table if not exists public.messages (
  id text primary key,
  name text not null,
  email text not null,
  phone text not null default '',
  category text not null check (category in ('Pertanyaan Jurusan','Kerjasama Industri','Info PKL','Legalitas Ijazah','Lainnya')),
  message text not null,
  created_at timestamptz not null default now(),
  status text not null default 'belum_dibaca' check (status in ('belum_dibaca','sudah_dibalas'))
);

-- ------------------------------------------------------------
-- Indexes
-- ------------------------------------------------------------
create index if not exists teachers_name_idx on public.teachers(name);
create index if not exists facilities_category_idx on public.facilities(category);
create index if not exists projects_year_idx on public.projects(year desc);
create index if not exists projects_category_idx on public.projects(category);
create index if not exists activities_date_idx on public.activities(date desc);
create index if not exists achievements_year_idx on public.achievements(year desc);
create index if not exists achievements_level_idx on public.achievements(level);
create index if not exists alumni_graduation_year_idx on public.alumni(graduation_year desc);
create index if not exists announcements_pinned_idx on public.announcements(pinned desc);
create index if not exists announcements_date_idx on public.announcements(date desc);
create index if not exists messages_created_at_idx on public.messages(created_at desc);
create index if not exists spotlight_gallery_order_idx on public.spotlight_gallery(sort_order);

-- ------------------------------------------------------------
-- updated_at triggers
-- ------------------------------------------------------------
do $$
declare
  t text;
begin
  foreach t in array array[
    'department_info','department_contact','head_speech','org_members',
    'teachers','facilities','projects','activities','achievements','alumni',
    'partners','announcements','business_units','spotlight_settings','spotlight_gallery'
  ] loop
    execute format('drop trigger if exists %I_updated_at on public.%I', t, t);
    execute format('create trigger %I_updated_at before update on public.%I for each row execute function public.set_updated_at()', t, t);
  end loop;
end $$;

-- ------------------------------------------------------------
-- Row Level Security
-- Browser access stays locked; Express service_role accesses data.
-- ------------------------------------------------------------
do $$
declare
  t text;
begin
  foreach t in array array[
    'department_info','department_contact','department_missions','department_goals',
    'department_student_applications','department_graduate_capabilities','head_speech',
    'org_members','teachers','facilities','projects','activities','achievements','alumni',
    'partners','announcements','business_units','spotlight_settings','spotlight_gallery','messages'
  ] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

-- No anon/auth policies are created intentionally.
-- The current Express backend uses the service-role key and bypasses RLS.

-- ------------------------------------------------------------
-- Compatibility view: useful while migrating/debugging old code
-- ------------------------------------------------------------
create or replace view public.v_tei_counts as
select
  (select count(*) from public.teachers) as teachers,
  (select count(*) from public.facilities) as facilities,
  (select count(*) from public.projects) as projects,
  (select count(*) from public.activities) as activities,
  (select count(*) from public.achievements) as achievements,
  (select count(*) from public.alumni) as alumni,
  (select count(*) from public.partners) as partners,
  (select count(*) from public.announcements) as announcements,
  (select count(*) from public.business_units) as business_units,
  (select count(*) from public.org_members) as org_members,
  (select count(*) from public.spotlight_gallery) as spotlight_gallery,
  (select count(*) from public.messages) as messages;

-- ============================================================
-- END
-- ============================================================
