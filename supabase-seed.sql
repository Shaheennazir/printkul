-- Printkul Seed Data
-- Run this SQL in your Supabase SQL Editor to populate initial data

-- ============================================
-- CATEGORIES
-- ============================================
insert into categories (slug, name, description, banner_url, icon_url, sort_order, is_active) values
  ('visiting-cards', 'Visiting Cards', 'Premium visiting cards for every business — classic, premium, and specialty finishes', 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80', null, 1, true),
  ('signs-marketing', 'Signs & Marketing', 'Flyers, brochures, banners, and posters to promote your business', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', null, 2, true),
  ('stationery', 'Stationery', 'Letterheads, stamps, notebooks, and professional stationery', 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800&q=80', null, 3, true),
  ('labels-stickers', 'Labels & Stickers', 'Product labels, custom stickers, and packaging materials', 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800&q=80', null, 4, true),
  ('clothing-bags', 'Clothing & Bags', 'Printed t-shirts, caps, tote bags, and custom apparel', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80', null, 5, true),
  ('photo-gifts', 'Photo Gifts', 'Custom mugs, photo albums, canvas prints, and calendars', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80', null, 6, true);

-- ============================================
-- SUBCATEGORIES
-- ============================================
insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'standard', 'Standard Visiting Cards', 'Classic matte and glossy finishes', 1, true
from categories c where c.slug = 'visiting-cards';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'glossy', 'Glossy Finish', 'Premium glossy laminated cards', 2, true
from categories c where c.slug = 'visiting-cards';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'matte', 'Matte Finish', 'Elegant matte soft-touch cards', 3, true
from categories c where c.slug = 'visiting-cards';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'spot-uv', 'Spot UV', 'Spot UV business cards with striking contrast', 4, true
from categories c where c.slug = 'visiting-cards';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'raised-foil', 'Raised Foil', 'Luxurious raised gold foil cards', 5, true
from categories c where c.slug = 'visiting-cards';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'flyers', 'Flyers', 'Single and multi-page flyers', 1, true
from categories c where c.slug = 'signs-marketing';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'brochures', 'Brochures', 'Tri-fold and bi-fold brochures', 2, true
from categories c where c.slug = 'signs-marketing';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'banners', 'Banners & Posters', 'Large format banners and posters', 3, true
from categories c where c.slug = 'signs-marketing';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'letterheads', 'Letterheads', 'Professional letterheads', 1, true
from categories c where c.slug = 'stationery';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'stamps', 'Stamps', 'Custom rubber stamps', 2, true
from categories c where c.slug = 'stationery';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'notebooks', 'Notebooks & Diaries', 'Branded notebooks and diaries', 3, true
from categories c where c.slug = 'stationery';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'product-labels', 'Product Labels', 'Labels for products and packaging', 1, true
from categories c where c.slug = 'labels-stickers';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'custom-stickers', 'Custom Stickers', 'Die-cut stickers in any shape', 2, true
from categories c where c.slug = 'labels-stickers';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 't-shirts', 'Printed T-Shirts', 'Custom printed t-shirts', 1, true
from categories c where c.slug = 'clothing-bags';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'tote-bags', 'Tote Bags', 'Custom printed tote bags', 2, true
from categories c where c.slug = 'clothing-bags';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'mugs', 'Custom Mugs', 'Photo mugs and custom mugs', 1, true
from categories c where c.slug = 'photo-gifts';

insert into subcategories (category_id, slug, name, description, sort_order, is_active)
select c.id, 'calendars', 'Calendars', 'Wall calendars and desk calendars', 2, true
from categories c where c.slug = 'photo-gifts';

-- ============================================
-- PRODUCTS (Featured items)
-- ============================================
insert into products (subcategory_id, slug, name, short_desc, description, base_price, price_note, thumbnail_url, is_active, is_featured, sort_order)
select s.id, 'standard-matte-visiting-cards', 'Standard Matte Visiting Cards', 'Classic matte finish perfect for everyday business use', 'Premium quality matte finish visiting cards. Made from 350gsm art paper with a soft-touch matte coating that gives a sophisticated look and feel. Perfect for everyday business use.', 350, 'per 100 pcs', 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80', true, true, 1
from subcategories s where s.slug = 'standard';

insert into products (subcategory_id, slug, name, short_desc, description, base_price, price_note, thumbnail_url, is_active, is_featured, sort_order)
select s.id, 'glossy-laminated-visiting-cards', 'Glossy Laminated Visiting Cards', 'Premium glossy laminated finish for a polished look', 'Premium glossy laminated visiting cards with a high-shine finish that makes your brand stand out. 400gsm board with full-gloss lamination for durability.', 450, 'per 100 pcs', 'https://images.unsplash.com/photo-1594899754513-6fb1c3d3e0e7?w=600&q=80', true, true, 2
from subcategories s where s.slug = 'glossy';

insert into products (subcategory_id, slug, name, short_desc, description, base_price, price_note, thumbnail_url, is_active, is_featured, sort_order)
select s.id, 'spot-uv-business-cards', 'Spot UV Business Cards', 'Striking spot UV finish with tactile contrast', 'Make a lasting impression with spot UV business cards. Features a matte background with glossy UV coating on logo or design elements, creating beautiful contrast.', 550, 'per 100 pcs', 'https://images.unsplash.com/photo-1589829545856-d6d603d7d1ee?w=600&q=80', true, true, 3
from subcategories s where s.slug = 'spot-uv';

insert into products (subcategory_id, slug, name, short_desc, description, base_price, price_note, thumbnail_url, is_active, is_featured, sort_order)
select s.id, 'raised-foil-gold-cards', 'Raised Gold Foil Cards', 'Luxurious raised gold foil for premium brands', 'Create a luxurious first impression with raised gold foil business cards. Features a beautiful raised gold foil effect that adds dimension and elegance.', 850, 'per 100 pcs', 'https://images.unsplash.com/photo-1609899464726-209befacd200?w=600&q=80', true, true, 4
from subcategories s where s.slug = 'raised-foil';

insert into products (subcategory_id, slug, name, short_desc, description, base_price, price_note, thumbnail_url, is_active, is_featured, sort_order)
select s.id, 'a4-flyers', 'A4 Flyers', 'High-quality A4 flyers for promotions', 'Premium quality A4 flyers printed on 170gsm art paper. Perfect for promotions, events, and marketing campaigns. Full color digital printing.', 599, 'per 250 pcs', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', true, true, 5
from subcategories s where s.slug = 'flyers';

insert into products (subcategory_id, slug, name, short_desc, description, base_price, price_note, thumbnail_url, is_active, is_featured, sort_order)
select s.id, 'tri-fold-brochures', 'Tri-Fold Brochures', 'Elegant tri-fold brochures for presentations', 'Professional tri-fold brochures printed on premium paper. Perfect for product presentations, services介绍, and marketing materials. Available in multiple paper weights.', 899, 'per 100 pcs', 'https://images.unsplash.com/photo-1531973576164-7125cadfd5e0?w=600&q=80', true, true, 6
from subcategories s where s.slug = 'brochures';

insert into products (subcategory_id, slug, name, short_desc, description, base_price, price_note, thumbnail_url, is_active, is_featured, sort_order)
select s.id, 'roll-up-banners', 'Roll-Up Banners', 'Compact roll-up banners for events', 'Premium roll-up banners with aluminum stand. Perfect for trade shows, exhibitions, and events. Comes with a carrying case. Full color digital printing.', 2499, 'per banner', 'https://images.unsplash.com/photo-1864587248277-de9dc87c4b9b?w=600&q=80', true, true, 7
from subcategories s where s.slug = 'banners';

insert into products (subcategory_id, slug, name, short_desc, description, base_price, price_note, thumbnail_url, is_active, is_featured, sort_order)
select s.id, 'custom-stickers-sheet', 'Custom Sticker Sheets', 'Die-cut stickers in any shape', 'High-quality custom sticker sheets. Choose from glossy or matte finish. Perfect for product labels, promotional stickers, or brand stickers. No minimum quantity.', 399, 'per 100 stickers', 'https://images.unsplash.com/photo-1618786053697-21c4f5d8b63e?w=600&q=80', true, true, 8
from subcategories s where s.slug = 'custom-stickers';

-- ============================================
-- BANNERS
-- ============================================
insert into banners (title, subtitle, image_url, cta_text, cta_url, position, sort_order, is_active, starts_at, ends_at) values
  ('Premium Business Cards', 'Make a lasting impression with our premium quality visiting cards. Starting at just ₹350', 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1600&q=80', 'Browse Collection', '/visiting-cards', 'home_hero', 1, true, '2026-01-01', '2026-12-31'),
  ('Marketing Materials', 'Flyers, brochures, and banners for your next campaign', 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&q=80', 'View Offers', '/signs-marketing', 'home_hero', 2, true, '2026-01-01', '2026-12-31'),
  ('Custom Apparel', 'Promote your brand with custom printed t-shirts and bags', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1600&q=80', 'Explore', '/clothing-bags', 'home_hero', 3, true, '2026-01-01', '2026-12-31');

-- ============================================
-- DEALS
-- ============================================
insert into deals (title, description, badge_text, image_url, is_active, starts_at, ends_at, sort_order)
select 'Up to 30% Off on Visiting Cards', 'Order 500+ quantity and get 30% off on all visiting cards', '30% OFF', 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80', true, '2026-01-01', '2026-12-31', 1
where exists (select 1 from products where slug = 'standard-matte-visiting-cards');

insert into deals (title, description, badge_text, image_url, is_active, starts_at, ends_at, sort_order)
select 'Free Shipping on Orders Above ₹999', 'Get free delivery on all orders above ₹999. Pan-India delivery.', 'FREE DELIVERY', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', true, '2026-01-01', '2026-12-31', 2;

insert into deals (title, description, badge_text, image_url, is_active, starts_at, ends_at, sort_order)
select 'Bulk Orders: Extra 15% Discount', 'Order 1000+ quantity and get extra 15% discount on any product', 'BULK OFF', 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80', true, '2026-01-01', '2026-12-31', 3;

-- ============================================
-- FAQs
-- ============================================
insert into faqs (question, answer, category, sort_order, is_active) values
  ('What is the minimum order quantity?', 'We have no strict minimum order quantity for most products. You can order as low as 1 piece for many items. For visiting cards, our minimum is 100 pieces.', 'ordering', 1, true),
  ('How long does delivery take?', 'Standard delivery takes 7-14 business days across India. Express delivery (3-5 days) is available at additional cost for most locations.', 'delivery', 2, true),
  ('What payment methods do you accept?', 'We accept payments via WhatsApp after order confirmation. You can pay through UPI, bank transfer, or cash on delivery (select locations).', 'ordering', 3, true),
  ('Can I get a sample before bulk order?', 'Yes, we offer sample kits for most products. Contact us on WhatsApp to request a sample kit with shipping charges applicable.', 'ordering', 4, true),
  ('Are the colors in print accurate?', 'We use professional color management and high-quality printing to ensure accurate colors. However, colors may vary slightly from digital screen representations due to different color profiles.', 'products', 5, true),
  ('Do you offer designing services?', 'We can provide basic layout adjustments at additional cost. However, we recommend having your artwork ready in print-ready format (CMYK, 300 DPI).', 'products', 6, true);

-- ============================================
-- SITE CONTENT (Additional)
-- ============================================
insert into site_content (key, value, value_type, label, section) values
  ('home_trust_title', 'Why Choose Printkul?', 'text', 'Trust Section Title', 'home'),
  ('home_trust_subtitle', 'Trusted by 10,000+ businesses across India', 'text', 'Trust Section Subtitle', 'home'),
  ('home_products_title', 'Our Most Popular Products', 'text', 'Products Section Title', 'home'),
  ('home_products_subtitle', 'Quality print products trusted by thousands of businesses', 'text', 'Products Section Subtitle', 'home'),
  ('home_deals_title', 'Hot Deals', 'text', 'Deals Section Title', 'home'),
  ('home_deals_subtitle', 'Limited time offers and special discounts', 'text', 'Deals Section Subtitle', 'home')
on conflict (key) do nothing;