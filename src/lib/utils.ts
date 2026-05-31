import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { OrderStatus, ServiceRequestType } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export function formatTime(dateString: string) {
  return new Date(dateString).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
}

export function timeAgo(dateString: string) {
  const diff = Date.now() - new Date(dateString).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  received: 'Order Received',
  accepted: 'Accepted',
  preparing: 'Preparing',
  ready: 'Ready',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  received: 'bg-blue-100 text-blue-700',
  accepted: 'bg-purple-100 text-purple-700',
  preparing: 'bg-amber-100 text-amber-700',
  ready: 'bg-green-100 text-green-700',
  out_for_delivery: 'bg-teal-100 text-teal-700',
  delivered: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-700',
}

export const SERVICE_REQUEST_LABELS: Record<ServiceRequestType, string> = {
  extra_towels: 'Extra Towels',
  laundry_pickup: 'Laundry Pickup',
  room_cleaning: 'Room Cleaning',
  water_bottles: 'Water Bottles',
  extra_pillows: 'Extra Pillows',
  wake_up_call: 'Wake-Up Call',
  maintenance: 'Maintenance',
  other: 'Other Request',
}

export const SERVICE_REQUEST_ICONS: Record<ServiceRequestType, string> = {
  extra_towels: '🛁',
  laundry_pickup: '👕',
  room_cleaning: '🧹',
  water_bottles: '💧',
  extra_pillows: '🛏️',
  wake_up_call: '⏰',
  maintenance: '🔧',
  other: '📋',
}

export const ORDER_STEPS: OrderStatus[] = [
  'received', 'accepted', 'preparing', 'ready', 'out_for_delivery', 'delivered'
]
