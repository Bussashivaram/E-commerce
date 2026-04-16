'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Plus, Pencil, Trash2, GripVertical } from 'lucide-react'
import { CATEGORIES } from '@/lib/constants'
import { toast } from 'sonner'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Category = {
  name: string
  slug: string
  image: string
  description?: string
}

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>(
    CATEGORIES.map((c) => ({ ...c, description: '' }))
  )
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingSlug, setEditingSlug] = useState<string | null>(null)
  const [form, setForm] = useState({ name: '', slug: '', description: '' })

  const handleEdit = (cat: Category) => {
    setEditingSlug(cat.slug)
    setForm({ name: cat.name, slug: cat.slug, description: cat.description || '' })
    setDialogOpen(true)
  }

  const handleDelete = (slug: string) => {
    setCategories((prev) => prev.filter((c) => c.slug !== slug))
    toast.success('Category deleted')
  }

  const handleSave = () => {
    if (!form.name) {
      toast.error('Name is required')
      return
    }
    const slug = form.slug || form.name.toLowerCase().replace(/\s+/g, '-')

    if (editingSlug) {
      setCategories((prev) =>
        prev.map((c) =>
          c.slug === editingSlug ? { ...c, name: form.name, slug, description: form.description } : c
        )
      )
      toast.success('Category updated')
    } else {
      setCategories((prev) => [
        ...prev,
        { name: form.name, slug, image: '/images/categories/electronics.jpg', description: form.description },
      ])
      toast.success('Category created')
    }
    setDialogOpen(false)
    setEditingSlug(null)
    setForm({ name: '', slug: '', description: '' })
  }

  const handleOpenNew = () => {
    setEditingSlug(null)
    setForm({ name: '', slug: '', description: '' })
    setDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Categories</h1>
          <p className="text-muted-foreground">{categories.length} categories</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger className={cn(buttonVariants(), "")} onClick={handleOpenNew}>
              <Plus className="h-4 w-4 mr-2" /> Add Category
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingSlug ? 'Edit Category' : 'New Category'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Name *</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Category name"
                />
              </div>
              <div className="space-y-2">
                <Label>Slug</Label>
                <Input
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="auto-generated"
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                />
              </div>
              <Button onClick={handleSave} className="w-full">
                {editingSlug ? 'Update Category' : 'Create Category'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Card key={cat.slug} className="overflow-hidden">
            <div className="relative h-32">
              <Image src={cat.image} alt={cat.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h3 className="text-white font-bold text-lg">{cat.name}</h3>
              </div>
            </div>
            <CardContent className="p-3 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">/{cat.slug}</span>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" onClick={() => handleEdit(cat)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(cat.slug)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
