import { Button } from '@/components/ui/Button'
import Link from 'next/link'

interface HeroProps {
  title: string
  subtitle?: string
  backgroundImage?: string
  ctaText: string
  ctaLink: string
}

export function HeroSection({ 
  title, 
  subtitle = 'Discover amazing products',
  backgroundImage,
  ctaText, 
  ctaLink 
}: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-16 sm:py-24">
      {/* Decorative elements */}
      <div className="absolute -top-4 -left-4 h-32 w-32 rounded-full bg-gradient-to-r from-indigo-300/50 to-purple-300/50 blur-3xl" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 h-64 w-64 rounded-full bg-gradient-to-r from-purple-300/50 to-pink-300/50 blur-3xl" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        {/* Title */}
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6 animate-fade-in-up">
          {title}
        </h1>
        
        {/* Subtitle */}
        <p className="mx-auto max-w-xl text-lg sm:text-xl text-muted-foreground mb-8">
          {subtitle}
        </p>
        
        {/* CTA Button */}
        <div className="flex justify-center gap-4">
          <Link href={ctaLink}>
            <Button size="lg" variant="primary" className="group">
              Shop Now
              <svg className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Button>
          </Link>
          
          {ctaLink !== ctaLink && (
            <Link href="/products">
              <Button variant="outline" size="lg">
                Browse Categories
              </Button>
            </Link>
          )}
        </div>
        
        {/* Trust badges */}
        <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Secure Checkout
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-5 w-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Fast Shipping
          </div>
        </div>
      </div>
    </section>
  )
}
