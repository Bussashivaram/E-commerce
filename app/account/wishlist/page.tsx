import { EmptyState } from '@/components/shared/EmptyState'
import { Heart } from 'lucide-react'

export default function WishlistPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>My Wishlist</h1>
      <EmptyState
        icon={Heart}
        title="Your wishlist is empty"
        description="Save items you love and they will appear here"
        actionLabel="Browse Products"
        actionHref="/products"
      />
    </div>
  )
}
