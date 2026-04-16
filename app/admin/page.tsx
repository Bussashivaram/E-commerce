'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

const stats = [
  {
    title: 'Total Revenue',
    value: '$45,231.89',
    change: '+20.1%',
    trend: 'up' as const,
    icon: DollarSign,
  },
  {
    title: 'Orders',
    value: '356',
    change: '+12.5%',
    trend: 'up' as const,
    icon: ShoppingCart,
  },
  {
    title: 'Products',
    value: '18',
    change: '+2',
    trend: 'up' as const,
    icon: Package,
  },
  {
    title: 'Customers',
    value: '2,350',
    change: '+180',
    trend: 'up' as const,
    icon: Users,
  },
]

const recentOrders = [
  { id: 'ORD-001', customer: 'John Doe', total: '$250.00', status: 'delivered', date: '2026-04-15' },
  { id: 'ORD-002', customer: 'Jane Smith', total: '$180.50', status: 'shipped', date: '2026-04-15' },
  { id: 'ORD-003', customer: 'Mike Johnson', total: '$420.00', status: 'processing', date: '2026-04-14' },
  { id: 'ORD-004', customer: 'Sarah Williams', total: '$75.99', status: 'pending', date: '2026-04-14' },
  { id: 'ORD-005', customer: 'Chris Brown', total: '$312.00', status: 'confirmed', date: '2026-04-13' },
]

const topProducts = [
  { name: 'Premium Wireless Headphones', sold: 124, revenue: '$37,175.76' },
  { name: 'Organic Cotton T-Shirt', sold: 98, revenue: '$2,940.02' },
  { name: 'Smart Home Speaker', sold: 87, revenue: '$13,043.13' },
  { name: 'Running Shoes Pro', sold: 76, revenue: '$10,639.24' },
  { name: 'Ceramic Coffee Mug Set', sold: 65, revenue: '$2,274.35' },
]

const statusColor: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  processing: 'bg-purple-100 text-purple-800',
  shipped: 'bg-cyan-100 text-cyan-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
}

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your store performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs mt-1">
                {stat.trend === 'up' ? (
                  <TrendingUp className="h-3 w-3 text-green-600" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-600" />
                )}
                <span className={stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                  {stat.change}
                </span>
                <span className="text-muted-foreground">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Orders</CardTitle>
            <Link href="/admin/orders" className="text-sm text-primary hover:underline flex items-center gap-1">
              View All <ArrowUpRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <p className="font-medium text-sm">{order.id}</p>
                    <p className="text-xs text-muted-foreground">{order.customer}</p>
                  </div>
                  <div className="text-right flex items-center gap-3">
                    <Badge variant="secondary" className={statusColor[order.status]}>
                      {order.status}
                    </Badge>
                    <span className="text-sm font-medium w-20 text-right">{order.total}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Top Products</CardTitle>
            <Link href="/admin/products" className="text-sm text-primary hover:underline flex items-center gap-1">
              View All <ArrowUpRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topProducts.map((product, i) => (
                <div key={product.name} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground w-4">#{i + 1}</span>
                    <div>
                      <p className="font-medium text-sm">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.sold} sold</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium">{product.revenue}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
