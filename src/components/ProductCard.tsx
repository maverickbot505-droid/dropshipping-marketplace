import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import Image from 'next/image'

interface ProductVariant {
  properties: Record<string, string>
  sellingPrice?: number
  stock: number
}

interface Product {
  id: string
  title: string
  description: string
  costPrice: number
  images: string[]
  stock: number
  variants: ProductVariant[]
  defaultSellingPrice?: number
}

export function ProductCard({ product }: { product: Product }) {
  const sellingPrice = product.variants.length > 0 
    ? product.variants[0].sellingPrice || product.defaultSellingPrice 
    : product.costPrice * 1.8 // Default markup
  
  return (
    <Link href={/products/}>
      <div className="group relative h-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg">
        {/* Product Image */}
        <div className="aspect-square w-full overflow-auto bg-gray-50">
          {product.images && product.images.length > 0 ? (
            <Image 
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
          ) : (
            <div className="flex items-center justify-center aspect-square bg-gray-100 text-gray-400">
              No Image
            </div>
          )}
          
          {/* Stock Status Badge */}
          {product.stock === 0 && (
            <Badge variant="error" className="absolute top-2 right-2">
              Out of Stock
            </Badge>
          )}
          {product.stock < 10 && product.stock > 0 && (
            <Badge variant="warning" className="absolute top-2 right-2">
              Low Stock
            </Badge>
          )}
          
          {/* Quick Add Button (visible on hover) */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
            <Button variant="primary" size="sm" className="w-full text-white">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Quick Add
            </Button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="mb-1 font-semibold text-gray-900 line-clamp-2">
            {product.title}
          </h3>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg font-bold text-gray-900">
              
            </span>
            {product.defaultSellingPrice && (
              <span className="text-sm text-muted-foreground line-through">
                
              </span>
            )}
          </div>
          
          {/* Stock Count */}
          {product.stock > 0 && (
            <p className="text-xs text-gray-500">
              {product.stock} in stock
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}
