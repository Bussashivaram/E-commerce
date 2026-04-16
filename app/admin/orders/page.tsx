'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, Eye, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

const statusColor: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  processing: 'bg-purple-100 text-purple-800',
  shipped: 'bg-cyan-100 text-cyan-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  refunded: 'bg-gray-100 text-gray-800',
}

const demoOrders = [
  {
    id: 'ORD-001',
    customer: 'John Doe',
    email: 'john@example.com',
    items: [
      { name: 'Premium Wireless Headphones', qty: 1, price: 299.99 },
      { name: 'Organic Cotton T-Shirt', qty: 2, price: 29.99 },
    ],
    subtotal: 359.97,
    shipping: 9.99,
    tax: 28.80,
    total: 398.76,
    status: 'delivered' as OrderStatus,
    date: '2026-04-15',
    address: '123 Main St, New York, NY 10001',
  },
  {
    id: 'ORD-002',
    customer: 'Jane Smith',
    email: 'jane@example.com',
    items: [{ name: 'Smart Home Speaker', qty: 1, price: 149.99 }],
    subtotal: 149.99,
    shipping: 0,
    tax: 12.00,
    total: 161.99,
    status: 'shipped' as OrderStatus,
    date: '2026-04-15',
    address: '456 Oak Ave, Los Angeles, CA 90001',
  },
  {
    id: 'ORD-003',
    customer: 'Mike Johnson',
    email: 'mike@example.com',
    items: [
      { name: 'Running Shoes Pro', qty: 1, price: 139.99 },
      { name: 'Yoga Mat Premium', qty: 1, price: 49.99 },
      { name: 'Water Bottle Insulated', qty: 2, price: 24.99 },
    ],
    subtotal: 239.96,
    shipping: 9.99,
    tax: 19.20,
    total: 269.15,
    status: 'processing' as OrderStatus,
    date: '2026-04-14',
    address: '789 Pine Rd, Chicago, IL 60601',
  },
  {
    id: 'ORD-004',
    customer: 'Sarah Williams',
    email: 'sarah@example.com',
    items: [{ name: 'Ceramic Coffee Mug Set', qty: 1, price: 34.99 }],
    subtotal: 34.99,
    shipping: 5.99,
    tax: 2.80,
    total: 43.78,
    status: 'pending' as OrderStatus,
    date: '2026-04-14',
    address: '321 Elm St, Houston, TX 77001',
  },
  {
    id: 'ORD-005',
    customer: 'Chris Brown',
    email: 'chris@example.com',
    items: [
      { name: 'Laptop Stand Adjustable', qty: 1, price: 79.99 },
      { name: 'Mechanical Keyboard', qty: 1, price: 159.99 },
    ],
    subtotal: 239.98,
    shipping: 0,
    tax: 19.20,
    total: 259.18,
    status: 'confirmed' as OrderStatus,
    date: '2026-04-13',
    address: '654 Maple Dr, Phoenix, AZ 85001',
  },
  {
    id: 'ORD-006',
    customer: 'Emily Davis',
    email: 'emily@example.com',
    items: [{ name: 'Scented Candle Set', qty: 3, price: 19.99 }],
    subtotal: 59.97,
    shipping: 5.99,
    tax: 4.80,
    total: 70.76,
    status: 'cancelled' as OrderStatus,
    date: '2026-04-12',
    address: '987 Birch Ln, Philadelphia, PA 19101',
  },
]

export default function AdminOrders() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedOrder, setSelectedOrder] = useState<(typeof demoOrders)[0] | null>(null)

  const filtered = demoOrders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Orders</h1>
        <p className="text-muted-foreground">{demoOrders.length} total orders</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search orders..."
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Orders Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-3 font-medium">Order</th>
                  <th className="text-left p-3 font-medium">Customer</th>
                  <th className="text-left p-3 font-medium">Date</th>
                  <th className="text-center p-3 font-medium">Items</th>
                  <th className="text-right p-3 font-medium">Total</th>
                  <th className="text-center p-3 font-medium">Status</th>
                  <th className="text-right p-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => (
                  <tr key={order.id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="p-3 font-medium">{order.id}</td>
                    <td className="p-3">
                      <p>{order.customer}</p>
                      <p className="text-xs text-muted-foreground">{order.email}</p>
                    </td>
                    <td className="p-3 text-muted-foreground">{order.date}</td>
                    <td className="p-3 text-center">{order.items.length}</td>
                    <td className="p-3 text-right font-medium">${order.total.toFixed(2)}</td>
                    <td className="p-3 text-center">
                      <Badge variant="secondary" className={statusColor[order.status]}>
                        {order.status}
                      </Badge>
                    </td>
                    <td className="p-3 text-right">
                      <Button variant="ghost" size="icon" onClick={() => setSelectedOrder(order)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Order {selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{selectedOrder.date}</span>
                <Badge variant="secondary" className={statusColor[selectedOrder.status]}>
                  {selectedOrder.status}
                </Badge>
              </div>
              <Separator />
              <div>
                <Label className="text-xs text-muted-foreground">Customer</Label>
                <p className="font-medium">{selectedOrder.customer}</p>
                <p className="text-sm text-muted-foreground">{selectedOrder.email}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Shipping Address</Label>
                <p className="text-sm">{selectedOrder.address}</p>
              </div>
              <Separator />
              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Items</Label>
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex justify-between py-1.5 text-sm">
                    <span>
                      {item.name} x{item.qty}
                    </span>
                    <span>${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${selectedOrder.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{selectedOrder.shipping === 0 ? 'Free' : `$${selectedOrder.shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span>${selectedOrder.tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span>${selectedOrder.total.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Select defaultValue={selectedOrder.status}>
                  <SelectTrigger className="flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
                <Button>Update Status</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
