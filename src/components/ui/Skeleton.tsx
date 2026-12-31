import * as React from 'react'
import { cn } from "@/lib/utils"

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string
}

export function Skeleton({ className, children }: SkeletonProps) {
  return (
    <div 
      className={cn("animate-pulse rounded-md bg-gray-200 dark:bg-gray-700", className)}
    >
      {children || null}
    </div>
  )
}

export const SKELETON_VARIANTS = {
  CIRCLE: 'rounded-full',
  SQUARE: 'rounded',
  RECTANGLE: 'rounded-md'
} as const

export function SkeletonCircle({ className, size }: { className?: string; size?: string }) {
  return <Skeleton className={cn(SKELETON_VARIANTS.CIRCLE, size || 'h-96 w-96')} />
}

export function SkeletonSquare({ className, size }: { className?: string; size?: string }) {
  return <Skeleton className={cn(SKELETON_VARIANTS.SQUARE, size || 'h-10 w-32')} />
}
