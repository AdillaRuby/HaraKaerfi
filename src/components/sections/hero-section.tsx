"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { motion } from "motion/react"

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Mobile-Optimized Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center md:bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070')",
        }}
      />
      
      {/* Mobile-Tuned Dark Overlay */}
      <div className="absolute inset-0 bg-ink-900/70 md:bg-ink-900/60" />

      {/* Mobile-First Content Layout */}
      <div className="container-default relative z-10 py-20 md:py-32">
        <div className="max-w-[520px] md:max-w-[640px]">
          <div className="eyebrow text-gold-warm mb-6 md:mb-8">
            Cosmetic Contract Manufacturing
          </div>

          <h1 className="font-serif text-cream-50 mb-6 md:mb-8 text-4xl sm:text-5xl md:text-6xl leading-[1.1] font-normal">
            Wujudkan Brand Kosmetik Impian Anda
          </h1>

          <p className="body-lg text-cream-50 mb-8 md:mb-12 max-w-[440px] md:max-w-[480px] opacity-90 leading-relaxed">
            Dari formulasi hingga produksi, kami menyediakan solusi manufaktur kosmetik lengkap
            dengan standar internasional dan sertifikasi terpercaya.
          </p>

          {/* Mobile-Optimized CTA */}
          <Button variant="primary" size="lg" className="w-full sm:w-auto min-h-[52px]" asChild>
            <Link href="/kontak">Konsultasi Sekarang</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
