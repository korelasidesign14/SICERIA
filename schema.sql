-- ============================================================
-- SI CERIA P2P 2026 — Skema Database (Supabase / PostgreSQL)
-- Jalankan seluruh isi file ini di: Supabase Dashboard > SQL Editor > New query
-- ============================================================

create extension if not exists "pgcrypto";

create table if not exists capaian (
  id            uuid primary key default gen_random_uuid(),
  program       text not null check (program in ('hiv','tbc','dm','hipertensi','usia_produktif','keswa')),
  indikator     text not null,
  bulan         int  not null check (bulan between 1 and 12),
  tahun         int  not null default 2026,
  numerator     numeric not null default 0,
  denominator   numeric,
  petugas_id    uuid references auth.users(id),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  unique (program, indikator, bulan, tahun)
);

-- Aktifkan Row Level Security
alter table capaian enable row level security;

-- Semua petugas yang sudah login (authenticated) boleh membaca semua data
create policy "authenticated_select" on capaian
  for select
  to authenticated
  using (true);

-- Semua petugas yang sudah login boleh menambah/menyunting data
-- (cocok untuk 1 puskesmas dengan beberapa petugas P2P yang saling percaya).
-- Jika perlu dibatasi hanya boleh mengubah entri milik sendiri, ganti
-- kondisi di bawah menjadi: petugas_id = auth.uid()
create policy "authenticated_insert" on capaian
  for insert
  to authenticated
  with check (true);

create policy "authenticated_update" on capaian
  for update
  to authenticated
  using (true)
  with check (true);

-- ============================================================
-- Membuat akun petugas dilakukan lewat:
-- Supabase Dashboard > Authentication > Users > Add user
-- (isi email + password petugas secara manual, tanpa perlu verifikasi email)
-- ============================================================
