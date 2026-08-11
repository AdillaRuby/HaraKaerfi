"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ShoppingBag } from "lucide-react"

const notifications = [
  { name: "Sari W.", location: "Jakarta", action: "Mulai Maklon Skincare", product: "Serum Vitamin C 30ml" },
  { name: "Rizky A.", location: "Bandung", action: "Order Maklon", product: "500 Pcs Moisturizer Cream" },
  { name: "Dewi K.", location: "Surabaya", action: "Konsultasi Maklon", product: "Body Lotion Whitening" },
  { name: "Ahmad F.", location: "Bekasi", action: "Kerjasama Maklon", product: "Toner Niacinamide 100ml" },
  { name: "Rina P.", location: "Tangerang", action: "Order Maklon", product: "1000 Pcs Face Wash" },
  { name: "Budi S.", location: "Medan", action: "Mulai Maklon", product: "Sunscreen SPF 50+ 60ml" },
  { name: "Fitri N.", location: "Yogyakarta", action: "Kerjasama Brand", product: "Lip Serum & Lip Balm" },
  { name: "Hendra L.", location: "Semarang", action: "Order Maklon", product: "Eye Cream Anti-Aging" },
  { name: "Yuni M.", location: "Depok", action: "Mulai Maklon Parfum", product: "Parfum Extrait 30ml" },
  { name: "Doni R.", location: "Bogor", action: "Konsultasi Produk", product: "Hair Serum & Hair Mask" },
  { name: "Lestari A.", location: "Palembang", action: "Order Maklon", product: "BB Cream SPF 30" },
  { name: "Fajar T.", location: "Malang", action: "Kerjasama Maklon", product: "Men Skincare Series" },
]

function getRandomInterval() {
  // antara 5 sampai 9 detik
  return Math.floor(Math.random() * 4000) + 5000
}

export function SocialProofToast() {
  const [current, setCurrent] = useState<number | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let showTimer: ReturnType<typeof setTimeout>
    let hideTimer: ReturnType<typeof setTimeout>

    function showNext() {
      const idx = Math.floor(Math.random() * notifications.length)
      setCurrent(idx)
      setVisible(true)

      // sembunyikan setelah 4.5 detik
      hideTimer = setTimeout(() => {
        setVisible(false)
        // tunggu animasi keluar, lalu jadwalkan notif berikutnya
        showTimer = setTimeout(showNext, getRandomInterval())
      }, 4500)
    }

    // delay awal sebelum notif pertama muncul
    showTimer = setTimeout(showNext, 3000)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  const notif = current !== null ? notifications[current] : null

  return (
    <div className="fixed bottom-6 left-4 z-40 pointer-events-none" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {visible && notif && (
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 bg-white border border-border/80 shadow-lg rounded-xl px-4 py-3 max-w-[280px] pointer-events-auto"
          >
            {/* Icon */}
            <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gold-pale flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-gold-deep" />
            </div>

            {/* Text */}
            <div className="min-w-0">
              <p className="text-xs font-bold text-ink-900 truncate">
                {notif.name}{" "}
                <span className="font-normal text-ink-500">dari {notif.location}</span>
              </p>
              <p className="text-[11px] text-gold-deep font-semibold truncate">{notif.action}</p>
              <p className="text-[11px] text-ink-500 truncate">{notif.product}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
