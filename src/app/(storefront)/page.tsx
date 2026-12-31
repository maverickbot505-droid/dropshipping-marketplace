@import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { HeroSection } from "@/components/Hero"
import { ProductGrid } from "@/components/ProductGrid"
import Link from "next/link"

interface Product {
  id: string
  title: string
  description: string
  costPrice: number
  images: string[]
  stock: number
  variants: { properties: Record<string, string>; sellingPrice?: number; stock: number }[]
  defaultSellingPrice?: number
}

interface Category {
  name: string
  slug: string
  productCount: number
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Marketing Store" />
      
      {/* Hero Section */}
      <HeroSection 
        title="Discover Amazing Products"
        subtitle="Browse our curated collection of premium quality items"
        ctaText="Shop Now"
        ctaLink="/products"
      />

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Products</h2>
        <ProductGrid columns={4} products={[
          { id: "1", title: "Premium Wireless Headphones", description: "High-quality sound", costPrice: 50, images: ["headphones.jpg"], stock: 25, variants: [{ properties: { color: "Black" }, sellingPrice: 89.99, stock: 25 }], defaultSellingPrice: 89.99 },
          { id: "2", title: "Smart Watch Pro", description: "Track your fitness", costPrice: 120, images: ["watch.jpg"], stock: 15, variants: [{ properties: { color: "Silver" }, sellingPrice: 199.99, stock: 15 }], defaultSellingPrice: 199.99 },
          { id: "3", title: "Bluetooth Speaker", description: "Portable sound", costPrice: 45, images: ["speaker.jpg"], stock: 30, variants: [{ properties: { color: "Blue" }, sellingPrice: 79.99, stock: 30 }], defaultSellingPrice: 79.99 },
          { id: "4", title: "USB-C Hub", description: "Expand your connectivity", costPrice: 35, images: ["hub.jpg"], stock: 40, variants: [{ properties: { color: "Gray" }, sellingPrice: 59.99, stock: 40 }], defaultSellingPrice: 59.99 },
        ]} />
      </section>

      <Footer />
    </div>
  )
}

