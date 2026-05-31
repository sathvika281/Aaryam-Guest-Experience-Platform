'use client'

import { useState } from 'react'
import { mockOrders } from '@/lib/mock-data'
import { Order, OrderStatus } from '@/types'
import { formatCurrency, timeAgo, ORDER_STATUS_LABELS } from '@/lib/utils'
import { ChefHat, Clock, ArrowRight, AlertCircle, CheckCheck, Flame, Package, Bike } from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'

const KANBAN_COLUMNS: { status: OrderStatus; label: string; icon: React.ElementType; color: string; bg: string }[] = [
  { status: 'received', label: 'New Orders', icon: Package, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' },
  { status: 'preparing', label: 'Preparing', icon: Flame, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
  { status: 'ready', label: 'Ready', icon: CheckCheck, color: 'text-green-600', bg: 'bg-green-50 border-green-200' },
  { status: 'out_for_delivery', label: 'Delivering', icon: Bike, color: 'text-teal-600', bg: 'bg-teal-50 border-teal-200' },
]

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  received: 'accepted',
  accepted: 'preparing',
  preparing: 'ready',
  ready: 'out_for_delivery',
  out_for_delivery: 'delivered',
}

const ACTION_LABELS: Partial<Record<OrderStatus, string>> = {
  received: 'Accept Order',
  accepted: 'Start Preparing',
  preparing: 'Mark Ready',
  ready: 'Send for Delivery',
  out_for_delivery: 'Mark Delivered',
}

export default function KitchenDashboard() {
  const [orders, setOrders] = useState<Order[]>([
    ...mockOrders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled'),
    // Add an 'accepted' order too
    {
      ...mockOrders[4],
      id: 'o6',
      room_number: '402',
      status: 'accepted',
      created_at: new Date(Date.now() - 8 * 60000).toISOString(),
    }
  ])

  function advanceOrder(orderId: string, currentStatus: OrderStatus) {
    const next = NEXT_STATUS[currentStatus]
    if (!next) return
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: next, updated_at: new Date().toISOString() } : o))
    toast.success(`Order #${orderId.slice(-4).toUpperCase()} → ${ORDER_STATUS_LABELS[next]}`)
  }

  const getOrdersByStatus = (status: OrderStatus) =>
    orders.filter(o => o.status === status || (status === 'received' && o.status === 'accepted'))

  const totalActive = orders.length
  const avgTime = 22

  return (
    <div className="min-h-screen bg-[#F8F6F2]">
      {/* Header */}
      <header className="bg-[#0E4D54] text-white px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#D4B16A] flex items-center justify-center">
                <span className="text-[#0E4D54] font-bold text-xs">A</span>
              </div>
              <span className="text-xs text-white/60 tracking-widest uppercase hidden sm:block">Aaryam Resorts</span>
            </Link>
            <span className="text-white/30">·</span>
            <div className="flex items-center gap-2">
              <ChefHat size={16} className="text-[#D4B16A]" />
              <span className="font-semibold">Kitchen Dashboard</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs">Live</span>
            </div>
            <Link href="/reception" className="text-xs text-white/60 hover:text-white">Reception →</Link>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="bg-white border-b border-[#E8E4DE] px-6 py-4">
        <div className="max-w-7xl mx-auto flex gap-6 overflow-x-auto">
          {[
            { label: 'Active Orders', value: totalActive, icon: Package, color: 'text-blue-600' },
            { label: 'Avg Prep Time', value: `${avgTime}m`, icon: Clock, color: 'text-amber-600' },
            { label: 'Ready to Deliver', value: getOrdersByStatus('ready').length, icon: CheckCheck, color: 'text-green-600' },
            { label: 'On the Way', value: getOrdersByStatus('out_for_delivery').length, icon: Bike, color: 'text-teal-600' },
          ].map(stat => (
            <div key={stat.label} className="flex items-center gap-3 flex-shrink-0">
              <div className="w-9 h-9 bg-gray-50 rounded-xl flex items-center justify-center">
                <stat.icon size={16} className={stat.color} />
              </div>
              <div>
                <p className="text-lg font-bold text-[#1F2937]">{stat.value}</p>
                <p className="text-xs text-gray-400">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kanban Board */}
      <main className="p-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KANBAN_COLUMNS.map(col => {
            const colOrders = getOrdersByStatus(col.status)
            return (
              <div key={col.status} className="flex flex-col">
                <div className={`flex items-center gap-2 mb-3 px-3 py-2 rounded-xl border ${col.bg}`}>
                  <col.icon size={15} className={col.color} />
                  <span className={`text-sm font-semibold ${col.color}`}>{col.label}</span>
                  <span className={`ml-auto text-xs font-bold ${col.color} bg-white/60 px-2 py-0.5 rounded-full`}>
                    {colOrders.length}
                  </span>
                </div>

                <div className="space-y-3 flex-1">
                  {colOrders.length === 0 && (
                    <div className="bg-white/50 border border-dashed border-gray-200 rounded-2xl p-6 text-center">
                      <p className="text-xs text-gray-300">No orders</p>
                    </div>
                  )}
                  {colOrders.map(order => (
                    <div key={order.id} className="bg-white rounded-2xl border border-[#E8E4DE] shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                      {/* Order Header */}
                      <div className="px-4 pt-3 pb-2 border-b border-[#F0EDE8]">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-bold text-[#1F2937] text-sm">Room {order.room_number}</p>
                            {order.guest_name && <p className="text-xs text-gray-400">{order.guest_name}</p>}
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-bold text-[#0E4D54]">{formatCurrency(order.total_amount)}</p>
                            <p className="text-[10px] text-gray-400 flex items-center gap-0.5 justify-end">
                              <Clock size={9} /> {timeAgo(order.created_at)}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="px-4 py-2">
                        {order.items.map(item => (
                          <div key={item.id} className="flex items-center gap-2 py-1">
                            <span className="w-5 h-5 bg-[#0E4D54]/10 text-[#0E4D54] text-xs rounded-full flex items-center justify-center font-bold flex-shrink-0">
                              {item.quantity}
                            </span>
                            <span className="text-xs text-gray-600 truncate">{item.menu_item?.name}</span>
                          </div>
                        ))}
                        {order.special_instructions && (
                          <div className="mt-2 bg-amber-50 rounded-lg px-2.5 py-1.5 flex items-start gap-1.5">
                            <AlertCircle size={11} className="text-amber-500 mt-0.5 flex-shrink-0" />
                            <p className="text-[10px] text-amber-700 leading-tight">{order.special_instructions}</p>
                          </div>
                        )}
                      </div>

                      {/* Action */}
                      {ACTION_LABELS[order.status] && (
                        <div className="px-4 pb-3">
                          <button
                            onClick={() => advanceOrder(order.id, order.status)}
                            className="w-full bg-[#0E4D54] text-white text-xs py-2.5 rounded-xl font-semibold hover:bg-[#0a3a40] transition-colors flex items-center justify-center gap-1.5">
                            {ACTION_LABELS[order.status]}
                            <ArrowRight size={12} />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Delivered Today */}
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
            <CheckCheck size={14} /> Delivered Today
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {mockOrders.filter(o => o.status === 'delivered').map(order => (
              <div key={order.id} className="bg-white/70 rounded-2xl border border-[#E8E4DE] px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#1F2937]">Room {order.room_number}</p>
                  <p className="text-xs text-gray-400">{order.items.length} items · {formatCurrency(order.total_amount)}</p>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-medium">✓ Delivered</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
