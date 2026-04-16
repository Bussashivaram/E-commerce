'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Search } from 'lucide-react'

const demoCustomers = [
  { id: '1', name: 'John Doe', email: 'john@example.com', orders: 5, spent: 1245.50, joined: '2026-01-15', status: 'active' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', orders: 3, spent: 567.80, joined: '2026-02-01', status: 'active' },
  { id: '3', name: 'Mike Johnson', email: 'mike@example.com', orders: 8, spent: 2340.00, joined: '2025-11-20', status: 'active' },
  { id: '4', name: 'Sarah Williams', email: 'sarah@example.com', orders: 1, spent: 43.78, joined: '2026-04-10', status: 'active' },
  { id: '5', name: 'Chris Brown', email: 'chris@example.com', orders: 4, spent: 890.25, joined: '2026-01-28', status: 'active' },
  { id: '6', name: 'Emily Davis', email: 'emily@example.com', orders: 2, spent: 189.99, joined: '2026-03-05', status: 'inactive' },
  { id: '7', name: 'Alex Wilson', email: 'alex@example.com', orders: 6, spent: 1567.30, joined: '2025-12-10', status: 'active' },
  { id: '8', name: 'Lisa Anderson', email: 'lisa@example.com', orders: 0, spent: 0, joined: '2026-04-14', status: 'active' },
]

export default function AdminCustomers() {
  const [search, setSearch] = useState('')

  const filtered = demoCustomers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Customers</h1>
        <p className="text-muted-foreground">{demoCustomers.length} registered customers</p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customers..."
          className="pl-10"
        />
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-3 font-medium">Customer</th>
                  <th className="text-right p-3 font-medium">Orders</th>
                  <th className="text-right p-3 font-medium">Total Spent</th>
                  <th className="text-left p-3 font-medium">Joined</th>
                  <th className="text-center p-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((customer) => (
                  <tr key={customer.id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">
                            {customer.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{customer.name}</p>
                          <p className="text-xs text-muted-foreground">{customer.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-right">{customer.orders}</td>
                    <td className="p-3 text-right font-medium">${customer.spent.toFixed(2)}</td>
                    <td className="p-3 text-muted-foreground">{customer.joined}</td>
                    <td className="p-3 text-center">
                      <Badge variant={customer.status === 'active' ? 'default' : 'secondary'}>
                        {customer.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
