'use client'

import Image from 'next/image'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function PromoBanner() {
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="grid md:grid-cols-2 min-h-[400px]">
            {/* Text side */}
            <div className="bg-primary p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">
                Limited Time Offer
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold text-primary-foreground mt-3 leading-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Season End Sale<br />Up to 50% Off
              </h2>
              <p className="text-primary-foreground/70 mt-4 leading-relaxed">
                Do not miss out on our biggest sale of the year. Shop now and save big on your favorite products.
              </p>
              <div className="mt-8">
                <Link
                  href="/products?sort=sale"
                  className={cn(buttonVariants({ size: "lg" }), "bg-accent hover:bg-accent/90 text-accent-foreground h-12 px-8 rounded-xl")}
                >
                  Shop the Sale
                </Link>
              </div>
            </div>

            {/* Image side */}
            <div className="relative h-64 md:h-auto">
              <Image
                src="/images/banners/promo.jpg"
                alt="Season end sale"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
