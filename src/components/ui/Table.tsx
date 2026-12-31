import * as React from 'react'
import { cn } from "@/lib/utils"

export interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
  className?: string
}

export function Table({ className, children }: TableProps) {
  return (
    <div className="overflow-auto">
      <table className={cn("w-full caption-bottom text-sm", className)}>
        {children}
      </table>
    </div>
  )
}

export interface TableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  children: React.ReactNode
}

export function TableHeader({ className, children }: TableHeaderProps) {
  return (
    <thead className="[&_tr]:border-b border-b-gray-200">
      <tr className="border-b border-gray-200">
        {children}
      </tr>
    </thead>
  )
}

export interface TableHeaderCellProps extends React.THTMLAttributes<HTMLTableHeaderCellElement> {
  children: React.ReactNode
}

export function TableHeaderCell({ className, children }: TableHeaderCellProps) {
  return (
    <th 
      scope="col" 
      className={cn(
        "px-3 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500",
        className
      )}
    >
      {children}
    </th>
  )
}

export interface TableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  children: React.ReactNode
}

export function TableBody({ className, children }: TableBodyProps) {
  return (
    <tbody className="[&_tr:last-child]:border-0 border-b-gray-200">
      {children}
    </tbody>
  )
}

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  className?: string
  children: React.ReactNode
}

export function TableRow({ className, children }: TableRowProps) {
  return (
    <tr 
      className={cn(
        "h-12 border-b transition-colors hover:bg-gray-50",
        className
      )}
    >
      {children}
    </tr>
  )
}

export interface TableCellProps extends React.THTMLAttributes<HTMLTableCellElement> {
  children: React.ReactNode
}

export function TableCell({ className, children }: TableCellProps) {
  return (
    <td 
      className={cn("p-3 align-middle [&:not([class*=col-span])]:py-3.5", className)}
    >
      {children}
    </td>
  )
}
