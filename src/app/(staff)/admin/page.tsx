'use client'

import { useState } from 'react'
import { mockOrders, mockMenuItems, mockRooms } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/utils'
import { LayoutDashboard, TrendingUp, Star, Users, ShoppingBag, Clock, ChefHat, BarChart3, QrCode, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { QRCodeSVG } from 'qrcode.react'

const HOURLY_DATA = [
  { hour: '7AM', orders: 3, revenue: 840 },
  { hour: '8AM', orders: 8, revenue: 2240 },
  { hour: '9AM', orders: 5, revenue: 1400 },
  { hour: '10AM', orders: 2, revenue: 560 },
  { hour: '11AM', orders: 1, revenue: 280 },
  { hour: '12PM', orders: 9, revenue: 3150 },
  { hour: '1PM', orders: 12, revenue: 4200 },
  { hour: '2PM', orders: 7, revenue: 2450 },
  { hour: '3PM', orders: 3, revenue: 1050 },
  { hour: '4PM', orders: 4, revenue: 1400 },
  { hour: '5PM', orders: 6, revenue: 2100 },
  { hour: '6PM', orders: 8, revenue: 2800 },
  { hour: '7PM', orders: 14, revenue: 4900 },
  { hour: '8PM', orders: 11, revenue: 3850 },
  { hour: '9PM', orders: 7, revenue: 2450 },
  { hour: '10PM', orders: 4, revenue: 1400 },
]

const FEEDBACK_DATA = [
  { room: '101', guest: 'Arjun Sharma', food: 5, service: 4, comment: 'The Prawn Roast was absolutely incredible. Delivery was quick!', time: '2h ago' },
  { room: '201', guest: 'Vikram & Family', food: 5, service: 5, comment: 'Best resort food we\'ve had. Kids loved the desserts!', time: '5h ago' },
  { room: '301', guest: 'Rahul & Anjali', food: 4, service: 5, comment: 'Great service, room was beautiful. Would definitely return.', time: '8h ago' },
]

export default function AdminDashboard() {
  const [activeView, setActiveView] = useState<'overview' | 'analytics' | 'feedback' | 'qr'>('overview')

  const totalRevenue = mockOrders.reduce((sum, o) => sum + o.total_amount, 0)
  const totalOrders = mockOrders.length
  const occupiedRooms = mockRooms.filter(r => r.is_occupied).length
  const avgFoodRating = 4.7
  const avgDelivery = 23

  // Popular items based on order frequency
  const itemPopularity = mockMenuItems.filter(i => i.is_popular).map(item => {
    const count = mockOrders.flatMap(o => o.items).filter(oi => oi.menu_item_id === item.id).reduce((sum, oi) => sum + oi.quantity, 0) + Math.floor(Math.random() * 15) + 5
    return { ...item, orderCount: count }
  }).sort((a, b) => b.orderCount - a.orderCount).slice(0, 6)

  const maxRevenue = Math.max(...HOURLY_DATA.map(d => d.revenue))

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
              <LayoutDashboard size={16} className="text-[#D4B16A]" />
              <span className="font-semibold">Admin Dashboard</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/kitchen" className="text-xs text-white/60 hover:text-white">Kitchen</Link>
            <Link href="/reception" className="text-xs text-white/60 hover:text-white">Reception</Link>
          </div>
        </div>
      </header>

      {/* Sub-nav */}
      <div className="bg-white border-b border-[#E8E4DE] px-6">
        <div className="max-w-7xl mx-auto flex gap-1">
          {([
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            { id: 'feedback', label: 'Feedback', icon: Star },
            { id: 'qr', label: 'QR Codes', icon: QrCode },
          ] as const).map(tab => (
            <button key={tab.id} onClick={() => setActiveView(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-b-2 transition-all ${activeView === tab.id ? 'border-[#0E4D54] text-[#0E4D54]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-6">

        {/* OVERVIEW */}
        {activeView === 'overview' && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                { label: "Today's Revenue", value: formatCurrency(totalRevenue), icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Total Orders', value: totalOrders, icon: ShoppingBag, color: 'text-amber-600', bg: 'bg-amber-50' },
                { label: 'Rooms Occupied', value: `${occupiedRooms}/${mockRooms.length}`, icon: Users, color: 'text-teal-600', bg: 'bg-teal-50' },
                { label: 'Avg Food Rating', value: `${avgFoodRating} ★`, icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-50' },
                { label: 'Avg Delivery', value: `${avgDelivery} min`, icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
              ].map(kpi => (
                <div key={kpi.label} className="bg-white rounded-2xl border border-[#E8E4DE] p-4 shadow-sm">
                  <div className={`w-9 h-9 ${kpi.bg} rounded-xl flex items-center justify-center mb-3`}>
                    <kpi.icon size={17} className={kpi.color} />
                  </div>
                  <p className="text-xl font-bold text-[#1F2937]">{kpi.value}</p>
                  <p className="text-xs text-gray-400 mt-0.5 leading-tight">{kpi.label}</p>
                </div>
              ))}
            </div>

            {/* Recent orders summary */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-[#E8E4DE] p-5 shadow-sm">
                <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                  <ShoppingBag size={15} className="text-[#0E4D54]" /> Recent Orders
                </h3>
                <div className="space-y-2">
                  {mockOrders.slice(0, 5).map(order => (
                    <div key={order.id} className="flex items-center justify-between py-2 border-b border-[#F8F6F2] last:border-0">
                      <div>
                        <span className="text-sm font-medium text-[#1F2937]">Room {order.room_number}</span>
                        <span className="text-xs text-gray-400 ml-2">{order.items.length} items</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-[#0E4D54]">{formatCurrency(order.total_amount)}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                          order.status === 'preparing' ? 'bg-amber-100 text-amber-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>{order.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Most ordered */}
              <div className="bg-white rounded-2xl border border-[#E8E4DE] p-5 shadow-sm">
                <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                  <ChefHat size={15} className="text-[#0E4D54]" /> Most Ordered Today
                </h3>
                <div className="space-y-3">
                  {itemPopularity.map((item, i) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${i === 0 ? 'bg-[#D4B16A] text-white' : i === 1 ? 'bg-gray-200 text-gray-600' : 'bg-gray-100 text-gray-400'}`}>
                        {i + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-[#1F2937] truncate">{item.name}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-[#0E4D54] rounded-full" style={{ width: `${(item.orderCount / itemPopularity[0].orderCount) * 100}%` }} />
                          </div>
                          <span className="text-[10px] text-gray-400 flex-shrink-0">{item.orderCount} orders</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#0E4D54] flex-shrink-0">{formatCurrency(item.price)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Room Revenue */}
            <div className="bg-white rounded-2xl border border-[#E8E4DE] p-5 shadow-sm">
              <h3 className="font-semibold text-[#1F2937] mb-4 flex items-center gap-2">
                <Users size={15} className="text-[#0E4D54]" /> Room-wise Spending
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {mockRooms.filter(r => r.is_occupied).map(room => {
                  const roomRevenue = mockOrders.filter(o => o.room_number === room.room_number).reduce((sum, o) => sum + o.total_amount, 0)
                  const roomOrders = mockOrders.filter(o => o.room_number === room.room_number).length
                  return (
                    <div key={room.id} className="bg-[#F8F6F2] rounded-xl p-3">
                      <p className="text-sm font-bold text-[#0E4D54]">Room {room.room_number}</p>
                      <p className="text-[10px] text-gray-400 mb-2">{room.guest_name}</p>
                      <p className="text-base font-bold text-[#1F2937]">{roomRevenue > 0 ? formatCurrency(roomRevenue) : '—'}</p>
                      <p className="text-[10px] text-gray-400">{roomOrders} orders</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* ANALYTICS */}
        {activeView === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E8E4DE] p-5 shadow-sm">
              <h3 className="font-semibold text-[#1F2937] mb-1">Peak Ordering Hours</h3>
              <p className="text-xs text-gray-400 mb-5">Revenue by hour today</p>
              <div className="flex items-end gap-1.5 h-36 overflow-x-auto pb-2">
                {HOURLY_DATA.map(d => (
                  <div key={d.hour} className="flex flex-col items-center gap-1 flex-shrink-0">
                    <span className="text-[9px] text-gray-400">{formatCurrency(d.revenue).replace('₹', '')}</span>
                    <div
                      className={`w-7 rounded-t-lg transition-all ${d.revenue >= 4000 ? 'bg-[#D4B16A]' : d.revenue >= 2500 ? 'bg-[#0E4D54]' : 'bg-[#0E4D54]/40'}`}
                      style={{ height: `${(d.revenue / maxRevenue) * 100}px` }}
                    />
                    <span className="text-[9px] text-gray-400">{d.hour}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#D4B16A] rounded" />Peak hours</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#0E4D54] rounded" />Active</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-[#0E4D54]/40 rounded" />Low</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Category breakdown */}
              <div className="bg-white rounded-2xl border border-[#E8E4DE] p-5 shadow-sm">
                <h3 className="font-semibold text-[#1F2937] mb-4">Revenue by Category</h3>
                {[
                  { name: 'Dinner', pct: 38, color: 'bg-[#0E4D54]' },
                  { name: 'Lunch', pct: 28, color: 'bg-[#1D5F56]' },
                  { name: 'Beverages', pct: 14, color: 'bg-[#D4B16A]' },
                  { name: 'Breakfast', pct: 12, color: 'bg-[#0E4D54]/50' },
                  { name: 'Snacks', pct: 5, color: 'bg-gray-300' },
                  { name: 'Desserts', pct: 3, color: 'bg-gray-200' },
                ].map(cat => (
                  <div key={cat.name} className="flex items-center gap-3 mb-2.5">
                    <div className="w-20 text-xs text-gray-500 flex-shrink-0">{cat.name}</div>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full ${cat.color} rounded-full`} style={{ width: `${cat.pct}%` }} />
                    </div>
                    <span className="text-xs font-medium text-gray-600 w-8 text-right">{cat.pct}%</span>
                  </div>
                ))}
              </div>

              {/* Service request trends */}
              <div className="bg-white rounded-2xl border border-[#E8E4DE] p-5 shadow-sm">
                <h3 className="font-semibold text-[#1F2937] mb-4">Service Request Trends</h3>
                {[
                  { label: 'Extra Towels', count: 12, icon: '🛁' },
                  { label: 'Room Cleaning', count: 9, icon: '🧹' },
                  { label: 'Water Bottles', count: 8, icon: '💧' },
                  { label: 'Maintenance', count: 5, icon: '🔧' },
                  { label: 'Wake-Up Call', count: 4, icon: '⏰' },
                ].map(sr => (
                  <div key={sr.label} className="flex items-center gap-3 mb-2.5">
                    <span className="text-base flex-shrink-0">{sr.icon}</span>
                    <div className="flex-1">
                      <p className="text-xs text-gray-600">{sr.label}</p>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mt-1">
                        <div className="h-full bg-[#1D5F56] rounded-full" style={{ width: `${(sr.count / 12) * 100}%` }} />
                      </div>
                    </div>
                    <span className="text-xs font-medium text-gray-500">{sr.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FEEDBACK */}
        {activeView === 'feedback' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Food Rating', value: '4.7', stars: 5 },
                { label: 'Service Rating', value: '4.8', stars: 5 },
                { label: 'Total Reviews', value: '24', stars: 0 },
              ].map(stat => (
                <div key={stat.label} className="bg-white rounded-2xl border border-[#E8E4DE] p-4 text-center shadow-sm">
                  <p className="text-3xl font-bold text-[#1F2937]">{stat.value}</p>
                  {stat.stars > 0 && (
                    <div className="flex justify-center gap-0.5 my-1">
                      {Array.from({ length: stat.stars }).map((_, i) => (
                        <Star key={i} size={10} className="text-[#D4B16A] fill-[#D4B16A]" />
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
            {FEEDBACK_DATA.map((fb, i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#E8E4DE] p-5 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-[#1F2937]">{fb.guest}</p>
                    <p className="text-xs text-gray-400">Room {fb.room} · {fb.time}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} size={12} className={j < fb.food ? 'text-[#D4B16A] fill-[#D4B16A]' : 'text-gray-200'} />
                      ))}
                      <span className="text-xs text-gray-400 ml-1">Food</span>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} size={12} className={j < fb.service ? 'text-teal-400 fill-teal-400' : 'text-gray-200'} />
                      ))}
                      <span className="text-xs text-gray-400 ml-1">Service</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-600 italic">"{fb.comment}"</p>
              </div>
            ))}
          </div>
        )}

        {/* QR CODES */}
        {activeView === 'qr' && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Scan any QR code with your phone — it opens the guest portal instantly.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-6 flex items-center gap-2 text-sm text-amber-700">
              <span>💡</span>
              <span>These are <strong>real scannable QR codes</strong>. Point your phone camera at any one to try the guest experience live.</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {mockRooms.map(room => {
                const guestUrl = typeof window !== 'undefined'
                  ? `${window.location.origin}/room/${room.room_number}`
                  : `http://localhost:3000/room/${room.room_number}`
                return (
                  <div key={room.id} className="bg-white rounded-2xl border border-[#E8E4DE] p-5 text-center hover:border-[#0E4D54] hover:shadow-md transition-all group">
                    {/* Real QR Code */}
                    <div className="flex justify-center mb-4">
                      <div className="p-3 bg-white rounded-xl border-2 border-[#0E4D54]/20 group-hover:border-[#0E4D54] transition-colors">
                        <QRCodeSVG
                          value={guestUrl}
                          size={120}
                          fgColor="#0E4D54"
                          bgColor="#ffffff"
                          level="M"
                        />
                      </div>
                    </div>

                    <p className="font-bold text-[#0E4D54] text-lg">Room {room.room_number}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{room.room_type}</p>
                    <div className={`mt-2 inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full ${room.is_occupied ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${room.is_occupied ? 'bg-green-500' : 'bg-gray-300'}`} />
                      {room.is_occupied ? 'Occupied' : 'Vacant'}
                    </div>

                    <div className="mt-3 flex gap-1.5">
                      <Link href={`/room/${room.room_number}`}
                        className="flex-1 flex items-center justify-center gap-1 text-[10px] font-medium text-[#0E4D54] bg-[#0E4D54]/5 hover:bg-[#0E4D54]/10 py-1.5 rounded-lg transition-colors">
                        <ExternalLink size={10} /> Open
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Instructions */}
            <div className="mt-8 bg-[#0E4D54] rounded-2xl p-6 text-white">
              <h3 className="font-semibold mb-2 flex items-center gap-2"><QrCode size={16} /> How to use these QR codes</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                {[
                  { step: '01', text: 'Print or display the QR code in the physical room (bedside table, TV unit, or door)' },
                  { step: '02', text: 'Guest opens their phone camera and points at the QR code — no app needed' },
                  { step: '03', text: 'Guest portal opens instantly in their browser — they can browse, order, and track' },
                ].map(s => (
                  <div key={s.step} className="flex gap-3">
                    <span className="text-3xl font-black text-white/20 leading-none flex-shrink-0">{s.step}</span>
                    <p className="text-sm text-white/70 leading-relaxed">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
