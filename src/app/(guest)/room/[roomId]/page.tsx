'use client'

import { useState, use } from 'react'
import { mockRooms, mockMenuItems, mockCategories } from '@/lib/mock-data'
import { MenuItem, CartItem, ServiceRequestType, Order, OrderStatus } from '@/types'
import { formatCurrency, ORDER_STATUS_LABELS, ORDER_STEPS } from '@/lib/utils'
import { Star, Clock, Minus, Plus, X, Send, CheckCircle2, ChefHat, Bike, Package, Bell } from 'lucide-react'
import { toast } from 'sonner'
import Image from 'next/image'

const SERVICE_REQUESTS: { type: ServiceRequestType; label: string; icon: string }[] = [
  { type: 'extra_towels', label: 'Extra Towels', icon: '🛁' },
  { type: 'water_bottles', label: 'Water Bottles', icon: '💧' },
  { type: 'room_cleaning', label: 'Room Cleaning', icon: '🧹' },
  { type: 'extra_pillows', label: 'Extra Pillows', icon: '🛏️' },
  { type: 'laundry_pickup', label: 'Laundry Pickup', icon: '👕' },
  { type: 'wake_up_call', label: 'Wake-Up Call', icon: '⏰' },
  { type: 'maintenance', label: 'Maintenance', icon: '🔧' },
]

type Tab = 'menu' | 'cart' | 'orders' | 'services' | 'concierge'

export default function GuestPortal({ params }: { params: Promise<{ roomId: string }> }) {
  const { roomId } = use(params)
  const room = mockRooms.find(r => r.room_number === roomId) || mockRooms[0]

  const [activeTab, setActiveTab] = useState<Tab>('menu')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [cart, setCart] = useState<CartItem[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [specialNote, setSpecialNote] = useState('')
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: "Namaste! 🙏 I'm your Aaryam concierge. How can I assist you today? You can ask me about our menu, resort amenities, or any special requests!" }
  ])
  const [chatInput, setChatInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const [serviceRequested, setServiceRequested] = useState<ServiceRequestType | null>(null)
  const [feedbackOrder, setFeedbackOrder] = useState<Order | null>(null)
  const [feedbackFood, setFeedbackFood] = useState(0)
  const [feedbackService, setFeedbackService] = useState(0)
  const [feedbackComment, setFeedbackComment] = useState('')
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<Set<string>>(new Set())

  const categories: { id: string; name: string; emoji: string }[] = [
    { id: 'all', name: 'All Items', emoji: '🍽️' },
    ...mockCategories,
  ]

  const filteredItems = selectedCategory === 'all'
    ? mockMenuItems
    : mockMenuItems.filter(i => i.category_id === selectedCategory)

  const chefsSpecials = mockMenuItems.filter(i => i.is_chefs_special).slice(0, 3)

  const cartTotal = cart.reduce((sum, i) => sum + i.menu_item.price * i.quantity, 0)
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0)

  function addToCart(item: MenuItem, instructions = '') {
    setCart(prev => {
      const existing = prev.find(c => c.menu_item.id === item.id)
      if (existing) return prev.map(c => c.menu_item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c)
      return [...prev, { menu_item: item, quantity: 1, special_instructions: instructions }]
    })
    toast.success(`${item.name} added to cart`, { description: `₹${item.price}` })
  }

  function removeFromCart(itemId: string) {
    setCart(prev => {
      const existing = prev.find(c => c.menu_item.id === itemId)
      if (existing && existing.quantity > 1) return prev.map(c => c.menu_item.id === itemId ? { ...c, quantity: c.quantity - 1 } : c)
      return prev.filter(c => c.menu_item.id !== itemId)
    })
  }

  function placeOrder() {
    if (cart.length === 0) return
    const newOrder: Order = {
      id: `o${Date.now()}`,
      room_id: room.id,
      room_number: room.room_number,
      guest_name: room.guest_name,
      items: cart.map((c, i) => ({
        id: `oi${i}`,
        order_id: `o${Date.now()}`,
        menu_item_id: c.menu_item.id,
        menu_item: c.menu_item,
        quantity: c.quantity,
        unit_price: c.menu_item.price,
        special_instructions: c.special_instructions,
      })),
      total_amount: cartTotal,
      status: 'received',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      estimated_delivery_minutes: 25,
    }
    setOrders(prev => [newOrder, ...prev])
    setCart([])
    setActiveTab('orders')
    toast.success('Order placed!', { description: 'Kitchen has received your order' })

    // Simulate status progression
    const statuses: OrderStatus[] = ['accepted', 'preparing', 'ready', 'out_for_delivery', 'delivered']
    statuses.forEach((status, idx) => {
      setTimeout(() => {
        setOrders(prev => prev.map(o => o.id === newOrder.id ? { ...o, status, updated_at: new Date().toISOString() } : o))
        if (status === 'delivered') {
          setTimeout(() => setFeedbackOrder(newOrder), 1500)
        }
      }, (idx + 1) * 8000)
    })
  }

  async function sendConciergeMessage() {
    if (!chatInput.trim()) return
    const userMsg = chatInput.trim()
    setChatInput('')
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }])
    setChatLoading(true)

    // Smart mock responses
    const lower = userMsg.toLowerCase()
    let reply = ''
    if (lower.includes('special') || lower.includes('today')) {
      reply = "Today's specials are our **Kerala Prawn Roast** (₹520) and the **Bamboo Shoot Curry** (₹280) — a rare tribal recipe! The Chef also recommends the **Grilled Chicken with Forest Herbs**. Shall I add any to your cart? 🌿"
    } else if (lower.includes('dinner') || lower.includes('late') || lower.includes('11')) {
      reply = "Our room service runs until midnight! For late dinner, I'd recommend the **Grilled Chicken with Forest Herbs** or **Dal Makhani & Jeera Rice**. Both are comforting and freshly prepared. 🌙"
    } else if (lower.includes('breakfast')) {
      reply = "Breakfast is served 7 AM – 11 AM. Our **Aaryam Special Breakfast Platter** (idli, vada, dosa) is a guest favourite! We also have fruit bowls, omelettes, and filter coffee. ☀️"
    } else if (lower.includes('wifi') || lower.includes('password')) {
      reply = "The Wi-Fi network is **Aaryam_Resorts** and the password is **aaryam2026**. You should see it in your room welcome kit too! 📶"
    } else if (lower.includes('pool') || lower.includes('spa') || lower.includes('activity')) {
      reply = "Our pool is open 7 AM – 9 PM. The Spa (The Forest Retreat) operates 9 AM – 8 PM — I recommend the Ayurvedic Rejuvenation package! Nature walks are available at 6 AM and 5 PM. 🌲"
    } else if (lower.includes('checkout') || lower.includes('check out')) {
      reply = "Check-out is at 11 AM. If you need a late check-out, please contact reception and we'll try our best to accommodate. Need anything else before you leave? 🙏"
    } else if (lower.includes('veg') || lower.includes('vegetarian')) {
      reply = "We have an excellent vegetarian selection! Highlights include the **Thali of the Day**, **Paneer Butter Masala**, **Bamboo Shoot Curry**, and all our breakfast items. All veg items are marked with 🌿 on the menu."
    } else {
      reply = "Thank you for your message! For immediate assistance, you can also use the Services tab to request housekeeping, towels, or maintenance. Is there anything specific about our menu or resort I can help with? 🙏"
    }

    await new Promise(r => setTimeout(r, 1200))
    setChatLoading(false)
    setChatMessages(prev => [...prev, { role: 'ai', text: reply }])
  }

  const stepIndex = (status: OrderStatus) => ORDER_STEPS.indexOf(status)

  return (
    <div className="min-h-screen bg-[#F8F6F2] flex flex-col max-w-md mx-auto relative">
      {/* Header */}
      <header className="bg-[#0E4D54] text-white px-4 pt-8 pb-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, #D4B16A 0%, transparent 50%)' }} />
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#D4B16A] flex items-center justify-center">
                <span className="text-[#0E4D54] font-bold text-xs">A</span>
              </div>
              <span className="text-xs text-white/70 tracking-widest uppercase">Aaryam Resorts</span>
            </div>
            <button className="text-white/60 hover:text-white">
              <Bell size={18} />
            </button>
          </div>
          <h1 className="font-[family-name:var(--font-playfair)] text-2xl font-bold">
            Welcome{room.guest_name ? `, ${room.guest_name.split(' ')[0]}` : ''} 🙏
          </h1>
          <p className="text-white/60 text-sm mt-1">Room {room.room_number} · {room.room_type}</p>
        </div>
      </header>

      {/* Tab Bar */}
      <div className="bg-white border-b border-[#E8E4DE] px-2 py-2 flex gap-1 sticky top-0 z-20 shadow-sm">
        {([
          { id: 'menu', label: 'Menu', emoji: '🍽️' },
          { id: 'cart', label: `Cart${cartCount > 0 ? ` (${cartCount})` : ''}`, emoji: '🛒' },
          { id: 'orders', label: 'Orders', emoji: '📦' },
          { id: 'services', label: 'Services', emoji: '🔔' },
          { id: 'concierge', label: 'AI Chat', emoji: '💬' },
        ] as { id: Tab; label: string; emoji: string }[]).map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex-1 text-xs py-2 px-1 rounded-lg font-medium transition-all ${activeTab === tab.id ? 'bg-[#0E4D54] text-white' : 'text-gray-500 hover:bg-gray-50'}`}>
            <div className="text-base">{tab.emoji}</div>
            <div className="truncate">{tab.label}</div>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-8">

        {/* MENU TAB */}
        {activeTab === 'menu' && (
          <div>
            {/* Smart Recommendations */}
            <div className="px-4 pt-5 pb-3">
              <div className="flex items-center gap-2 mb-3">
                <Star size={14} className="text-[#D4B16A] fill-[#D4B16A]" />
                <span className="text-xs font-semibold text-[#1F2937] uppercase tracking-widest">Chef's Specials</span>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4">
                {chefsSpecials.map(item => (
                  <button key={item.id} onClick={() => setSelectedItem(item)}
                    className="flex-shrink-0 w-44 bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E8E4DE] text-left">
                    <div className="relative h-24 bg-gray-100">
                      <Image src={item.image_url} alt={item.name} fill className="object-cover" unoptimized />
                      <div className="absolute top-2 left-2">
                        <span className="bg-[#D4B16A] text-white text-[10px] px-2 py-0.5 rounded-full font-semibold">Chef's Pick</span>
                      </div>
                    </div>
                    <div className="p-3">
                      <p className="text-xs font-semibold text-[#1F2937] leading-tight">{item.name}</p>
                      <p className="text-xs text-[#0E4D54] font-bold mt-1">{formatCurrency(item.price)}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto px-4 pb-3 -mx-0">
              {categories.map(cat => (
                <button key={cat.id} onClick={() => setSelectedCategory(cat.id)}
                  className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition-all ${selectedCategory === cat.id ? 'bg-[#0E4D54] text-white' : 'bg-white border border-[#E8E4DE] text-gray-600'}`}>
                  {cat.emoji} {cat.name}
                </button>
              ))}
            </div>

            {/* Menu Items */}
            <div className="px-4 space-y-3">
              {filteredItems.map(item => {
                const inCart = cart.find(c => c.menu_item.id === item.id)
                return (
                  <div key={item.id} className="bg-white rounded-2xl border border-[#E8E4DE] overflow-hidden flex shadow-sm">
                    <button className="flex-1 flex gap-3 p-3 text-left" onClick={() => setSelectedItem(item)}>
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                        <Image src={item.image_url} alt={item.name} fill className="object-cover" unoptimized />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start gap-1 flex-wrap mb-0.5">
                          <span className={`text-[10px] ${item.is_veg ? 'text-green-600' : 'text-red-500'}`}>
                            {item.is_veg ? '🌿 Veg' : '🍖 Non-Veg'}
                          </span>
                          {item.is_popular && <span className="text-[10px] text-amber-600 font-medium">⭐ Popular</span>}
                        </div>
                        <p className="text-sm font-semibold text-[#1F2937] leading-tight">{item.name}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5 line-clamp-2">{item.description}</p>
                        <div className="flex items-center gap-3 mt-1.5">
                          <span className="text-sm font-bold text-[#0E4D54]">{formatCurrency(item.price)}</span>
                          <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                            <Clock size={10} /> {item.prep_time_minutes} min
                          </span>
                        </div>
                      </div>
                    </button>
                    <div className="flex items-center pr-3">
                      {inCart ? (
                        <div className="flex items-center gap-2">
                          <button onClick={() => removeFromCart(item.id)} className="w-7 h-7 bg-[#0E4D54]/10 rounded-full flex items-center justify-center text-[#0E4D54]">
                            <Minus size={12} />
                          </button>
                          <span className="text-sm font-bold text-[#0E4D54] w-4 text-center">{inCart.quantity}</span>
                          <button onClick={() => addToCart(item)} className="w-7 h-7 bg-[#0E4D54] rounded-full flex items-center justify-center text-white">
                            <Plus size={12} />
                          </button>
                        </div>
                      ) : (
                        <button onClick={() => addToCart(item)}
                          className="w-8 h-8 bg-[#0E4D54] rounded-full flex items-center justify-center text-white hover:bg-[#0a3a40] transition-colors">
                          <Plus size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* CART TAB */}
        {activeTab === 'cart' && (
          <div className="px-4 pt-5">
            {cart.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🛒</div>
                <p className="text-gray-500 font-medium">Your cart is empty</p>
                <p className="text-gray-400 text-sm mt-1">Add items from the menu</p>
                <button onClick={() => setActiveTab('menu')} className="mt-6 bg-[#0E4D54] text-white px-6 py-2.5 rounded-xl text-sm font-medium">
                  Browse Menu
                </button>
              </div>
            ) : (
              <div>
                <h2 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[#1F2937] mb-4">Your Order</h2>
                <div className="space-y-3 mb-6">
                  {cart.map(item => (
                    <div key={item.menu_item.id} className="bg-white rounded-2xl p-4 border border-[#E8E4DE] flex items-center gap-3">
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                        <Image src={item.menu_item.image_url} alt={item.menu_item.name} fill className="object-cover" unoptimized />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-[#1F2937]">{item.menu_item.name}</p>
                        <p className="text-sm text-[#0E4D54] font-bold">{formatCurrency(item.menu_item.price * item.quantity)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => removeFromCart(item.menu_item.id)} className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center">
                          <Minus size={12} className="text-gray-600" />
                        </button>
                        <span className="text-sm font-bold text-[#1F2937] w-4 text-center">{item.quantity}</span>
                        <button onClick={() => addToCart(item.menu_item)} className="w-7 h-7 bg-[#0E4D54] rounded-full flex items-center justify-center">
                          <Plus size={12} className="text-white" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-2xl p-4 border border-[#E8E4DE] mb-4">
                  <p className="text-xs font-medium text-gray-500 mb-2">Special Instructions</p>
                  <textarea value={specialNote} onChange={e => setSpecialNote(e.target.value)}
                    placeholder="No onions, extra spicy, allergy info..."
                    className="w-full text-sm border border-[#E8E4DE] rounded-xl p-3 resize-none h-20 focus:outline-none focus:ring-2 focus:ring-[#0E4D54]/20 text-[#1F2937]" />
                </div>

                <div className="bg-[#0E4D54]/5 rounded-2xl p-4 mb-6">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-medium">{formatCurrency(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-3">
                    <span className="text-gray-500">Service Charge (5%)</span>
                    <span className="font-medium">{formatCurrency(Math.round(cartTotal * 0.05))}</span>
                  </div>
                  <div className="border-t border-[#E8E4DE] pt-3 flex justify-between">
                    <span className="font-bold text-[#1F2937]">Total</span>
                    <span className="font-bold text-[#0E4D54] text-lg">{formatCurrency(Math.round(cartTotal * 1.05))}</span>
                  </div>
                </div>

                <button onClick={placeOrder}
                  className="w-full bg-[#0E4D54] text-white py-4 rounded-2xl font-semibold text-base hover:bg-[#0a3a40] transition-colors shadow-lg">
                  Place Order · {formatCurrency(Math.round(cartTotal * 1.05))}
                </button>
                <p className="text-center text-xs text-gray-400 mt-3">Payment at checkout · Billed to Room {room.room_number}</p>
              </div>
            )}
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="px-4 pt-5">
            <h2 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[#1F2937] mb-4">Your Orders</h2>
            {orders.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">📦</div>
                <p className="text-gray-500 font-medium">No orders yet</p>
                <p className="text-gray-400 text-sm mt-1">Your orders will appear here once placed</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="bg-white rounded-2xl border border-[#E8E4DE] overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-[#F0EDE8]">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs text-gray-400">Order #{order.id.slice(-4).toUpperCase()}</p>
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                          order.status === 'preparing' ? 'bg-amber-100 text-amber-700' :
                          order.status === 'out_for_delivery' ? 'bg-teal-100 text-teal-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {ORDER_STATUS_LABELS[order.status]}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">{order.items.length} item{order.items.length > 1 ? 's' : ''} · {formatCurrency(order.total_amount)}</p>
                    </div>

                    {/* Progress tracker */}
                    <div className="p-4">
                      <div className="flex items-center justify-between relative">
                        <div className="absolute left-0 right-0 top-3.5 h-0.5 bg-gray-100 -z-0" />
                        <div
                          className="absolute left-0 top-3.5 h-0.5 bg-[#0E4D54] transition-all duration-700 -z-0"
                          style={{ width: `${(stepIndex(order.status) / (ORDER_STEPS.length - 1)) * 100}%` }}
                        />
                        {ORDER_STEPS.map((step, idx) => {
                          const done = idx <= stepIndex(order.status)
                          const current = idx === stepIndex(order.status)
                          const icons = [Package, CheckCircle2, ChefHat, Star, Bike, CheckCircle2]
                          const StepIcon = icons[idx]
                          return (
                            <div key={step} className="flex flex-col items-center gap-1 z-10">
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${done ? 'bg-[#0E4D54]' : 'bg-gray-100'} ${current ? 'ring-2 ring-[#D4B16A] ring-offset-1' : ''}`}>
                                <StepIcon size={12} className={done ? 'text-white' : 'text-gray-400'} />
                              </div>
                              <span className="text-[9px] text-gray-400 text-center leading-tight w-10">{ORDER_STATUS_LABELS[step]}</span>
                            </div>
                          )
                        })}
                      </div>
                      {order.estimated_delivery_minutes && order.status !== 'delivered' && (
                        <div className="mt-4 bg-[#0E4D54]/5 rounded-xl px-3 py-2 text-xs text-[#0E4D54] font-medium flex items-center gap-1.5">
                          <Clock size={12} /> Estimated delivery in ~{order.estimated_delivery_minutes} minutes
                        </div>
                      )}
                    </div>

                    {/* Items */}
                    <div className="px-4 pb-4">
                      {order.items.map(oi => (
                        <div key={oi.id} className="flex items-center justify-between text-xs text-gray-500 py-1">
                          <span>{oi.quantity}× {oi.menu_item?.name}</span>
                          <span>{formatCurrency(oi.quantity * oi.unit_price)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === 'services' && (
          <div className="px-4 pt-5">
            <h2 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[#1F2937] mb-1">Room Services</h2>
            <p className="text-sm text-gray-400 mb-6">Select a request and our staff will be with you shortly</p>
            <div className="grid grid-cols-2 gap-3">
              {SERVICE_REQUESTS.map(sr => (
                <button key={sr.type} onClick={() => {
                  setServiceRequested(sr.type)
                  toast.success(`${sr.label} requested!`, { description: 'Staff notified — we\'ll be with you shortly' })
                  setTimeout(() => setServiceRequested(null), 4000)
                }}
                  className={`bg-white border rounded-2xl p-4 text-center hover:border-[#0E4D54] hover:shadow-md transition-all ${serviceRequested === sr.type ? 'border-green-400 bg-green-50' : 'border-[#E8E4DE]'}`}>
                  <div className="text-3xl mb-2">{sr.icon}</div>
                  <p className="text-xs font-semibold text-[#1F2937]">{sr.label}</p>
                  {serviceRequested === sr.type && (
                    <p className="text-[10px] text-green-600 mt-1">✓ Requested!</p>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-6 bg-[#0E4D54] rounded-2xl p-5 text-white">
              <p className="font-semibold mb-1">Need more help?</p>
              <p className="text-sm text-white/70 mb-3">Chat with our AI concierge or call reception</p>
              <div className="flex gap-2">
                <button onClick={() => setActiveTab('concierge')}
                  className="flex-1 bg-white/20 hover:bg-white/30 text-white text-sm py-2 rounded-xl transition-colors">
                  AI Concierge
                </button>
                <a href="tel:+91-reception" className="flex-1 bg-[#D4B16A] text-[#0E4D54] text-sm py-2 rounded-xl text-center font-medium">
                  Call Reception
                </a>
              </div>
            </div>
          </div>
        )}

        {/* CONCIERGE TAB */}
        {activeTab === 'concierge' && (
          <div className="flex flex-col h-full">
            <div className="px-4 pt-5 pb-3 bg-gradient-to-b from-[#F8F6F2] to-transparent">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#0E4D54] flex items-center justify-center text-xl">🤖</div>
                <div>
                  <p className="text-sm font-semibold text-[#1F2937]">Aaryam AI Concierge</p>
                  <p className="text-xs text-green-500 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />Online</p>
                </div>
              </div>

              <div className="space-y-3 max-h-80 overflow-y-auto">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#0E4D54] text-white rounded-br-sm'
                        : 'bg-white border border-[#E8E4DE] text-[#1F2937] rounded-bl-sm'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-[#E8E4DE] rounded-2xl rounded-bl-sm px-4 py-3">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {["What's today's special?", "Dinner at 11 PM?", "Pool timings", "Wi-Fi password"].map(q => (
                  <button key={q} onClick={() => { setChatInput(q); }}
                    className="text-xs bg-white border border-[#E8E4DE] text-gray-600 px-3 py-1.5 rounded-full hover:border-[#0E4D54] transition-colors">
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-4 pb-4 mt-4 flex gap-2">
              <input value={chatInput} onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendConciergeMessage()}
                placeholder="Ask anything about the resort..."
                className="flex-1 border border-[#E8E4DE] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0E4D54]/20 bg-white" />
              <button onClick={sendConciergeMessage} disabled={chatLoading}
                className="w-11 h-11 bg-[#0E4D54] rounded-xl flex items-center justify-center text-white disabled:opacity-50">
                <Send size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Feedback Modal */}
      {feedbackOrder && !feedbackSubmitted.has(feedbackOrder.id) && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end">
          <div className="bg-white rounded-t-3xl w-full max-w-md mx-auto p-6 pb-10">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="text-5xl mb-3">🎉</div>
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#1F2937]">Enjoy your meal!</h3>
              <p className="text-sm text-gray-400 mt-1">How was your experience? Your feedback helps us improve.</p>
            </div>

            {/* Food Rating */}
            <div className="mb-5">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Food Quality</p>
              <div className="flex gap-2 justify-center">
                {[1, 2, 3, 4, 5].map(n => (
                  <button key={n} onClick={() => setFeedbackFood(n)}
                    className="transition-transform hover:scale-110 active:scale-95">
                    <Star size={36}
                      className={n <= feedbackFood ? 'text-[#D4B16A] fill-[#D4B16A]' : 'text-gray-200 fill-gray-200'}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Service Rating */}
            <div className="mb-5">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Service</p>
              <div className="flex gap-2 justify-center">
                {[1, 2, 3, 4, 5].map(n => (
                  <button key={n} onClick={() => setFeedbackService(n)}
                    className="transition-transform hover:scale-110 active:scale-95">
                    <Star size={36}
                      className={n <= feedbackService ? 'text-teal-400 fill-teal-400' : 'text-gray-200 fill-gray-200'}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Comment */}
            <textarea
              value={feedbackComment}
              onChange={e => setFeedbackComment(e.target.value)}
              placeholder="Share any thoughts (optional)..."
              rows={2}
              className="w-full border border-[#E8E4DE] rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#0E4D54]/20 text-[#1F2937] mb-4"
            />

            <div className="flex gap-3">
              <button onClick={() => {
                setFeedbackSubmitted(prev => new Set(prev).add(feedbackOrder!.id))
                setFeedbackOrder(null)
                setFeedbackFood(0)
                setFeedbackService(0)
                setFeedbackComment('')
                toast.success('Thank you for your feedback! 🙏', { description: 'We hope to see you again soon.' })
              }}
                disabled={feedbackFood === 0 || feedbackService === 0}
                className="flex-1 bg-[#0E4D54] text-white py-3.5 rounded-2xl font-semibold hover:bg-[#0a3a40] transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                Submit Feedback
              </button>
              <button onClick={() => {
                setFeedbackSubmitted(prev => new Set(prev).add(feedbackOrder!.id))
                setFeedbackOrder(null)
              }}
                className="px-5 py-3.5 bg-gray-100 text-gray-500 rounded-2xl font-medium hover:bg-gray-200 transition-colors text-sm">
                Skip
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-end" onClick={() => setSelectedItem(null)}>
          <div className="bg-white rounded-t-3xl w-full max-w-md mx-auto p-6 pb-8" onClick={e => e.stopPropagation()}>
            <div className="relative h-52 rounded-2xl overflow-hidden mb-4">
              <Image src={selectedItem.image_url} alt={selectedItem.name} fill className="object-cover" unoptimized />
              <button onClick={() => setSelectedItem(null)} className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                <X size={16} />
              </button>
              {selectedItem.is_chefs_special && (
                <div className="absolute top-3 left-3 bg-[#D4B16A] text-white text-xs px-3 py-1 rounded-full font-semibold">Chef's Special</div>
              )}
            </div>
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[#1F2937] flex-1 pr-4">{selectedItem.name}</h3>
              <span className="text-xl font-bold text-[#0E4D54]">{formatCurrency(selectedItem.price)}</span>
            </div>
            <div className="flex items-center gap-3 mb-3">
              <span className={`text-xs ${selectedItem.is_veg ? 'text-green-600 bg-green-50' : 'text-red-500 bg-red-50'} px-2 py-0.5 rounded-full font-medium`}>
                {selectedItem.is_veg ? '🌿 Vegetarian' : '🍖 Non-Vegetarian'}
              </span>
              <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={10} /> {selectedItem.prep_time_minutes} min</span>
              {selectedItem.is_popular && <span className="text-xs text-amber-600">⭐ Popular</span>}
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-5">{selectedItem.description}</p>
            <button onClick={() => { addToCart(selectedItem); setSelectedItem(null) }}
              className="w-full bg-[#0E4D54] text-white py-3.5 rounded-2xl font-semibold hover:bg-[#0a3a40] transition-colors">
              Add to Cart · {formatCurrency(selectedItem.price)}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
