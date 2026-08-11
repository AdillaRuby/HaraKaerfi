"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"

const notifications = [
  { name: "Sari W.", location: "Jakarta", action: "Mulai Maklon Skincare", product: "Serum Vitamin C 30ml", color: "bg-rose-400" },
  { name: "Rizky A.", location: "Bandung", action: "Order Maklon", product: "Moisturizer Cream 1000 Pcs", color: "bg-blue-400" },
  { name: "Dewi K.", location: "Surabaya", action: "Konsultasi Maklon", product: "Body Lotion Whitening", color: "bg-purple-400" },
  { name: "Ahmad F.", location: "Bekasi", action: "Kerjasama Maklon", product: "Toner Niacinamide 100ml", color: "bg-emerald-400" },
  { name: "Rina P.", location: "Tangerang", action: "Order Maklon", product: "Face Wash 1000 Pcs", color: "bg-pink-400" },
  { name: "Budi S.", location: "Medan", action: "Mulai Maklon", product: "Sunscreen SPF 50+ 60ml", color: "bg-amber-400" },
  { name: "Fitri N.", location: "Yogyakarta", action: "Kerjasama Brand", product: "Lip Serum & Lip Balm", color: "bg-fuchsia-400" },
  { name: "Hendra L.", location: "Semarang", action: "Order Maklon", product: "Eye Cream Anti-Aging", color: "bg-cyan-400" },
  { name: "Yuni M.", location: "Depok", action: "Maklon Parfum", product: "Parfum Extrait 30ml", color: "bg-violet-400" },
  { name: "Doni R.", location: "Bogor", action: "Konsultasi Produk", product: "Hair Serum & Hair Mask", color: "bg-teal-400" },
  { name: "Lestari A.", location: "Palembang", action: "Order Maklon", product: "BB Cream SPF 30", color: "bg-orange-400" },
  { name: "Fajar T.", location: "Malang", action: "Kerjasama Maklon", product: "Men Skincare Series", color: "bg-sky-400" },
]

function getRandomInterval() {
  return Math.floor(Math.random() * 4000) + 5000
}

function getInitials(name: string) {
  return name.replace(".", "").trim().slice(0, 2).toUpperCase()
}

function timeAgo() {
  const mins = [1, 2, 3, 5, 7, 10, 12, 15]
  return `${mins[Math.floor(Math.random() * mins.length)]} menit lalu`
}

export function SocialProofToast() {
  const [current, setCurrent] = useState<number | null>(null)
  const [visible, setVisible] = useState(false)
  const [ago, setAgo] = useState("")

  useEffect(() => {
    let showTimer: ReturnType<typeof setTimeout>
    let hideTimer: ReturnType<typeof setTimeout>

    function showNext() {
      const idx = Math.floor(Math.random() * notifications.length)
      setCurrent(idx)
      setAgo(timeAgo())
      setVisible(true)

      hideTimer = setTimeout(() => {
        setVisible(false)
        showTimer = setTimeout(showNext, getRandomInterval())
      }, 4500)
    }

    showTimer = setTimeout(showNext, 3000)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  const notif = current !== null ? notifications[current] : null

  return (
    <div className="fixed bottom-24 left-4 z-40 pointer-events-none" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {visible && notif && (
          <motion.div
            key={current}
            initial={{ opacity: 0, x: -16, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -8, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto w-[260px] bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.10)] border border-gray-100 overflow-hidden"
          >
            {/* Top bar accent */}
            <div className="h-0.5 w-full bg-gradient-to-r from-gold-warm to-gold-deep" />

            <div className="flex items-center gap-3 px-3.5 py-3">
              {/* Avatar */}
              <div className={`flex-shrink-0 w-10 h-10 rounded-full ${notif.color} flex items-center justify-center`}>
                <span className="text-white text-xs font-bold tracking-wide">
                  {getInitials(notif.name)}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <p className="text-[12px] font-bold text-ink-900 truncate">
                    {notif.name}
                    <span className="font-normal text-ink-500"> dari {notif.location}</span>
                  </p>
                </div>
                <p className="text-[11px] font-semibold text-gold-deep truncate leading-tight">
                  {notif.action}
                </p>
                <p className="text-[11px] text-ink-500 truncate leading-tight">
                  {notif.product}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center gap-1.5 px-3.5 pb-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
              <span className="text-[10px] text-ink-300">{ago}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
