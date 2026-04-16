'use client'

import { DEMO_PRODUCTS } from '@/lib/constants'
import { ProductCard } from '@/components/shared/ProductCard'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function FeaturedProducts() {
  const featured = DEMO_PRODUCTS.filter((p) => p.is_featured).slice(0, 8)

  return (
    <section className="py-16 lg:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2
              className="text-3xl lg:text-4xl font-bold"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Featured Products
            </h2>
            <p className="text-muted-foreground mt-2">Handpicked just for you</p>
          </div>
          <Link href="/products">
            <Button variant="outline" className="hidden sm:flex gap-2">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/products">
            <Button variant="outline" className="gap-2">
              View All Products <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
