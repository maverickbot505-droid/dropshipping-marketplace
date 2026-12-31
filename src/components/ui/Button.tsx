import * as React from "react"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

const buttonVariants: any = [
  { variant: "primary", size: "default" },
  { variant: "primary", size: "sm" },
  { variant: "primary", size: "lg" }
] as const

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'default',
  children, 
  ...props 
}: ButtonProps) {
  return (
    <button
      className={cn(
        buttonSizes[variant][size],
        "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

const buttonSizes = {
  default: "h-10 px-4 py-2",
  sm: "h-9 px-3 text-sm",
  lg: "h-11 px-6 text-base font-medium",
  icon: "h-10 w-10",
} as const

