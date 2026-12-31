import Link from 'next/link'
import { cn } from '@/lib/utils'
import { ShoppingCart, Menu } from 'lucide-react'

interface HeaderProps {
  title?: string
  showSearch?: boolean
}

export function Header({ title = "Marketing Ads", showSearch = true }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center px-4">
        {showSearch && (
          <nav className="flex items-center gap-2 lg:hidden">
            <Link href="/" className="flex items-center gap-2">
              <div className="text-xl font-bold text-indigo-600">{title}</div>
            </Link>
          </nav>
        )}

        <nav className="flex w-full items-center justify-between">
          <div className="flex items-center gap-8">
            {showSearch && (
              <Link href="/" className="flex items-center gap-2 font-semibold text-lg text-gray-900 hover:text-indigo-600">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {title}
                </div>
              </Link>
            )}
          </div>

          {(showSearch || true) && (
            <nav className="hidden items-center gap-4 lg:flex">
              {true && (
                <a 
                  href="/products" 
                  className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
                >
                  Products
                </a>
              )}
            </nav>
          )}

          <div className="flex items-center gap-2">
            {showSearch && (
              <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                <ShoppingCart className="h-5 w-5 text-gray-600" />
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
