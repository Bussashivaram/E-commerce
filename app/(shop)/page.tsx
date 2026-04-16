import { HeroBanner } from '@/components/home/HeroBanner'
import { CategoryShowcase } from '@/components/home/CategoryShowcase'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { PromoBanner } from '@/components/home/PromoBanner'
import { NewArrivals } from '@/components/home/NewArrivals'
import { TrustBadges } from '@/components/home/TrustBadges'

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <TrustBadges />
      <CategoryShowcase />
      <FeaturedProducts />
      <PromoBanner />
      <NewArrivals />
    </>
  )
}
