'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Rating } from '@/components/shared/Rating'
import { PriceDisplay } from '@/components/shared/PriceDisplay'
import { useCartStore, type CartProduct } from '@/store/cart-store'
import { useState } from 'react'
import { motion } from 'framer-motion'

interface ProductCardProps {
  product: {
    id: string
    name: string
    slug: string
    price: number
    compare_at_price: number | null
    short_description?: string | null
    image: string
    image2?: string | null
    category: string
    brand: string
    rating: number
    reviews_count: number
    stock_quantity: number
    is_featured?: boolean
    tags?: string[]
  }
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addItem } = useCartStore()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const cartProduct: CartProduct = {
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      compare_at_price: product.compare_at_price,
      image: product.image,
      category: product.category,
      brand: product.brand,
      stock_quantity: product.stock_quantity,
    }
    addItem(cartProduct)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsWishlisted(!isWishlisted)
  }

  const isOnSale = product.compare_at_price && product.compare_at_price > product.price
  const isLowStock = product.stock_quantity <= 5 && product.stock_quantity > 0
  const isOutOfStock = product.stock_quantity === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link href={`/products/${product.slug}`}>
        <div
          className="group relative bg-card rounded-xl overflow-hidden border border-border/50 hover:border-border hover:shadow-lg transition-all duration-300"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-muted">
            <Image
              src={isHovered && product.image2 ? product.image2 : product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {isOnSale && (
                <Badge className="bg-red-500 hover:bg-red-500 text-white text-xs">
                  Sale
                </Badge>
              )}
              {product.is_featured && (
                <Badge className="bg-primary hover:bg-primary text-primary-foreground text-xs">
                  Featured
                </Badge>
              )}
              {isLowStock && (
                <Badge variant="outline" className="bg-background/90 text-xs text-amber-600 border-amber-300">
                  Low Stock
                </Badge>
              )}
              {isOutOfStock && (
                <Badge variant="secondary" className="text-xs">
                  Sold Out
                </Badge>
              )}
            </div>

            {/* Wishlist */}
            <button
              onClick={handleWishlist}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  isWishlisted ? 'fill-red-500 text-red-500' : 'text-foreground'
                }`}
              />
            </button>

            {/* Quick actions */}
            <div
              className={`absolute bottom-0 left-0 right-0 p-3 flex gap-2 transition-all duration-300 ${
                isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
              }`}
            >
              {!isOutOfStock && (
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 h-10 bg-primary/95 backdrop-blur-sm hover:bg-primary"
                  size="sm"
                >
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>
            <h3 className="font-medium text-sm line-clamp-1 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <div className="mt-2">
              <Rating rating={product.rating} reviewCount={product.reviews_count} />
            </div>
            <div className="mt-2">
              <PriceDisplay
                price={product.price}
                compareAtPrice={product.compare_at_price}
                size="sm"
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
