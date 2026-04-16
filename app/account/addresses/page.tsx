import { EmptyState } from '@/components/shared/EmptyState'
import { MapPin } from 'lucide-react'

export default function AddressesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>Saved Addresses</h1>
      <EmptyState
        icon={MapPin}
        title="No addresses saved"
        description="Add a shipping address for faster checkout"
        actionLabel="Add Address"
        actionHref="#"
      />
    </div>
  )
}
