'use client'

import Link from 'next/link'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useUIStore } from '@/store/ui-store'
import { useAuth } from '@/hooks/useAuth'
import { NAV_LINKS, CATEGORIES, SITE_NAME } from '@/lib/constants'
import { Separator } from '@/components/ui/separator'
import { User, LogOut, Settings, Package, Heart, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function MobileMenu() {
  const { isMobileMenuOpen, closeMobileMenu } = useUIStore()
  const { user, signOut } = useAuth()

  return (
    <Sheet open={isMobileMenuOpen} onOpenChange={closeMobileMenu}>
      <SheetContent side="left" className="w-80 p-0">
        <SheetHeader className="px-6 pt-6 pb-4">
          <SheetTitle className="text-left flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">S</span>
            </div>
            {SITE_NAME}
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full">
          {/* Main nav */}
          <div className="px-4 py-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMobileMenu}
                className="flex items-center px-3 py-3 text-sm font-medium rounded-lg hover:bg-muted transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <Separator className="my-2" />

          {/* Categories */}
          <div className="px-4 py-2">
            <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Categories
            </p>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                onClick={closeMobileMenu}
                className="flex items-center px-3 py-2.5 text-sm rounded-lg hover:bg-muted transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <Separator className="my-2" />

          {/* Account section */}
          <div className="px-4 py-2 mt-auto mb-6">
            {user ? (
              <div className="space-y-1">
                <Link href="/account" onClick={closeMobileMenu} className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg hover:bg-muted">
                  <User className="h-4 w-4" /> My Account
                </Link>
                <Link href="/account/orders" onClick={closeMobileMenu} className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg hover:bg-muted">
                  <Package className="h-4 w-4" /> Orders
                </Link>
                <Link href="/account/wishlist" onClick={closeMobileMenu} className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg hover:bg-muted">
                  <Heart className="h-4 w-4" /> Wishlist
                </Link>
                <button
                  onClick={() => { signOut(); closeMobileMenu() }}
                  className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg hover:bg-muted w-full text-destructive"
                >
                  <LogOut className="h-4 w-4" /> Sign Out
                </button>
              </div>
            ) : (
              <div className="space-y-2 px-3">
                <Link href="/login" onClick={closeMobileMenu}>
                  <Button className="w-full">Sign In</Button>
                </Link>
                <Link href="/register" onClick={closeMobileMenu}>
                  <Button variant="outline" className="w-full">Create Account</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
