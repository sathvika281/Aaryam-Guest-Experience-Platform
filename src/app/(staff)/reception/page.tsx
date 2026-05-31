'use client'

import { useState } from 'react'
import { mockRooms, mockOrders, mockServiceRequests } from '@/lib/mock-data'
import { Room, Order, ServiceRequest, ServiceRequestStatus } from '@/types'
import { formatCurrency, timeAgo, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS, SERVICE_REQUEST_LABELS, SERVICE_REQUEST_ICONS } from '@/lib/utils'
import { Hotel, Users, ShoppingBag, Bell, CheckCircle2, Clock, ChevronRight, Wifi } from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'

export default function ReceptionDashboard() {
  const [orders] = useState<Order[]>(mockOrders)
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>(mockServiceRequests)
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)

  const occupiedRooms = mockRooms.filter(r => r.is_occupied)
  const activeOrders = orders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled')
  const pendingServices = serviceRequests.filter(s => s.status === 'pending')
  const todayRevenue = orders.reduce((sum, o) => sum + o.total_amount, 0)

  function updateServiceStatus(id: string, status: ServiceRequestStatus) {
    setServiceRequests(prev => prev.map(s => s.id === id ? { ...s, status, updated_at: new Date().toISOString() } : s))
    toast.success(`Service request updated to ${status}`)
  }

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
              <Wifi size={16} className="text-[#D4B16A]" />
              <span className="font-semibold">Reception Dashboard</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg text-xs">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Live
            </div>
            <Link href="/kitchen" className="text-xs text-white/60 hover:text-white">Kitchen →</Link>
            <Link href="/admin" className="text-xs text-white/60 hover:text-white">Admin →</Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* Overview Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Occupied Rooms', value: `${occupiedRooms.length}/${mockRooms.length}`, icon: Hotel, color: 'bg-teal-50 text-teal-600 border-teal-100' },
            { label: 'Active Orders', value: activeOrders.length, icon: ShoppingBag, color: 'bg-amber-50 text-amber-600 border-amber-100' },
            { label: 'Pending Requests', value: pendingServices.length, icon: Bell, color: 'bg-red-50 text-red-600 border-red-100' },
            { label: "Today's Revenue", value: formatCurrency(todayRevenue), icon: CheckCircle2, color: 'bg-green-50 text-green-600 border-green-100' },
          ].map(card => (
            <div key={card.label} className={`bg-white rounded-2xl border ${card.color.split(' ')[2]} p-4 shadow-sm`}>
              <div className={`w-9 h-9 ${card.color.split(' ').slice(0, 2).join(' ')} rounded-xl flex items-center justify-center mb-3`}>
                <card.icon size={17} />
              </div>
              <p className="text-xl font-bold text-[#1F2937]">{card.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{card.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Room Status */}
          <div className="lg:col-span-1">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Hotel size={14} /> Room Status
            </h2>
            <div className="space-y-2">
              {mockRooms.map(room => (
                <button key={room.id} onClick={() => setSelectedRoom(selectedRoom?.id === room.id ? null : room)}
                  className={`w-full bg-white rounded-2xl border p-3 text-left hover:shadow-md transition-all ${selectedRoom?.id === room.id ? 'border-[#0E4D54] ring-1 ring-[#0E4D54]/20' : 'border-[#E8E4DE]'}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold ${room.is_occupied ? 'bg-[#0E4D54] text-white' : 'bg-gray-100 text-gray-400'}`}>
                        {room.room_number}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#1F2937]">{room.room_type}</p>
                        {room.is_occupied && room.guest_name && (
                          <p className="text-[10px] text-gray-400">{room.guest_name}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {orders.some(o => o.room_number === room.room_number && o.status !== 'delivered') && (
                        <span className="w-2 h-2 bg-amber-400 rounded-full" title="Active order" />
                      )}
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${room.is_occupied ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                        {room.is_occupied ? 'Occupied' : 'Vacant'}
                      </span>
                    </div>
                  </div>
                  {selectedRoom?.id === room.id && room.is_occupied && (
                    <div className="mt-3 pt-3 border-t border-[#F0EDE8] space-y-1 text-xs text-gray-500">
                      <p>Check-in: {room.check_in}</p>
                      <p>Check-out: {room.check_out}</p>
                      <div className="mt-2 flex gap-2">
                        <Link href={`/room/${room.room_number}`}
                          className="flex-1 bg-[#0E4D54] text-white py-1.5 rounded-lg text-center font-medium">
                          View Guest Portal
                        </Link>
                      </div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Active Orders + Service Requests */}
          <div className="lg:col-span-2 space-y-6">
            {/* Active Orders */}
            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                <ShoppingBag size={14} /> Active Orders
              </h2>
              <div className="space-y-3">
                {activeOrders.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-[#E8E4DE] p-8 text-center text-gray-300 text-sm">No active orders</div>
                ) : (
                  activeOrders.map(order => (
                    <div key={order.id} className="bg-white rounded-2xl border border-[#E8E4DE] p-4 shadow-sm">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-[#1F2937]">Room {order.room_number}</span>
                            {order.guest_name && <span className="text-xs text-gray-400">· {order.guest_name}</span>}
                          </div>
                          <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                            <Clock size={10} /> {timeAgo(order.created_at)} · {order.items.length} items
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${ORDER_STATUS_COLORS[order.status]}`}>
                            {ORDER_STATUS_LABELS[order.status]}
                          </span>
                          <span className="text-sm font-bold text-[#0E4D54]">{formatCurrency(order.total_amount)}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {order.items.map(item => (
                          <span key={item.id} className="text-xs bg-gray-50 border border-gray-100 text-gray-600 px-2 py-0.5 rounded-lg">
                            {item.quantity}× {item.menu_item?.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Service Requests */}
            <div>
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Bell size={14} /> Service Requests
              </h2>
              <div className="space-y-3">
                {serviceRequests.map(req => (
                  <div key={req.id} className={`bg-white rounded-2xl border p-4 shadow-sm ${req.status === 'pending' ? 'border-amber-200' : req.status === 'in_progress' ? 'border-blue-200' : 'border-green-200'}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{SERVICE_REQUEST_ICONS[req.request_type]}</div>
                        <div>
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="font-semibold text-sm text-[#1F2937]">Room {req.room_number}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                              req.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                              req.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                              'bg-green-100 text-green-700'
                            }`}>{req.status === 'in_progress' ? 'In Progress' : req.status.charAt(0).toUpperCase() + req.status.slice(1)}</span>
                          </div>
                          <p className="text-sm text-gray-600">{SERVICE_REQUEST_LABELS[req.request_type]}</p>
                          {req.notes && <p className="text-xs text-gray-400 mt-0.5">"{req.notes}"</p>}
                          <p className="text-[10px] text-gray-300 mt-1">{timeAgo(req.created_at)}</p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {req.status === 'pending' && (
                          <button onClick={() => updateServiceStatus(req.id, 'in_progress')}
                            className="text-xs bg-[#0E4D54] text-white px-3 py-1.5 rounded-lg font-medium hover:bg-[#0a3a40]">
                            Assign
                          </button>
                        )}
                        {req.status === 'in_progress' && (
                          <button onClick={() => updateServiceStatus(req.id, 'completed')}
                            className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg font-medium hover:bg-green-700">
                            Complete
                          </button>
                        )}
                        {req.status === 'completed' && (
                          <span className="text-xs text-green-600 font-medium">✓ Done</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
