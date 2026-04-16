import Link from 'next/link'
import { SITE_NAME, CATEGORIES } from '@/lib/constants'
import { Mail, Phone, MapPin, Globe, MessageCircle, Camera, Play } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export function Footer() {
  return (
    <footer className="bg-[#081C15] text-white/80 mt-auto">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                Stay in the loop
              </h3>
              <p className="text-white/60 mt-1">Subscribe for exclusive deals and new arrivals</p>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 w-full md:w-72"
              />
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground shrink-0">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-base">S</span>
              </div>
              <span className="text-lg font-bold text-white">{SITE_NAME}</span>
            </Link>
            <p className="text-white/50 text-sm mt-4 leading-relaxed">
              Your one-stop shop for quality products. We curate the best items at the best prices.
            </p>
            <div className="flex gap-3 mt-6">
              {[Globe, MessageCircle, Camera, Play].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors"
                  aria-label="Social media"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Shop</h4>
            <ul className="space-y-3">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/products?category=${cat.slug}`} className="text-sm hover:text-accent transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Help</h4>
            <ul className="space-y-3">
              {['FAQ', 'Shipping Info', 'Returns', 'Track Order', 'Size Guide'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm hover:text-accent transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                support@shopnest.com
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-accent shrink-0" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                123 Commerce St, Suite 100<br />San Francisco, CA 94102
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved. College Project.
          </p>
          <div className="flex gap-4 text-xs text-white/40">
            <Link href="#" className="hover:text-white/70">Privacy Policy</Link>
            <Link href="#" className="hover:text-white/70">Terms of Service</Link>
            <Link href="#" className="hover:text-white/70">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
