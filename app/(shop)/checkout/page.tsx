'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cart-store'
import { Breadcrumbs } from '@/components/shared/Breadcrumbs'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { Progress } from '@/components/ui/progress'
import { Loader2, CreditCard, Truck, CheckCircle, Lock } from 'lucide-react'
import { toast } from 'sonner'
import Image from 'next/image'

const STEPS = ['Information', 'Shipping', 'Payment', 'Confirmation']

export default function CheckoutPage() {
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const { items, getTotal, clearCart } = useCartStore()
  const router = useRouter()
  const subtotal = getTotal()
  const shipping = subtotal > 99 ? 0 : 9.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const [form, setForm] = useState({
    email: '', firstName: '', lastName: '', phone: '',
    address: '', apartment: '', city: '', state: '', zip: '', country: 'US',
    cardName: '', cardNumber: '', expiry: '', cvc: '',
  })

  const updateForm = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  if (items.length === 0 && step < 3) {
    router.push('/cart')
    return null
  }

  const handleNext = () => {
    if (step === 2) {
      // Mock payment
      setLoading(true)
      setTimeout(() => {
        setLoading(false)
        setStep(3)
        clearCart()
        toast.success('Order placed successfully!')
      }, 2000)
    } else {
      setStep(step + 1)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <Breadcrumbs items={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]} />

      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {STEPS.map((s, i) => (
            <span key={s} className={`text-xs font-medium ${i <= step ? 'text-primary' : 'text-muted-foreground'}`}>
              {s}
            </span>
          ))}
        </div>
        <Progress value={((step + 1) / STEPS.length) * 100} className="h-2" />
      </div>

      {step === 3 ? (
        /* Confirmation */
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
            Order Confirmed!
          </h1>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Thank you for your purchase. Your order number is <strong>SN-{Date.now().toString().slice(-8)}</strong>. 
            You will receive a confirmation email shortly.
          </p>
          <div className="mt-8 flex gap-3 justify-center">
            <a href="/products" className={cn(buttonVariants(), "")}>Continue Shopping</a>
            <a href="/account/orders" className={cn(buttonVariants({ variant: "outline" }), "")}>View Orders</a>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {step === 0 && 'Contact Information'}
                  {step === 1 && <><Truck className="h-5 w-5" /> Shipping Address</>}
                  {step === 2 && <><CreditCard className="h-5 w-5" /> Payment Details</>}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {step === 0 && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" value={form.email} onChange={(e) => updateForm('email', e.target.value)} required placeholder="you@example.com" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input id="firstName" value={form.firstName} onChange={(e) => updateForm('firstName', e.target.value)} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input id="lastName" value={form.lastName} onChange={(e) => updateForm('lastName', e.target.value)} required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" value={form.phone} onChange={(e) => updateForm('phone', e.target.value)} placeholder="+1 (555) 000-0000" />
                    </div>
                  </>
                )}
                {step === 1 && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="address">Address *</Label>
                      <Input id="address" value={form.address} onChange={(e) => updateForm('address', e.target.value)} required placeholder="123 Main St" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="apartment">Apartment, suite, etc.</Label>
                      <Input id="apartment" value={form.apartment} onChange={(e) => updateForm('apartment', e.target.value)} />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input id="city" value={form.city} onChange={(e) => updateForm('city', e.target.value)} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">State *</Label>
                        <Input id="state" value={form.state} onChange={(e) => updateForm('state', e.target.value)} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="zip">ZIP *</Label>
                        <Input id="zip" value={form.zip} onChange={(e) => updateForm('zip', e.target.value)} required />
                      </div>
                    </div>
                  </>
                )}
                {step === 2 && (
                  <>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Lock className="h-4 w-4" /> Secure payment (demo mode)
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cardName">Name on Card *</Label>
                      <Input id="cardName" value={form.cardName} onChange={(e) => updateForm('cardName', e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number *</Label>
                      <Input id="cardNumber" value={form.cardNumber} onChange={(e) => updateForm('cardNumber', e.target.value)} required placeholder="4242 4242 4242 4242" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry *</Label>
                        <Input id="expiry" value={form.expiry} onChange={(e) => updateForm('expiry', e.target.value)} required placeholder="MM/YY" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvc">CVC *</Label>
                        <Input id="cvc" value={form.cvc} onChange={(e) => updateForm('cvc', e.target.value)} required placeholder="123" />
                      </div>
                    </div>
                  </>
                )}

                <div className="flex gap-3 pt-4">
                  {step > 0 && (
                    <Button variant="outline" onClick={() => setStep(step - 1)}>Back</Button>
                  )}
                  <Button className="flex-1 h-11" onClick={handleNext} disabled={loading}>
                    {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                    {step === 2 ? `Pay $${total.toFixed(2)}` : 'Continue'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Summary */}
          <div className="lg:col-span-2">
            <Card className="sticky top-28">
              <CardHeader>
                <CardTitle className="text-base">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-muted shrink-0">
                      <Image src={item.product.image} alt={item.product.name} fill className="object-cover" sizes="56px" />
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                        {item.quantity}
                      </Badge>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">{item.product.brand}</p>
                    </div>
                    <p className="text-sm font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
                <Separator />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Tax</span><span>${tax.toFixed(2)}</span></div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-base"><span>Total</span><span>${total.toFixed(2)}</span></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
