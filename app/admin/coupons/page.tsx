'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Coupon = {
  id: string
  code: string
  discount_type: 'percentage' | 'fixed'
  discount_value: number
  min_order_amount: number
  max_uses: number | null
  used_count: number
  expires_at: string | null
  is_active: boolean
}

const demoCoupons: Coupon[] = [
  { id: '1', code: 'WELCOME10', discount_type: 'percentage', discount_value: 10, min_order_amount: 50, max_uses: null, used_count: 45, expires_at: null, is_active: true },
  { id: '2', code: 'SAVE20', discount_type: 'fixed', discount_value: 20, min_order_amount: 100, max_uses: 100, used_count: 67, expires_at: '2026-06-30', is_active: true },
  { id: '3', code: 'SUMMER25', discount_type: 'percentage', discount_value: 25, min_order_amount: 75, max_uses: 200, used_count: 12, expires_at: '2026-08-31', is_active: true },
  { id: '4', code: 'FLASH50', discount_type: 'fixed', discount_value: 50, min_order_amount: 200, max_uses: 50, used_count: 50, expires_at: '2026-03-15', is_active: false },
]

type CouponForm = {
  code: string
  discount_type: 'percentage' | 'fixed'
  discount_value: string
  min_order_amount: string
  max_uses: string
  expires_at: string
  is_active: boolean
}

const emptyForm: CouponForm = {
  code: '',
  discount_type: 'percentage',
  discount_value: '',
  min_order_amount: '0',
  max_uses: '',
  expires_at: '',
  is_active: true,
}

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState(demoCoupons)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<CouponForm>(emptyForm)

  const handleEdit = (coupon: Coupon) => {
    setEditingId(coupon.id)
    setForm({
      code: coupon.code,
      discount_type: coupon.discount_type,
      discount_value: String(coupon.discount_value),
      min_order_amount: String(coupon.min_order_amount),
      max_uses: coupon.max_uses ? String(coupon.max_uses) : '',
      expires_at: coupon.expires_at || '',
      is_active: coupon.is_active,
    })
    setDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id))
    toast.success('Coupon deleted')
  }

  const handleSave = () => {
    if (!form.code || !form.discount_value) {
      toast.error('Code and discount value are required')
      return
    }

    if (editingId) {
      setCoupons((prev) =>
        prev.map((c) =>
          c.id === editingId
            ? {
                ...c,
                code: form.code.toUpperCase(),
                discount_type: form.discount_type,
                discount_value: parseFloat(form.discount_value),
                min_order_amount: parseFloat(form.min_order_amount) || 0,
                max_uses: form.max_uses ? parseInt(form.max_uses) : null,
                expires_at: form.expires_at || null,
                is_active: form.is_active,
              }
            : c
        )
      )
      toast.success('Coupon updated')
    } else {
      setCoupons((prev) => [
        ...prev,
        {
          id: String(Date.now()),
          code: form.code.toUpperCase(),
          discount_type: form.discount_type,
          discount_value: parseFloat(form.discount_value),
          min_order_amount: parseFloat(form.min_order_amount) || 0,
          max_uses: form.max_uses ? parseInt(form.max_uses) : null,
          used_count: 0,
          expires_at: form.expires_at || null,
          is_active: form.is_active,
        },
      ])
      toast.success('Coupon created')
    }
    setDialogOpen(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  const handleOpenNew = () => {
    setEditingId(null)
    setForm(emptyForm)
    setDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Coupons</h1>
          <p className="text-muted-foreground">{coupons.length} discount codes</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger className={cn(buttonVariants(), "")} onClick={handleOpenNew}>
              <Plus className="h-4 w-4 mr-2" /> Add Coupon
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? 'Edit Coupon' : 'New Coupon'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Code *</Label>
                <Input
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                  placeholder="DISCOUNT10"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select
                    value={form.discount_type}
                    onValueChange={(v: 'percentage' | 'fixed' | null) => v && setForm({ ...form, discount_type: v })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">Percentage (%)</SelectItem>
                      <SelectItem value="fixed">Fixed ($)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Value *</Label>
                  <Input
                    type="number"
                    value={form.discount_value}
                    onChange={(e) => setForm({ ...form, discount_value: e.target.value })}
                    placeholder="10"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Min Order Amount</Label>
                  <Input
                    type="number"
                    value={form.min_order_amount}
                    onChange={(e) => setForm({ ...form, min_order_amount: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Max Uses</Label>
                  <Input
                    type="number"
                    value={form.max_uses}
                    onChange={(e) => setForm({ ...form, max_uses: e.target.value })}
                    placeholder="Unlimited"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Expires At</Label>
                <Input
                  type="date"
                  value={form.expires_at}
                  onChange={(e) => setForm({ ...form, expires_at: e.target.value })}
                />
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={form.is_active} onCheckedChange={(v) => setForm({ ...form, is_active: v })} />
                <Label>Active</Label>
              </div>
              <Button onClick={handleSave} className="w-full">
                {editingId ? 'Update Coupon' : 'Create Coupon'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-3 font-medium">Code</th>
                  <th className="text-left p-3 font-medium">Discount</th>
                  <th className="text-right p-3 font-medium">Min Order</th>
                  <th className="text-center p-3 font-medium">Usage</th>
                  <th className="text-left p-3 font-medium">Expires</th>
                  <th className="text-center p-3 font-medium">Status</th>
                  <th className="text-right p-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map((coupon) => (
                  <tr key={coupon.id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="p-3 font-mono font-bold">{coupon.code}</td>
                    <td className="p-3">
                      {coupon.discount_type === 'percentage'
                        ? `${coupon.discount_value}%`
                        : `$${coupon.discount_value.toFixed(2)}`}
                    </td>
                    <td className="p-3 text-right">${coupon.min_order_amount.toFixed(2)}</td>
                    <td className="p-3 text-center">
                      {coupon.used_count}/{coupon.max_uses ?? '\u221E'}
                    </td>
                    <td className="p-3 text-muted-foreground">{coupon.expires_at || 'Never'}</td>
                    <td className="p-3 text-center">
                      <Badge variant={coupon.is_active ? 'default' : 'secondary'}>
                        {coupon.is_active ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" onClick={() => handleEdit(coupon)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(coupon.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
