import { EmptyState } from '@/components/shared/EmptyState'
import { Package } from 'lucide-react'

export default function OrdersPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>My Orders</h1>
      <EmptyState
        icon={Package}
        title="No orders yet"
        description="When you place an order, it will appear here"
        actionLabel="Start Shopping"
        actionHref="/products"
      />
    </div>
  )
}
