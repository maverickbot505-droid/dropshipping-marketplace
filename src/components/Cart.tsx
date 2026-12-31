import { Minus, Plus, Trash2 } from 'lucide-react'

interface CartItemProps {
  product: any
  quantity: number
  onQuantityChange: (productId: string, newQty: number) => void
  onRemove?: () => void
}

export function CartItem({ 
  product, 
  quantity, 
  onQuantityChange,
  onRemove
}: CartItemProps) {
  const sellingPrice = product.defaultSellingPrice || (product.costPrice * 1.8)

  return (
    <div className="flex gap-6">
      {/* Product Image */}
      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
        {product.images && product.images[0] ? (
          <img 
            src={product.images[0]}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        ) : null}
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between">
        <div className="space-y-1">
          <p className="line-clamp-2 text-sm font-semibold leading-none text-gray-900">
            {product.title}
          </p>
          <p className="text-xs text-muted-foreground">
             each
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center rounded-lg border border-gray-300">
            <button 
              onClick={() => onQuantityChange(product.id, quantity - 1)}
              className="p-2 hover:bg-gray-100 disabled:opacity-50"
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center text-sm">{quantity}</span>
            <button 
              onClick={() => onQuantityChange(product.id, quantity + 1)}
              className="p-2 hover:bg-gray-100"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-semibold">
              
            </span>
            {onRemove && (
              <button 
                onClick={onRemove}
                className="text-gray-400 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function CartEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <ShoppingBag className="h-16 w-16 text-gray-300 mb-4" />
      <h2 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
      <p className="text-muted-foreground mb-6 text-center max-w-sm">
        Looks like you haven't added any products to your cart yet.
      </p>
    </div>
  )
}
