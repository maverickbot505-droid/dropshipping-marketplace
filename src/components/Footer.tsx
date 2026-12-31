import { cn } from "@/lib/utils"
import Link from 'next/link'

interface FooterProps {
  className?: string
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn("border-t py-6 md:py-8 bg-white", className)}>
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          &copy; {new Date().getFullYear()} Marketing Ads Scope. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
