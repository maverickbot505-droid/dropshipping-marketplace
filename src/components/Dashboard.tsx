import { Card } from '@/components/ui/Card'
import { StatsCard } from '@/cards/StatsCard'

interface StatsGridProps {
  stats: {
    label: string
    value: number | string
    trend?: number
    type?: 'success' | 'warning' | 'neutral' | 'info'
  }[]
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <StatsCard 
          key={index}
          label={stat.label}
          value={stat.value}
          trend={stat.trend}
          type={stat.type}
        />
      ))}
    </div>
  )
}

interface QuickActionProps {
  icon: string
  label: string
  href: string
}

export function QuickAction({ icon, label, href }: QuickActionProps) {
  const icons = {
    box: '📦',
    creditCard: '💳',
    trendingUp: '📈',
    users: '👥',
    settings: '⚙️',
  }

  return (
    <Link href={href} className="group">
      <div className="flex items-center p-4 rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer">
        <div className="text-2xl mr-4">{icons[icon]}</div>
        <span className="font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
          {label}
        </span>
      </div>
    </Link>
  )
}

interface RecentOrdersProps {
  orders: any[]
}

export function RecentOrdersTable({ orders }: RecentOrdersProps) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between border-b p-6">
        <h3 className="text-lg font-semibold">Recent Orders</h3>
        <Link href="/orders" className="text-sm text-indigo-600 hover:text-indigo-700">
          View All →
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-indigo-600">{order.orderId || '#' + order.id.slice(0, 8)}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{order.customerName || 'Customer'}</td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-900"></td>
                <td className="px-6 py-4">
                  <Badge 
                    variant={order.status === 'completed' ? 'success' : order.status === 'pending' ? 'warning' : 'error'}
                  >
                    {order.status || 'Pending'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

interface ProductImportFormProps {
  supplierProducts: any[]
}

export function ProductImportForm({ supplierProducts }: ProductImportFormProps) {
  const [selectedProducts, setSelectedProducts] = useState<any[]>([])

  return (
    <Card>
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-4">Select Products to Import</h3>
        <div className="space-y-4">
          {supplierProducts.map((product) => (
            <div key={product.id} className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 hover:border-indigo-300 transition-colors">
              <input
                type="checkbox"
                id={product-}
                checked={selectedProducts.some(p => p.id === product.id)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedProducts([...selectedProducts, product])
                  } else {
                    setSelectedProducts(selectedProducts.filter(p => p.id !== product.id))
                  }
                }}
                className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor={product-} className="flex-1">
                <div className="font-medium text-gray-900">{product.title}</div>
                <div className="text-sm text-muted-foreground">
                  Cost:  | Stock: {product.stock}
                </div>
              </label>
              {product.variants && product.variants.length > 0 && (
                <div className="text-right text-sm text-muted-foreground">
                  Variants: {product.variants.length}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Price Rules */}
        <div className="mt-6 p-4 rounded-lg bg-indigo-50 border border-indigo-100">
          <h4 className="font-semibold text-indigo-900 mb-3">Quick Price Rules</h4>
          <div className="space-y-2">
            <button className="w-full p-3 rounded-lg border border-indigo-200 bg-white hover:bg-indigo-50 transition-colors text-left">
              Cost × 1.8 = Selling Price
            </button>
            <button className="w-full p-3 rounded-lg border border-indigo-200 bg-white hover:bg-indigo-50 transition-colors text-left">
              Cost +  Fixed Markup
            </button>
          </div>
        </div>

        {selectedProducts.length > 0 && (
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="outline">Skip Import</Button>
            <Button onClick={() => console.log('Importing products', selectedProducts)}>
              Confirm Import ({selectedProducts.length} items)
            </Button>
          </div>
        )}
      </div>
    </Card>
  )
}
