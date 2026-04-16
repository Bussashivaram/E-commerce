'use client'

import { DEMO_PRODUCTS } from '@/lib/constants'
import { ProductCard } from '@/components/shared/ProductCard'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function NewArrivals() {
  const newProducts = DEMO_PRODUCTS.slice(8, 16)

  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2
              className="text-3xl lg:text-4xl font-bold"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              New Arrivals
            </h2>
            <p className="text-muted-foreground mt-2">The latest additions to our store</p>
          </div>
          <Link
            href="/products"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {newProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
