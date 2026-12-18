-- Mudah RPH: jadual rekod Rancangan Pengajaran Harian + Row Level Security.
create table if not exists public.rph_records (
  id bigint generated always as identity primary key,
  teacher_id uuid not null references auth.users(id),
  tarikh date not null,
  masa text not null default '',
  subjek text not null check (length(trim(subjek)) between 1 and 100),
  kelas text not null check (length(trim(kelas)) between 1 and 60),
  tajuk text not null check (length(trim(tajuk)) between 1 and 160),
  objektif text not null check (length(trim(objektif)) >= 1),
  aktiviti text not null check (length(trim(aktiviti)) >= 1),
  refleksi text not null default '',
  status text not null default 'Draf' check (status in ('Draf', 'Selesai')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.rph_records enable row level security;

create policy "Teachers can view own RPH"
on public.rph_records for select to authenticated
using ( (select auth.uid()) = teacher_id );

create policy "Teachers can insert own RPH"
on public.rph_records for insert to authenticated
with check ( (select auth.uid()) = teacher_id );

create policy "Teachers can update own RPH"
on public.rph_records for update to authenticated
using ( (select auth.uid()) = teacher_id )
with check ( (select auth.uid()) = teacher_id );

create policy "Teachers can delete own RPH"
on public.rph_records for delete to authenticated
using ( (select auth.uid()) = teacher_id );
