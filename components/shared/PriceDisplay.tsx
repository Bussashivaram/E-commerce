import { cn } from '@/lib/utils'

interface PriceDisplayProps {
  price: number
  compareAtPrice?: number | null
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function PriceDisplay({ price, compareAtPrice, size = 'md', className }: PriceDisplayProps) {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  }

  const hasDiscount = compareAtPrice && compareAtPrice > price
  const discountPercent = hasDiscount
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : 0

  return (
    <div className={cn('flex items-baseline gap-2', className)}>
      <span className={cn('font-bold', sizeClasses[size], hasDiscount && 'text-red-600')}>
        ${price.toFixed(2)}
      </span>
      {hasDiscount && (
        <>
          <span className="text-muted-foreground line-through text-sm">
            ${compareAtPrice.toFixed(2)}
          </span>
          <span className="text-xs font-semibold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
            -{discountPercent}%
          </span>
        </>
      )}
    </div>
  )
}
