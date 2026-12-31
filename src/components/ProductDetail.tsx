import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Star } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

interface ProductDetailProps {
  product: any
  reviews?: Review[]
}

interface Review {
  user: string
  rating: number
  comment: string
  date: string
}

export function ProductDetail({ 
  product, 
  reviews = []
}: ProductDetailProps) {
  const sellingPrice = product.variants.length > 0 
    ? product.variants[0].sellingPrice || product.defaultSellingPrice 
    : product.costPrice * 1.8
  
  const handleQuickAdd = () => {
    // Add to cart logic here
    console.log('Added to cart')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-muted-foreground">
        <ol className="flex items-center gap-2">
          <li><Link href="/" className="hover:text-indigo-600">Home</Link></li>
          <li>/&gt;</li>
          <li><Link href="/products" className="hover:text-indigo-600">Products</Link></li>
          <li>/&gt;</li>
          <span className="text-gray-900 font-medium truncate max-w-[200px]">{product.title}</span>
        </ol>
      </nav>

      {/* Product Header */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 relative">
            {product.images && product.images[0] ? (
              <Image 
                src={product.images[0]}
                alt={product.title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full bg-gray-100 text-gray-400">
                No Product Image
              </div>
            )}
          </div>
          
          {/* Thumbnail placeholders */}
          {[1, 2, 3].map((i) => (
            <div key={i} className="aspect-video rounded-lg bg-gray-100 cursor-pointer hover:bg-gray-200 transition-colors">
              <Image 
                src={/placeholders/}
                alt={${product.title} thumbnail }
                fill
                className="object-cover opacity-60"
              />
            </div>
          ))}
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-4">
            {product.category && (
              <span className="text-sm text-indigo-600 font-medium">{product.category}</span>
            )}
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star 
                key={i} 
                className="h-5 w-5 fill-yellow-400 text-yellow-400" 
              />
            ))}
            <span className="text-sm text-muted-foreground ml-2">(4.8)</span>
          </div>

          {/* Price */}
          <div className="mb-6">
            <span className="text-4xl font-bold text-gray-900">
              
            </span>
            {product.defaultSellingPrice && (
              <>
                <span className="ml-4 text-xl text-muted-foreground line-through">
                  
                </span>
                <span className="ml-2 rounded-full bg-green-100 text-green-800 px-3 py-1 text-sm font-medium">
                  15% off
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-6 leading-relaxed">
            {product.description || "Premium quality product crafted with attention to detail. Perfect for everyday use with excellent durability and performance."}
          </p>

          {/* Stock Status */}
          {product.stock > 0 ? (
            <Badge variant="success" className="mb-6 inline-flex items-center">
              ✓ In Stock ({product.stock} available)
            </Badge>
          ) : (
            <Badge variant="error" className="mb-6 inline-flex items-center">
              Out of Stock
            </Badge>
          )}

          {/* CTA Buttons */}
          <div className="flex gap-4 mb-8">
            <Button 
              onClick={handleQuickAdd}
              size="lg"
              variant="primary"
              className="flex-1"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart - 
            </Button>
          </div>

          {/* Shipping Info */}
          <div className="border-t pt-6">
            <h4 className="font-semibold text-gray-900 mb-4">Shipping & Returns</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <svg className="h-5 w-5 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Free standard shipping on orders over 
              </li>
              <li className="flex items-start gap-2">
                <svg className="h-5 w-5 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                30-day return policy
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      {reviews.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Customer Reviews</h2>
          <div className="space-y-4">
            {reviews.map((review, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-semibold text-gray-900">{review.user}</h3>
                  <span className="text-sm text-muted-foreground">{review.date}</span>
                </div>
                <p className="text-gray-600 mb-2">{review.comment}</p>
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
