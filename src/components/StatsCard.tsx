import { cn } from "@/lib/utils"

interface StatProps {
  label: string
  value: string | number
  trend?: number
  type?: 'success' | 'warning' | 'neutral' | 'info'
}

export function StatsCard({ 
  label, 
  value, 
  trend = 0, 
  type = 'neutral' 
}: StatProps) {
  const getTrendIcon = (trend: number) => {
    if (trend > 0) return (
      <svg className="ml-1 h-3 w-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    )
    if (trend < 0) return (
      <svg className="ml-1 h-3 w-3 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7 7m0 0l-7 7m7-7v-18" />
      </svg>
    )
    return null
  }

  const getTypeStyles = () => {
    const types = {
      success: 'bg-green-50 border-green-200',
      warning: 'bg-yellow-50 border-yellow-200',
      neutral: 'bg-gray-50 border-gray-200',
      info: 'bg-blue-50 border-blue-200',
    }
    return types[type] || 'bg-gray-50 border-gray-200'
  }

  return (
    <div className={cn(
      "rounded-xl border p-6 transition-shadow hover:shadow-md",
      getTypeStyles()
    )}>
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-2 text-3xl font-bold text-gray-900">
        {typeof value === 'number' ? value.toLocaleString() : value}
      </div>
      {trend !== 0 && (
        <div className={cn(
          "flex items-center mt-1 text-sm font-medium",
          trend > 0 ? 'text-green-600' : trend < 0 ? 'text-red-600' : 'text-gray-500'
        )}>
          {getTrendIcon(trend)}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
  )
}
