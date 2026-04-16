'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import { DEMO_PRODUCTS } from '@/lib/constants'
import { Breadcrumbs } from '@/components/shared/Breadcrumbs'
import { Rating } from '@/components/shared/Rating'
import { PriceDisplay } from '@/components/shared/PriceDisplay'
import { ProductCard } from '@/components/shared/ProductCard'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { useCartStore, type CartProduct } from '@/store/cart-store'
import { Heart, Minus, Plus, ShoppingBag, Truck, RotateCcw, Shield, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

export default function ProductDetailPage() {
  const params = useParams()
  const product = DEMO_PRODUCTS.find((p) => p.slug === params.slug)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addItem } = useCartStore()

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
      </div>
    )
  }

  const images = [product.image, product.image2].filter(Boolean) as string[]
  const relatedProducts = DEMO_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4)

  const handleAddToCart = () => {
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
    addItem(cartProduct, quantity)
    toast.success(`${product.name} added to cart`)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <Breadcrumbs
        items={[
          { label: 'Products', href: '/products' },
          { label: product.category, href: `/products?category=${product.category.toLowerCase().replace(/ & /g, '-')}` },
          { label: product.name },
        ]}
      />

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
            <Image
              src={images[selectedImage]}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 mt-4">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                    selectedImage === i ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col"
        >
          <div>
            <p className="text-sm text-muted-foreground">{product.brand}</p>
            <h1 className="text-2xl lg:text-3xl font-bold mt-1" style={{ fontFamily: 'var(--font-heading)' }}>
              {product.name}
            </h1>
          </div>

          <div className="flex items-center gap-4 mt-3">
            <Rating rating={product.rating} reviewCount={product.reviews_count} size="md" />
            <Separator orientation="vertical" className="h-4" />
            <span className="text-sm text-muted-foreground">
              {product.stock_quantity > 0 ? (
                <span className="text-green-600 font-medium">In Stock ({product.stock_quantity})</span>
              ) : (
                <span className="text-red-600 font-medium">Out of Stock</span>
              )}
            </span>
          </div>

          <div className="mt-4">
            <PriceDisplay price={product.price} compareAtPrice={product.compare_at_price} size="lg" />
          </div>

          <p className="text-muted-foreground mt-4 leading-relaxed">
            {product.short_description}
          </p>

          {/* Tags */}
          {product.tags && (
            <div className="flex flex-wrap gap-2 mt-4">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs capitalize">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <Separator className="my-6" />

          {/* Quantity & Add to cart */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Quantity</label>
              <div className="flex items-center border rounded-xl w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-muted transition-colors rounded-l-xl"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-6 font-medium text-center min-w-[3rem]">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                  className="p-3 hover:bg-muted transition-colors rounded-r-xl"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleAddToCart}
                disabled={product.stock_quantity === 0}
                className="flex-1 h-13 text-base rounded-xl"
                size="lg"
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-13 rounded-xl"
                onClick={() => setIsWishlisted(!isWishlisted)}
                aria-label="Add to wishlist"
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-13 rounded-xl"
                aria-label="Share"
              >
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { icon: Truck, label: 'Free Shipping' },
              { icon: RotateCcw, label: '30 Day Returns' },
              { icon: Shield, label: 'Secure Checkout' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center text-center p-3 rounded-xl bg-muted/50">
                <Icon className="h-5 w-5 text-primary mb-1.5" />
                <span className="text-xs font-medium">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="description">
          <TabsList className="w-full justify-start border-b rounded-none bg-transparent p-0 h-auto">
            <TabsTrigger value="description" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none px-6 py-3">
              Description
            </TabsTrigger>
            <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none px-6 py-3">
              Reviews ({product.reviews_count})
            </TabsTrigger>
            <TabsTrigger value="shipping" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none px-6 py-3">
              Shipping
            </TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-6">
            <div className="prose prose-sm max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                {product.short_description} This premium product is crafted with the highest quality materials,
                ensuring durability and style that lasts. Whether you are looking for everyday use or something
                special, this product delivers exceptional value.
              </p>
              <h3 className="text-lg font-semibold mt-6 mb-3">Key Features</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Premium quality materials for lasting durability</li>
                <li>Designed with attention to every detail</li>
                <li>Versatile enough for any occasion</li>
                <li>Backed by our satisfaction guarantee</li>
                <li>Eco-friendly packaging and sustainable practices</li>
              </ul>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-4xl font-bold">{product.rating}</p>
                  <Rating rating={product.rating} showCount={false} size="md" />
                  <p className="text-sm text-muted-foreground mt-1">{product.reviews_count} reviews</p>
                </div>
              </div>
              <Separator />
              {/* Sample reviews */}
              {[
                { name: 'Alex M.', rating: 5, comment: 'Absolutely love this product! Exceeded my expectations in every way.', date: '2 weeks ago' },
                { name: 'Sarah K.', rating: 4, comment: 'Great quality and fast shipping. Would recommend to anyone.', date: '1 month ago' },
                { name: 'James L.', rating: 5, comment: 'Best purchase I have made this year. The quality is outstanding.', date: '2 months ago' },
              ].map((review, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{review.name}</p>
                      <Rating rating={review.rating} showCount={false} size="sm" />
                    </div>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{review.comment}</p>
                  <Separator />
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="shipping" className="mt-6">
            <div className="space-y-4 text-sm text-muted-foreground">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Shipping Policy</h4>
                <p>Free standard shipping on orders over $99. Orders are processed within 1-2 business days.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Delivery Times</h4>
                <ul className="space-y-1">
                  <li>Standard: 5-7 business days</li>
                  <li>Express: 2-3 business days</li>
                  <li>Overnight: Next business day</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Returns</h4>
                <p>We accept returns within 30 days of purchase. Items must be in original condition.</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
            You Might Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {relatedProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
