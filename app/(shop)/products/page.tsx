'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { DEMO_PRODUCTS, CATEGORIES } from '@/lib/constants'
import { ProductCard } from '@/components/shared/ProductCard'
import { Breadcrumbs } from '@/components/shared/Breadcrumbs'
import { EmptyState } from '@/components/shared/EmptyState'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Search, SlidersHorizontal, X, PackageSearch } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Suspense } from 'react'

function ProductFilters({
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
  searchQuery,
  setSearchQuery,
}: {
  selectedCategory: string
  setSelectedCategory: (v: string) => void
  priceRange: number[]
  setPriceRange: (v: number[]) => void
  sortBy: string
  setSortBy: (v: string) => void
  searchQuery: string
  setSearchQuery: (v: string) => void
}) {
  return (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="text-sm font-medium mb-2 block">Search</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="pl-9"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <label className="text-sm font-medium mb-2 block">Category</label>
        <div className="flex flex-wrap gap-2">
          <Badge
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            className="cursor-pointer"
            onClick={() => setSelectedCategory('all')}
          >
            All
          </Badge>
          {CATEGORIES.map((cat) => (
            <Badge
              key={cat.slug}
              variant={selectedCategory === cat.slug ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(cat.slug)}
            >
              {cat.name}
            </Badge>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="text-sm font-medium mb-2 block">
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </label>
        <Slider
          min={0}
          max={2500}
          step={10}
          value={priceRange}
          onValueChange={(v) => setPriceRange(Array.isArray(v) ? [...v] as number[] : [v as number])}
          className="mt-3"
        />
      </div>

      {/* Sort */}
      <div>
        <label className="text-sm font-medium mb-2 block">Sort By</label>
        <Select value={sortBy} onValueChange={(v) => v && setSortBy(v)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
            <SelectItem value="sale">On Sale</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

function ProductListingContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') || 'all'
  const initialSearch = searchParams.get('search') || ''

  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [priceRange, setPriceRange] = useState([0, 2500])
  const [sortBy, setSortBy] = useState('newest')
  const [searchQuery, setSearchQuery] = useState(initialSearch)

  const filteredProducts = useMemo(() => {
    let products = [...DEMO_PRODUCTS]

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    // Category filter
    if (selectedCategory !== 'all') {
      const catName = CATEGORIES.find((c) => c.slug === selectedCategory)?.name
      if (catName) {
        products = products.filter((p) => p.category === catName)
      }
    }

    // Price filter
    products = products.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    )

    // Sort
    switch (sortBy) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        products.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        products.sort((a, b) => b.rating - a.rating)
        break
      case 'sale':
        products.sort((a, b) => {
          const aDiscount = a.compare_at_price ? a.compare_at_price - a.price : 0
          const bDiscount = b.compare_at_price ? b.compare_at_price - b.price : 0
          return bDiscount - aDiscount
        })
        break
    }

    return products
  }, [selectedCategory, priceRange, sortBy, searchQuery])

  const activeFilterCount = [
    selectedCategory !== 'all',
    priceRange[0] > 0 || priceRange[1] < 2500,
    searchQuery.length > 0,
  ].filter(Boolean).length

  const clearFilters = () => {
    setSelectedCategory('all')
    setPriceRange([0, 2500])
    setSearchQuery('')
    setSortBy('newest')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <Breadcrumbs items={[{ label: 'Products' }]} />

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
            {selectedCategory !== 'all'
              ? CATEGORIES.find((c) => c.slug === selectedCategory)?.name || 'Products'
              : 'All Products'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        <div className="flex gap-2">
          {activeFilterCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear all <X className="h-4 w-4 ml-1" />
            </Button>
          )}
          {/* Mobile filter button */}
          <Sheet>
            <SheetTrigger className={cn(buttonVariants({ variant: "outline", size: "sm" }), "lg:hidden gap-2")}>
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {activeFilterCount > 0 && (
                  <Badge className="h-5 w-5 p-0 flex items-center justify-center text-xs">
                    {activeFilterCount}
                  </Badge>
                )}
              </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <ProductFilters
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-28">
            <ProductFilters
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              sortBy={sortBy}
              setSortBy={setSortBy}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
              {filteredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={PackageSearch}
              title="No products found"
              description="Try adjusting your filters or search terms"
              actionLabel="Clear Filters"
              actionHref="/products"
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense>
      <ProductListingContent />
    </Suspense>
  )
}
