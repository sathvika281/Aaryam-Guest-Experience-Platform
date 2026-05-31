import Link from "next/link"
import { QrCode, ChefHat, LayoutDashboard, Users, ArrowRight, Star, Wifi, Clock, UtensilsCrossed } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8F6F2]">
      {/* Header */}
      <header className="bg-[#0E4D54] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#D4B16A] flex items-center justify-center">
            <span className="text-[#0E4D54] font-bold text-xs">A</span>
          </div>
          <div>
            <p className="font-semibold text-sm tracking-wide">Aaryam Resorts</p>
            <p className="text-[10px] text-[#D4B16A] tracking-widest uppercase">Guest Experience Platform</p>
          </div>
        </div>
        <Link href="/login" className="text-sm text-[#D4B16A] hover:underline">Staff Login →</Link>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0E4D54] text-white pt-20 pb-32 px-6 text-center">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #D4B16A 0%, transparent 50%), radial-gradient(circle at 70% 30%, #1D5F56 0%, transparent 60%)' }} />
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#D4B16A]/20 border border-[#D4B16A]/30 text-[#D4B16A] text-xs px-4 py-1.5 rounded-full mb-6 tracking-wide">
            <span className="w-1.5 h-1.5 bg-[#D4B16A] rounded-full animate-pulse" />
            Digital In-Room Dining Experience
          </div>
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl font-bold leading-tight mb-6">
            Seamless Hospitality,<br />
            <span className="text-[#D4B16A]">Delivered to Your Door</span>
          </h1>
          <p className="text-lg text-white/70 max-w-xl mx-auto mb-10 leading-relaxed">
            Scan your room QR · Browse the menu · Place your order · Track it live.
            No calls, no waiting — just pure resort luxury.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/room/101" className="inline-flex items-center gap-2 bg-[#D4B16A] text-[#0E4D54] px-7 py-3.5 rounded-xl font-semibold hover:bg-[#c4a15a] transition-all shadow-lg shadow-black/20">
              <QrCode size={18} /> Try Guest Demo (Room 101)
            </Link>
            <Link href="/login" className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white px-7 py-3.5 rounded-xl font-medium hover:bg-white/20 transition-all">
              Staff Portal <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="bg-[#1D5F56] text-white py-6 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { label: 'Rooms Covered', value: '8' },
            { label: 'Menu Items', value: '20+' },
            { label: 'Avg Delivery', value: '25 min' },
            { label: 'Guest Rating', value: '4.9 ★' },
          ].map(s => (
            <div key={s.label}>
              <p className="text-2xl font-bold text-[#D4B16A]">{s.value}</p>
              <p className="text-xs text-white/60 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-[#0E4D54] uppercase tracking-widest mb-3">How It Works</p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-[#1F2937]">Order in 4 simple steps</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            {[
              { icon: QrCode, step: '01', title: 'Scan QR', desc: 'Each room has a unique QR code on the bedside table' },
              { icon: UtensilsCrossed, step: '02', title: 'Browse Menu', desc: 'Explore curated menus with images, prices & prep times' },
              { icon: Clock, step: '03', title: 'Place Order', desc: 'Add to cart, add special instructions, confirm order' },
              { icon: Star, step: '04', title: 'Track Live', desc: 'Follow your order from kitchen to your door in real time' },
            ].map(({ icon: Icon, step, title, desc }) => (
              <div key={step} className="bg-white rounded-2xl p-6 shadow-sm border border-[#E8E4DE] text-center">
                <div className="text-4xl font-black text-[#F0EDE8] mb-3">{step}</div>
                <div className="w-10 h-10 bg-[#0E4D54]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon size={20} className="text-[#0E4D54]" />
                </div>
                <h3 className="font-semibold text-[#1F2937] mb-1">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staff portals */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-[#0E4D54] uppercase tracking-widest mb-3">Staff Access</p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-[#1F2937]">Built for every team</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: ChefHat, title: 'Kitchen Dashboard', desc: 'Live Kanban board — manage orders from New to Delivered with one click', href: '/kitchen', color: 'bg-orange-50 border-orange-100', iconColor: 'bg-orange-100 text-orange-600' },
              { icon: Wifi, title: 'Reception Dashboard', desc: 'All active rooms, pending orders and service requests in one view', href: '/reception', color: 'bg-teal-50 border-teal-100', iconColor: 'bg-teal-100 text-teal-600' },
              { icon: LayoutDashboard, title: 'Admin Dashboard', desc: 'Revenue analytics, popular items, peak hours and guest feedback', href: '/admin', color: 'bg-purple-50 border-purple-100', iconColor: 'bg-purple-100 text-purple-600' },
            ].map(({ icon: Icon, title, desc, href, color, iconColor }) => (
              <Link key={href} href={href}
                className={`${color} border rounded-2xl p-6 hover:shadow-md transition-all group`}>
                <div className={`w-10 h-10 ${iconColor} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold text-[#1F2937] mb-2">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">{desc}</p>
                <span className="text-xs font-medium text-[#0E4D54] group-hover:underline">Open dashboard →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Demo rooms */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-[#0E4D54] uppercase tracking-widest mb-3">Demo</p>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-[#1F2937]">Try any room</h2>
            <p className="text-gray-500 mt-2 text-sm">Click a room to experience the guest portal</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { room: '101', type: 'Deluxe Room', occupied: true },
              { room: '102', type: 'Deluxe Room', occupied: true },
              { room: '201', type: 'Premium Cottage', occupied: true },
              { room: '301', type: 'Suite', occupied: true },
            ].map(r => (
              <Link key={r.room} href={`/room/${r.room}`}
                className="bg-white border border-[#E8E4DE] rounded-2xl p-5 text-center hover:border-[#0E4D54] hover:shadow-md transition-all">
                <div className="text-2xl mb-2">🏨</div>
                <p className="font-bold text-[#0E4D54] text-lg">Room {r.room}</p>
                <p className="text-xs text-gray-400 mt-1">{r.type}</p>
                <div className="mt-3 inline-flex items-center gap-1 bg-green-50 text-green-600 text-xs px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  Occupied
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0E4D54] text-white py-8 px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-full bg-[#D4B16A] flex items-center justify-center">
            <span className="text-[#0E4D54] font-bold text-xs">A</span>
          </div>
          <span className="font-semibold">Aaryam Resorts</span>
        </div>
        <p className="text-xs text-white/50">Guest Experience Platform · Built for Aaryam Hospitality</p>
      </footer>
    </div>
  )
}
