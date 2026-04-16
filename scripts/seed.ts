// Seed script for ShopNest — populates Supabase with demo data
// Usage: npx tsx scripts/seed.ts

import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey)

const categories = [
  { name: 'Electronics', slug: 'electronics', description: 'Gadgets, devices, and tech accessories', image_url: '/images/categories/electronics.jpg', sort_order: 1 },
  { name: 'Clothing', slug: 'clothing', description: 'Fashion and apparel for everyone', image_url: '/images/categories/clothing.jpg', sort_order: 2 },
  { name: 'Home & Kitchen', slug: 'home-kitchen', description: 'Everything for your home', image_url: '/images/categories/home-kitchen.jpg', sort_order: 3 },
  { name: 'Books', slug: 'books', description: 'Best sellers and new releases', image_url: '/images/categories/books.jpg', sort_order: 4 },
  { name: 'Sports', slug: 'sports', description: 'Sports gear and fitness equipment', image_url: '/images/categories/sports.jpg', sort_order: 5 },
  { name: 'Beauty', slug: 'beauty', description: 'Skincare, makeup, and wellness', image_url: '/images/categories/beauty.jpg', sort_order: 6 },
]

const products = [
  { name: 'Premium Wireless Headphones', slug: 'premium-wireless-headphones', price: 299.99, compare_at_price: 399.99, short_description: 'Immersive sound with active noise cancellation', category_slug: 'electronics', brand: 'SoundWave', stock_quantity: 45, is_featured: true, sku: 'EL-WH-001', tags: ['wireless', 'noise-cancelling', 'bluetooth'] },
  { name: 'Organic Cotton T-Shirt', slug: 'organic-cotton-tshirt', price: 29.99, compare_at_price: null, short_description: '100% organic cotton, sustainably made', category_slug: 'clothing', brand: 'EcoWear', stock_quantity: 200, is_featured: true, sku: 'CL-TS-001', tags: ['organic', 'sustainable', 'cotton'] },
  { name: 'Smart Home Speaker', slug: 'smart-home-speaker', price: 149.99, compare_at_price: 199.99, short_description: 'Voice-controlled speaker with premium sound', category_slug: 'electronics', brand: 'HomeTech', stock_quantity: 78, is_featured: true, sku: 'EL-SP-001', tags: ['smart-home', 'voice-assistant', 'speaker'] },
  { name: 'Running Shoes Pro', slug: 'running-shoes-pro', price: 139.99, compare_at_price: null, short_description: 'Lightweight performance running shoes', category_slug: 'sports', brand: 'SprintFit', stock_quantity: 120, is_featured: true, sku: 'SP-RS-001', tags: ['running', 'performance', 'lightweight'] },
  { name: 'Ceramic Coffee Mug Set', slug: 'ceramic-coffee-mug-set', price: 34.99, compare_at_price: 44.99, short_description: 'Set of 4 handcrafted ceramic mugs', category_slug: 'home-kitchen', brand: 'CraftHome', stock_quantity: 95, is_featured: false, sku: 'HK-MG-001', tags: ['ceramic', 'handcrafted', 'set'] },
  { name: 'Vitamin C Serum', slug: 'vitamin-c-serum', price: 24.99, compare_at_price: 34.99, short_description: 'Brightening serum with 20% Vitamin C', category_slug: 'beauty', brand: 'GlowLab', stock_quantity: 150, is_featured: true, sku: 'BT-SR-001', tags: ['skincare', 'vitamin-c', 'brightening'] },
  { name: 'The Art of Programming', slug: 'art-of-programming', price: 45.99, compare_at_price: null, short_description: 'A comprehensive guide to modern programming', category_slug: 'books', brand: 'TechPress', stock_quantity: 60, is_featured: false, sku: 'BK-PR-001', tags: ['programming', 'technology', 'education'] },
  { name: 'Yoga Mat Premium', slug: 'yoga-mat-premium', price: 49.99, compare_at_price: 69.99, short_description: 'Non-slip premium yoga mat, 6mm thick', category_slug: 'sports', brand: 'ZenFit', stock_quantity: 85, is_featured: false, sku: 'SP-YM-001', tags: ['yoga', 'fitness', 'non-slip'] },
]

const coupons = [
  { code: 'WELCOME10', discount_type: 'percentage' as const, discount_value: 10, min_order_amount: 50 },
  { code: 'SAVE20', discount_type: 'fixed' as const, discount_value: 20, min_order_amount: 100, max_uses: 100, expires_at: '2026-06-30T00:00:00Z' },
  { code: 'SUMMER25', discount_type: 'percentage' as const, discount_value: 25, min_order_amount: 75, max_uses: 200, expires_at: '2026-08-31T00:00:00Z' },
]

async function seed() {
  console.log('Seeding categories...')
  const { data: catData, error: catError } = await supabase
    .from('categories')
    .upsert(categories, { onConflict: 'slug' })
    .select()
  if (catError) {
    console.error('Category error:', catError)
    return
  }
  console.log(`  Inserted ${catData.length} categories`)

  const catMap = Object.fromEntries(catData.map((c: any) => [c.slug, c.id]))

  console.log('Seeding products...')
  const productRows = products.map(({ category_slug, ...p }) => ({
    ...p,
    category_id: catMap[category_slug] || null,
    is_active: true,
    metadata: {},
  }))
  const { data: prodData, error: prodError } = await supabase
    .from('products')
    .upsert(productRows, { onConflict: 'slug' })
    .select()
  if (prodError) {
    console.error('Product error:', prodError)
    return
  }
  console.log(`  Inserted ${prodData.length} products`)

  // Seed product images
  console.log('Seeding product images...')
  const imageRows = prodData.flatMap((p: any) => [
    { product_id: p.id, url: `/images/products/${p.slug.split('-').slice(0, 2).join('-')}-1.jpg`, alt_text: p.name, sort_order: 0, is_primary: true },
    { product_id: p.id, url: `/images/products/${p.slug.split('-').slice(0, 2).join('-')}-2.jpg`, alt_text: `${p.name} - alternate`, sort_order: 1, is_primary: false },
  ])
  const { error: imgError } = await supabase.from('product_images').upsert(imageRows)
  if (imgError) console.error('Image error:', imgError)
  else console.log(`  Inserted ${imageRows.length} images`)

  console.log('Seeding coupons...')
  const { error: coupError } = await supabase.from('coupons').upsert(coupons, { onConflict: 'code' })
  if (coupError) console.error('Coupon error:', coupError)
  else console.log(`  Inserted ${coupons.length} coupons`)

  console.log('Done!')
}

seed()
