import { cn } from '@/lib/utils'
import { ProductCard } from './ProductCard'
import { Product } from '@/types/product'

interface ProductGridProps {
  products: Product[]
  className?: string
  columns?: number
}

export function ProductGrid({ 
  products, 
  className, 
  columns = 3 
}: ProductGridProps) {
  return (
    <div 
      className={cn(
        'grid gap-6',
        columns === 1 ? 'grid-cols-1' : columns === 2 ? 'lg:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
        className
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export function ProductGridEmpty({ message = 'No products found' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 rounded-full bg-gray-100 p-4">
        <span className="text-3xl text-gray-400">📦</span>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
      <p className="max-w-sm mx-auto text-muted-foreground">
        {message}
      </p>
    </div>
  )
}
