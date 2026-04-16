'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Breadcrumbs } from '@/components/shared/Breadcrumbs'
import { Package, Truck, CheckCircle, Clock, ArrowLeft } from 'lucide-react'

const statusSteps = [
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle },
  { key: 'processing', label: 'Processing', icon: Package },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle },
]

const statusColor: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  processing: 'bg-purple-100 text-purple-800',
  shipped: 'bg-cyan-100 text-cyan-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
}

// Demo order for display
const demoOrder = {
  id: 'ORD-001',
  status: 'shipped',
  date: 'April 15, 2026',
  items: [
    { name: 'Premium Wireless Headphones', qty: 1, price: 299.99, image: '/images/products/headphones-1.jpg' },
    { name: 'Organic Cotton T-Shirt', qty: 2, price: 29.99, image: '/images/products/tshirt-1.jpg' },
  ],
  subtotal: 359.97,
  shipping: 9.99,
  tax: 28.80,
  total: 398.76,
  address: {
    name: 'John Doe',
    line1: '123 Main St',
    city: 'New York',
    state: 'NY',
    postal_code: '10001',
    country: 'US',
  },
  timeline: [
    { status: 'Order Placed', date: 'Apr 15, 2026 10:30 AM' },
    { status: 'Confirmed', date: 'Apr 15, 2026 10:35 AM' },
    { status: 'Processing', date: 'Apr 15, 2026 2:00 PM' },
    { status: 'Shipped', date: 'Apr 16, 2026 9:15 AM', note: 'Tracking: 1Z999AA10123456784' },
  ],
}

const statusIndex: Record<string, number> = {
  confirmed: 0,
  processing: 1,
  shipped: 2,
  delivered: 3,
}

export default function OrderDetailPage() {
  const params = useParams()
  const currentStep = statusIndex[demoOrder.status] ?? -1

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Account', href: '/account' },
          { label: 'Orders', href: '/account/orders' },
          { label: `Order ${params.id}` },
        ]}
      />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Order {params.id}</h1>
          <p className="text-muted-foreground">Placed on {demoOrder.date}</p>
        </div>
        <Badge variant="secondary" className={statusColor[demoOrder.status]}>
          {demoOrder.status}
        </Badge>
      </div>

      {/* Progress Tracker */}
      {demoOrder.status !== 'cancelled' && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              {statusSteps.map((step, i) => (
                <div key={step.key} className="flex flex-col items-center flex-1 relative">
                  {i > 0 && (
                    <div
                      className={`absolute top-4 right-1/2 w-full h-0.5 -translate-y-1/2 ${
                        i <= currentStep ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  )}
                  <div
                    className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full ${
                      i <= currentStep
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <step.icon className="h-4 w-4" />
                  </div>
                  <span className="text-xs mt-2 font-medium">{step.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Items */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {demoOrder.items.map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-md bg-muted shrink-0" />
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.qty}</p>
                </div>
                <p className="font-medium">${(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))}
            <Separator />
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${demoOrder.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>${demoOrder.shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax</span>
                <span>${demoOrder.tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-base">
                <span>Total</span>
                <span>${demoOrder.total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Shipping Address */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Shipping Address</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <p className="font-medium">{demoOrder.address.name}</p>
              <p>{demoOrder.address.line1}</p>
              <p>
                {demoOrder.address.city}, {demoOrder.address.state} {demoOrder.address.postal_code}
              </p>
              <p>{demoOrder.address.country}</p>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {demoOrder.timeline.map((event, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                      {i < demoOrder.timeline.length - 1 && (
                        <div className="w-0.5 flex-1 bg-muted mt-1" />
                      )}
                    </div>
                    <div className="pb-4">
                      <p className="font-medium text-sm">{event.status}</p>
                      <p className="text-xs text-muted-foreground">{event.date}</p>
                      {event.note && (
                        <p className="text-xs text-muted-foreground mt-1">{event.note}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Link href="/account/orders">
        <Button variant="outline">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Orders
        </Button>
      </Link>
    </div>
  )
}
