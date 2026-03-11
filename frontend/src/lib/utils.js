import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num) {
  if (num === null || num === undefined || num === 0) return '0'
  return new Intl.NumberFormat('ar-YE', { maximumFractionDigits: 0 }).format(num)
}
