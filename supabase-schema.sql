-- Chạy 1 lần duy nhất trong Supabase SQL Editor để bật:
-- 1) Lượt dùng & Vote thật (style_stats)
-- 2) Thành phẩm làm thật (style_proofs)
-- 3) Hộp thư nhận video phong cách mới người dùng up lên (style_submissions + Storage bucket submitted-videos)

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

create table if not exists public.style_submissions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'video',
  contributor text not null default 'Thành viên',
  description text not null default '',
  video_url text not null,
  file_size_kb integer not null default 0,
  duplicate_check_note text not null default '',
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists idx_style_proofs_style_id on public.style_proofs (style_id, created_at desc);
create index if not exists idx_style_submissions_created on public.style_submissions (created_at desc);

-- Tạo kho lưu video công khai (giới hạn 15MB/file, chỉ nhận video)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('submitted-videos', 'submitted-videos', true, 15728640, array['video/mp4', 'video/quicktime', 'video/webm'])
on conflict (id) do nothing;

-- Quyền đọc/ghi an toàn (chỉ cho đọc & thêm mới, không cho người lạ xóa)
alter table public.style_stats enable row level security;
alter table public.style_proofs enable row level security;
alter table public.style_submissions enable row level security;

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

drop policy if exists "Public read submissions" on public.style_submissions;
create policy "Public read submissions" on public.style_submissions for select using (true);
drop policy if exists "Public insert submissions" on public.style_submissions;
create policy "Public insert submissions" on public.style_submissions for insert with check (true);

drop policy if exists "Public upload submitted videos" on storage.objects;
create policy "Public upload submitted videos" on storage.objects
  for insert with check (bucket_id = 'submitted-videos');

drop policy if exists "Public read submitted videos" on storage.objects;
create policy "Public read submitted videos" on storage.objects
  for select using (bucket_id = 'submitted-videos');
