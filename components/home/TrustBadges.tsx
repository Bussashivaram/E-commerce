import { Truck, Shield, RotateCcw, Headphones } from 'lucide-react'

const badges = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders over $99',
  },
  {
    icon: Shield,
    title: 'Secure Payment',
    description: '100% protected checkout',
  },
  {
    icon: RotateCcw,
    title: '30 Day Returns',
    description: 'Easy return policy',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Always here for you',
  },
]

export function TrustBadges() {
  return (
    <section className="border-y bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {badges.map((badge) => (
            <div key={badge.title} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <badge.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{badge.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
