'use client'

import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Package, Heart, MapPin, CreditCard } from 'lucide-react'
import Link from 'next/link'

const stats = [
  { label: 'Total Orders', value: '12', icon: Package, href: '/account/orders' },
  { label: 'Wishlist Items', value: '5', icon: Heart, href: '/account/wishlist' },
  { label: 'Saved Addresses', value: '2', icon: MapPin, href: '/account/addresses' },
  { label: 'Total Spent', value: '$1,247', icon: CreditCard, href: '/account/orders' },
]

export default function AccountDashboard() {
  const { user } = useAuth()

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
        My Account
      </h1>
      <p className="text-muted-foreground mb-8">
        Welcome back, {user?.user_metadata?.full_name || user?.email || 'Guest'}
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent Orders */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-lg">Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Package className="h-10 w-10 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No orders yet. Start shopping!</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
