-- Fix RLS infinite recursion by using security definer functions
-- Run this SQL in your Supabase SQL Editor

-- Drop the problematic policies
drop policy if exists "admin can view all profiles" on profiles;
drop policy if exists "admin can update all profiles" on profiles;

-- Create a security definer function to check admin role
create or replace function is_admin()
returns boolean as $$
begin
  return exists (
    select 1 from profiles
    where id = auth.uid()
    and role = 'admin'
  );
end;
$$ language plpgsql security definer;

-- Create admin policies using the security definer function
create policy "admin can view all profiles"
  on profiles for select
  using (auth.uid() = id or is_admin());

create policy "admin can update all profiles"
  on profiles for update
  using (auth.uid() = id or is_admin());

-- Similarly fix other tables that reference profiles in their admin checks

-- Categories - Public read access
drop policy if exists "public can view active categories" on categories;
drop policy if exists "admin can do everything on categories" on categories;
create policy "public can view active categories"
  on categories for select
  using (is_active = true);
create policy "admin can do everything on categories"
  on categories for all
  using (is_admin());

-- Subcategories - Public read access
drop policy if exists "public can view active subcategories" on subcategories;
drop policy if exists "admin can do everything on subcategories" on subcategories;
create policy "public can view active subcategories"
  on subcategories for select
  using (is_active = true);
create policy "admin can do everything on subcategories"
  on subcategories for all
  using (is_admin());

-- Products - Public read access for browsing
drop policy if exists "public can view active products" on products;
drop policy if exists "admin can do everything on products" on products;
create policy "public can view active products"
  on products for select
  using (is_active = true);
create policy "admin can do everything on products"
  on products for all
  using (is_admin());

-- Product Variants - Public read access (variants belong to products)
drop policy if exists "public can view variants" on product_variants;
drop policy if exists "admin can do everything on variants" on product_variants;
create policy "public can view variants"
  on product_variants for select
  using (true);
create policy "admin can do everything on variants"
  on product_variants for all
  using (is_admin());

-- Site Content - Public read access
drop policy if exists "public can view site_content" on site_content;
drop policy if exists "admin can do everything on site_content" on site_content;
create policy "public can view site_content"
  on site_content for select
  using (true);
create policy "admin can do everything on site_content"
  on site_content for all
  using (is_admin());

-- Banners - Public read access
drop policy if exists "public can view active banners" on banners;
drop policy if exists "admin can do everything on banners" on banners;
create policy "public can view active banners"
  on banners for select
  using (is_active = true);
create policy "admin can do everything on banners"
  on banners for all
  using (is_admin());

-- Deals - Public read access
drop policy if exists "public can view active deals" on deals;
drop policy if exists "admin can do everything on deals" on deals;
create policy "public can view active deals"
  on deals for select
  using (is_active = true);
create policy "admin can do everything on deals"
  on deals for all
  using (is_admin());

-- FAQs - Public read access
drop policy if exists "public can view active faqs" on faqs;
drop policy if exists "admin can do everything on faqs" on faqs;
create policy "public can view active faqs"
  on faqs for select
  using (is_active = true);
create policy "admin can do everything on faqs"
  on faqs for all
  using (is_admin());

-- Enquiries - Admin only (no public access)
drop policy if exists "public can submit enquiries" on enquiries;
drop policy if exists "admin can view all enquiries" on enquiries;
create policy "admin can view all enquiries"
  on enquiries for all
  using (is_admin());

-- Verify the fix
-- This should now return categories without error
-- select * from categories limit 1;
