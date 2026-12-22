create table public.items(
  id bigint generated always as identity primary key,
  section text not null, name text not null, description text default '',
  price numeric not null default 0, price2 numeric, image text,
  hidden boolean not null default false, sort int not null default 0);
create table public.info(id int primary key check(id=1), phone text, address text, facebook text, whatsapp text);
create table public.admins(user_id uuid primary key references auth.users on delete cascade);
alter table public.items enable row level security;
alter table public.info enable row level security;
alter table public.admins enable row level security;
create function public.is_admin() returns boolean language sql security definer set search_path='' as
$$ select exists(select 1 from public.admins where user_id=auth.uid()) $$;
create policy read_items on public.items for select using (not hidden or public.is_admin());
create policy admin_items on public.items for all using (public.is_admin()) with check (public.is_admin());
create policy read_info on public.info for select using (true);
create policy admin_info on public.info for all using (public.is_admin()) with check (public.is_admin());
grant select on public.items, public.info to anon, authenticated;
grant insert, update, delete on public.items, public.info to authenticated;
insert into storage.buckets(id,name,public) values('images','images',true);
create policy admin_images on storage.objects for all to authenticated
  using (bucket_id='images' and public.is_admin()) with check (bucket_id='images' and public.is_admin());
