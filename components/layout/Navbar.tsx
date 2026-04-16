'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ShoppingBag, Search, Heart, User, Menu, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '@/store/cart-store'
import { useUIStore } from '@/store/ui-store'
import { useAuth } from '@/hooks/useAuth'
import { NAV_LINKS, SITE_NAME } from '@/lib/constants'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { SearchModal } from '@/components/layout/SearchModal'
import { MobileMenu } from '@/components/layout/MobileMenu'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { items, openCart, getItemCount } = useCartStore()
  const { openSearch, openMobileMenu } = useUIStore()
  const { user, loading } = useAuth()
  const itemCount = getItemCount()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border'
            : 'bg-background border-b border-transparent'
        }`}
      >
        {/* Top bar */}
        <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-medium tracking-wide">
          Free shipping on orders over $99 | Use code <span className="font-bold">WELCOME10</span> for 10% off
        </div>

        {/* Main navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={openMobileMenu}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </Button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">S</span>
              </div>
              <span className="text-xl lg:text-2xl font-bold tracking-tight text-foreground hidden sm:block" style={{ fontFamily: 'var(--font-heading)' }}>
                {SITE_NAME}
              </span>
            </Link>

            {/* Desktop nav links */}
            <nav className="hidden lg:flex items-center gap-8 ml-12">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={openSearch}
                aria-label="Search"
                className="text-muted-foreground hover:text-foreground"
              >
                <Search className="h-5 w-5" />
              </Button>

              <Link href={user ? '/account/wishlist' : '/login'}>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Wishlist"
                  className="text-muted-foreground hover:text-foreground hidden sm:flex"
                >
                  <Heart className="h-5 w-5" />
                </Button>
              </Link>

              <Link href={user ? '/account' : '/login'}>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Account"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <User className="h-5 w-5" />
                </Button>
              </Link>

              <Button
                variant="ghost"
                size="icon"
                onClick={openCart}
                aria-label="Shopping cart"
                className="relative text-muted-foreground hover:text-foreground"
              >
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <CartDrawer />
      <SearchModal />
      <MobileMenu />
    </>
  )
}
