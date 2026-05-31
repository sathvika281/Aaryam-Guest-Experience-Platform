'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Eye, EyeOff, ChefHat, Wifi, LayoutDashboard, QrCode } from 'lucide-react'
import Link from 'next/link'

const DEMO_ACCOUNTS = [
  { role: 'kitchen', label: 'Kitchen Staff', icon: ChefHat, email: 'kitchen@aaryam.com', password: 'kitchen123', href: '/kitchen', color: 'bg-orange-50 border-orange-200 text-orange-700', iconBg: 'bg-orange-100' },
  { role: 'reception', label: 'Reception', icon: Wifi, email: 'reception@aaryam.com', password: 'reception123', href: '/reception', color: 'bg-teal-50 border-teal-200 text-teal-700', iconBg: 'bg-teal-100' },
  { role: 'admin', label: 'Admin', icon: LayoutDashboard, email: 'admin@aaryam.com', password: 'admin123', href: '/admin', color: 'bg-purple-50 border-purple-200 text-purple-700', iconBg: 'bg-purple-100' },
]

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleDemoLogin(account: typeof DEMO_ACCOUNTS[0]) {
    setEmail(account.email)
    setPassword(account.password)
    setLoading(true)
    setTimeout(() => {
      toast.success(`Logged in as ${account.label}`)
      router.push(account.href)
    }, 800)
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const match = DEMO_ACCOUNTS.find(a => a.email === email && a.password === password)
    setTimeout(() => {
      if (match) {
        toast.success(`Welcome, ${match.label}!`)
        router.push(match.href)
      } else {
        toast.error('Invalid credentials. Use a demo account below.')
        setLoading(false)
      }
    }, 800)
  }

  return (
    <div className="min-h-screen bg-[#F8F6F2] flex flex-col">
      {/* Header */}
      <header className="bg-[#0E4D54] text-white px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#D4B16A] flex items-center justify-center">
            <span className="text-[#0E4D54] font-bold text-xs">A</span>
          </div>
          <span className="font-semibold text-sm">Aaryam Resorts</span>
        </Link>
        <Link href="/room/101" className="flex items-center gap-1.5 text-xs text-[#D4B16A] hover:underline">
          <QrCode size={14} /> Guest Demo
        </Link>
      </header>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-white rounded-3xl border border-[#E8E4DE] shadow-sm overflow-hidden">
            <div className="bg-[#0E4D54] px-8 py-8 text-white text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#D4B16A] flex items-center justify-center mx-auto mb-4">
                <span className="text-[#0E4D54] font-bold text-2xl font-[family-name:var(--font-playfair)]">A</span>
              </div>
              <h1 className="font-[family-name:var(--font-playfair)] text-2xl font-bold">Staff Login</h1>
              <p className="text-white/60 text-sm mt-1">Aaryam Guest Experience Platform</p>
            </div>

            <form onSubmit={handleLogin} className="px-8 py-6 space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block">Email</label>
                <input value={email} onChange={e => setEmail(e.target.value)} type="email" required
                  placeholder="staff@aaryam.com"
                  className="w-full border border-[#E8E4DE] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0E4D54]/20 text-[#1F2937]" />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block">Password</label>
                <div className="relative">
                  <input value={password} onChange={e => setPassword(e.target.value)} type={showPassword ? 'text' : 'password'} required
                    placeholder="••••••••"
                    className="w-full border border-[#E8E4DE] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0E4D54]/20 text-[#1F2937] pr-10" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-[#0E4D54] text-white py-3 rounded-xl font-semibold hover:bg-[#0a3a40] transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
                {loading ? (
                  <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Signing in...</>
                ) : 'Sign In'}
              </button>
            </form>

            {/* Demo accounts */}
            <div className="px-8 pb-8">
              <p className="text-xs text-center text-gray-400 mb-4">— or use a demo account —</p>
              <div className="space-y-2">
                {DEMO_ACCOUNTS.map(acc => (
                  <button key={acc.role} onClick={() => handleDemoLogin(acc)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border ${acc.color} hover:shadow-sm transition-all text-left`}>
                    <div className={`w-8 h-8 ${acc.iconBg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <acc.icon size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{acc.label}</p>
                      <p className="text-xs opacity-60">{acc.email}</p>
                    </div>
                    <span className="text-xs opacity-60">→</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-gray-400 mt-6">
            Not staff? <Link href="/room/101" className="text-[#0E4D54] font-medium hover:underline">Open Guest Portal →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
