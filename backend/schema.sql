-- TravelMate PostgreSQL / Supabase Schema
-- Ready for deployment in Supabase SQL Editor

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text unique not null,
  role text not null check (role in ('Traveller', 'Local Guide')),
  location text,
  phone text,
  emergency_contact text,
  bio text,
  created_at timestamptz default now()
);

create table if not exists public.destinations (
  id text primary key,
  slug text unique not null,
  name text not null,
  location text not null,
  district text not null,
  category text not null,
  rating numeric(2,1) default 4.5,
  short_description text not null,
  description text not null,
  history_and_culture text,
  best_time_to_visit text,
  latitude double precision not null,
  longitude double precision not null,
  image_url text,
  created_at timestamptz default now()
);

create table if not exists public.guides (
  id text primary key,
  name text not null,
  location text not null,
  district text not null,
  languages text[] not null,
  specialties text[] not null,
  experience_years int default 1,
  rating numeric(2,1) default 4.5,
  short_intro text not null,
  full_bio text,
  avatar_url text,
  created_at timestamptz default now()
);

create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  guide_id text references public.guides(id) on delete cascade,
  traveller_name text not null,
  destination text not null,
  preferred_date date not null,
  people_count int not null default 1,
  message text,
  status text default 'submitted_demo',
  created_at timestamptz default now()
);

create table if not exists public.healthcare_facilities (
  id text primary key,
  facility_type text not null check (facility_type in ('hospital', 'doctor', 'pharmacy')),
  name text not null,
  location text not null,
  district text not null,
  address_or_clinic text not null,
  contact text not null,
  operating_hours text,
  services text[],
  latitude double precision,
  longitude double precision,
  is_demo_data boolean default true
);

create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_role text default 'Traveller',
  location text not null,
  title text not null,
  content text not null,
  image_url text,
  likes_count int default 0,
  created_at timestamptz default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('destination', 'guide')),
  target_id text not null,
  author_name text not null,
  rating int not null check (rating between 1 and 5),
  title text,
  comment text not null,
  created_at timestamptz default now()
);
