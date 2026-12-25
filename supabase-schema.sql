-- Chạy 1 lần duy nhất trong Supabase SQL Editor để bật chế độ Nền Tảng Sống cho toàn bộ người dùng

create table if not exists public.style_stats (
  style_id text primary key,
  uses_count integer not null default 0,
  upvotes integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.style_proofs (
  id uuid primary key default gen_random_uuid(),
  style_id text not null,
  author text not null default 'Thành viên',
  tool_used text not null default 'AI',
  media_url text not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_style_proofs_style_id on public.style_proofs (style_id, created_at desc);

-- Bật quyền đọc/ghi công khai an toàn (chỉ cho phép đọc & thêm mới, không cho xóa bậy)
alter table public.style_stats enable row level security;
alter table public.style_proofs enable row level security;

drop policy if exists "Public read stats" on public.style_stats;
create policy "Public read stats" on public.style_stats for select using (true);

drop policy if exists "Public insert stats" on public.style_stats;
create policy "Public insert stats" on public.style_stats for insert with check (true);

drop policy if exists "Public update stats" on public.style_stats;
create policy "Public update stats" on public.style_stats for update using (true);

drop policy if exists "Public read proofs" on public.style_proofs;
create policy "Public read proofs" on public.style_proofs for select using (true);

drop policy if exists "Public insert proofs" on public.style_proofs;
create policy "Public insert proofs" on public.style_proofs for insert with check (true);
