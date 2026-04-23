-- Printkul Database Schema
-- Run this SQL in your Supabase SQL Editor to create all required tables

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Categories
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  banner_url text,
  icon_url text,
  sort_order int default 0,
  is_active boolean default true,
  seo_title text,
  seo_desc text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Subcategories
create table if not exists subcategories (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete cascade,
  slug text unique not null,
  name text not null,
  description text,
  banner_url text,
  sort_order int default 0,
  is_active boolean default true,
  seo_title text,
  seo_desc text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Products
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  subcategory_id uuid references subcategories(id) on delete cascade,
  slug text unique not null,
  name text not null,
  description text,
  short_desc text,
  base_price numeric(10,2) not null,
  price_note text,
  images text[],
  thumbnail_url text,
  specifications jsonb,
  is_active boolean default true,
  is_featured boolean default false,
  sort_order int default 0,
  seo_title text,
  seo_desc text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Product Variants
create table if not exists product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  name text not null,
  finish text,
  size text,
  quantity int,
  price numeric(10,2) not null,
  is_active boolean default true,
  sort_order int default 0
);

-- Profiles
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text default 'customer',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Site Content
create table if not exists site_content (
  key text primary key,
  value text,
  value_type text default 'text',
  label text,
  section text,
  updated_at timestamptz default now(),
  updated_by uuid references auth.users(id)
);

-- Banners
create table if not exists banners (
  id uuid primary key default gen_random_uuid(),
  title text,
  subtitle text,
  image_url text not null,
  cta_text text,
  cta_url text,
  position text default 'home_hero',
  sort_order int default 0,
  is_active boolean default true,
  starts_at timestamptz,
  ends_at timestamptz
);

-- Deals
create table if not exists deals (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  badge_text text,
  product_id uuid references products(id),
  image_url text,
  is_active boolean default true,
  starts_at timestamptz,
  ends_at timestamptz,
  sort_order int default 0
);

-- FAQs
create table if not exists faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  category text default 'general',
  sort_order int default 0,
  is_active boolean default true
);

-- Enquiries
create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  product_id uuid references products(id),
  variant_id uuid references product_variants(id),
  quantity int,
  customer_name text,
  customer_phone text,
  message text,
  status text default 'initiated',
  created_at timestamptz default now()
);

-- ============================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================

-- Categories: public read, admin write
alter table categories enable row level security;

create policy "public can read active categories"
  on categories for select
  using (is_active = true);

create policy "admin can do everything on categories"
  on categories for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- Subcategories: public read, admin write
alter table subcategories enable row level security;

create policy "public can read active subcategories"
  on subcategories for select
  using (is_active = true);

create policy "admin can do everything on subcategories"
  on subcategories for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- Products: public read, admin write
alter table products enable row level security;

create policy "public can read active products"
  on products for select
  using (is_active = true);

create policy "admin can do everything on products"
  on products for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- Product Variants: public read, admin write
alter table product_variants enable row level security;

create policy "public can read active variants"
  on product_variants for select
  using (is_active = true);

create policy "admin can do everything on variants"
  on product_variants for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- Profiles: users can read all, update own
alter table profiles enable row level security;

create policy "users can view own profile"
  on profiles for select
  using (id = auth.uid());

create policy "users can update own profile"
  on profiles for update
  using (id = auth.uid());

create policy "admin can view all profiles"
  on profiles for select
  using (
    exists (
      select 1 from profiles p2
      where p2.id = auth.uid()
      and p2.role = 'admin'
    )
  );

create policy "admin can update all profiles"
  on profiles for update
  using (
    exists (
      select 1 from profiles p2
      where p2.id = auth.uid()
      and p2.role = 'admin'
    )
  );

-- Site Content: public read, admin write
alter table site_content enable row level security;

create policy "public can read site_content"
  on site_content for select
  using (true);

create policy "admin can do everything on site_content"
  on site_content for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- Banners: public read, admin write
alter table banners enable row level security;

create policy "public can read active banners"
  on banners for select
  using (is_active = true);

create policy "admin can do everything on banners"
  on banners for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- Deals: public read, admin write
alter table deals enable row level security;

create policy "public can read active deals"
  on deals for select
  using (is_active = true);

create policy "admin can do everything on deals"
  on deals for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- FAQs: public read, admin write
alter table faqs enable row level security;

create policy "public can read active faqs"
  on faqs for select
  using (is_active = true);

create policy "admin can do everything on faqs"
  on faqs for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- Enquiries: users can insert/view own, admin can view all
alter table enquiries enable row level security;

create policy "users can insert own enquiry"
  on enquiries for insert
  with check (user_id = auth.uid() or user_id is null);

create policy "users can view own enquiries"
  on enquiries for select
  using (user_id = auth.uid());

create policy "admin can view all enquiries"
  on enquiries for all
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- ============================================
-- TRIGGERS
-- ============================================

-- Auto-create profile on user signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, new.raw_user_meta_data->>'full_name', 'customer');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- ============================================
-- STORAGE BUCKETS
-- ============================================

insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true)
on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('category-banners', 'category-banners', true)
on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('site-assets', 'site-assets', true)
on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('admin-uploads', 'admin-uploads', false)
on conflict (id) do nothing;

-- Storage policies
create policy "public can read product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "public can read category banners"
  on storage.objects for select
  using (bucket_id = 'category-banners');

create policy "public can read site assets"
  on storage.objects for select
  using (bucket_id = 'site-assets');

create policy "admin can upload to admin-uploads"
  on storage.objects for insert
  with check (bucket_id = 'admin-uploads' and exists (
    select 1 from profiles where id = auth.uid() and role = 'admin'
  ));

-- ============================================
-- SEED DATA: Site Content
-- ============================================

insert into site_content (key, value, value_type, label, section) values
  ('whatsapp_number', '919876543210', 'text', 'WhatsApp Number', 'contact'),
  ('contact_phone', '+91 XXXXX XXXXX', 'text', 'Phone Number', 'contact'),
  ('contact_email', 'hello@printkul.in', 'text', 'Email', 'contact'),
  ('contact_address', 'Your address here', 'text', 'Address', 'contact'),
  ('home_hero_title', 'Print Products for Every Business', 'text', 'Hero Title', 'home'),
  ('home_hero_subtitle', 'Order via WhatsApp — fast, simple, no hassle', 'text', 'Hero Subtitle', 'home'),
  ('home_featured_heading', 'Our Most Popular Products', 'text', 'Featured Heading', 'home'),
  ('footer_tagline', 'Quality print products. One WhatsApp away.', 'text', 'Footer Tagline', 'footer'),
  ('footer_about_blurb', 'Printkul is your trusted partner for custom print products in India.', 'text', 'About Blurb', 'footer'),
  ('about_hero_title', 'About Printkul', 'text', 'Hero Title', 'about'),
  ('about_body', '<p>Printkul is your trusted partner for custom print products in India. We specialize in visiting cards, marketing materials, stationery, and more — all available with simple WhatsApp ordering.</p><p>Our mission is to make quality printing accessible to every business, big or small.</p>', 'html', 'Body Content', 'about'),
  ('delivery_info', '7–14 business days, pan-India delivery', 'text', 'Delivery Info', 'delivery'),
  ('gst_note', 'Prices shown are indicative and exclude GST. Final price confirmed on WhatsApp.', 'text', 'GST Note', 'delivery')
on conflict (key) do nothing;

-- ============================================
-- FIRST ADMIN USER
-- ============================================
-- Note: After creating your first user via /register, run this SQL
-- to make them an admin (replace 'YOUR_USER_ID' with their UUID from auth.users):

-- update profiles set role = 'admin' where id = 'YOUR_USER_ID';
