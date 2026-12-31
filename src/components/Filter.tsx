import * as React from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FilterItemProps {
  label: string
  checked?: boolean
  onChange?: (checked: boolean) => void
}

export function FilterCheckbox({ 
  label, 
  checked = false, 
  onChange 
}: FilterItemProps) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <div className="relative flex h-5 w-5 items-center justify-center">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          onChange={(e) => onChange?.(e.target.checked)}
        />
        <div className="h-[15px] w-[15px] rounded bg-gray-200 transition-all peer-checked:bg-indigo-600">
          {checked && (
            <Check className="h-4 w-4 text-white stroke-[3px]" />
          )}
        </div>
      </div>
      <span className={cn(
        "text-sm font-medium transition-colors",
        checked ? 'text-gray-900' : 'text-gray-600 group-hover:text-gray-900'
      )}>
        {label}
      </span>
    </label>
  )
}

interface PriceRangeInputProps {
  value?: number
  onChange?: (value: number) => void
}

export function PriceRangeSlider({ 
  value = 100, 
  onChange 
}: PriceRangeInputProps) {
  return (
    <div className="relative w-full">
      <input
        type="range"
        min="0"
        max="1000"
        step="10"
        value={value}
        onChange={(e) => onChange?.(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-indigo-600"
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700">
          
        </span>
      </div>
    </div>
  )
}

interface CategoryItemProps {
  label: string
  checked?: boolean
  onChange?: (checked: boolean) => void
}

export function CategoryCheckbox({ 
  label, 
  checked = false,
  onChange 
}: CategoryItemProps) {
  return (
    <label className="flex items-center justify-between rounded-lg border border-gray-200 p-4 cursor-pointer hover:border-indigo-300 transition-colors group">
      <input
        type="radio"
        name="category-filter"
        className="peer sr-only"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <div className="flex flex-col">
        <span className="text-base font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
          {label}
        </span>
        <span className="text-sm text-muted-foreground">24 products</span>
      </div>
      <div className={cn(
        "h-5 w-5 rounded-full border-2 flex items-center justify-center transition-colors",
        checked ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300 group-hover:border-indigo-400'
      )}>
        {checked && (
          <Check className="h-3 w-3 text-white" />
        )}
      </div>
    </label>
  )
}
