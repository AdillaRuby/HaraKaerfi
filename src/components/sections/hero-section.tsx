"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { motion } from "motion/react"

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  const fadeInUp = {
    hidden: { 
      opacity: prefersReducedMotion ? 1 : 0, 
      y: prefersReducedMotion ? 0 : 20 
    },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.6,
        delay: prefersReducedMotion ? 0 : custom * 0.12,
        ease: [0.215, 0.61, 0.355, 1] as any,
      },
    }),
  }

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden bg-navy pt-16">
      {/* Background Image — positioned on the right */}
      <div
        className="absolute inset-0 bg-cover bg-center lg:bg-right transition-transform duration-1000"
        style={{
          backgroundImage:
            "url('https://harakaerfi.com/wp-content/uploads/2025/02/IMG_4613-scaled.jpg')",
        }}
      />
      
      {/* Directional Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-navy/40" />

      {/* Content */}
      <div className="container-default relative z-10 py-24 md:py-32 lg:py-36">
        <div className="max-w-[640px]">
          {/* Trust Badge */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 mb-6 bg-gold-warm/15 border border-gold-warm/30 px-3.5 py-1.5 rounded-full"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold-warm" />
            <span className="font-sans text-xs font-bold uppercase tracking-wider text-gold-warm">
              Pabrik Maklon Kosmetik • CPKB & BPOM
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-sans font-extrabold text-cream-50 mb-6 leading-[1.2] tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Bangun Brand Kosmetikmu. <br className="hidden sm:inline" />
            <span className="text-gold-warm">Kami Urus Selebihnya.</span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="font-sans text-base md:text-lg text-cream-50/85 mb-8 md:mb-10 max-w-[540px] leading-relaxed font-normal"
          >
            Maklon skincare, bodycare, haircare, parfum, dan berbagai kategori kosmetik 
            dengan layanan formulasi R&D, produksi massal, desain kemasan, hingga legalitas izin edar BPOM & Halal.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
          >
            <Button variant="primary" size="lg" className="font-sans font-bold" asChild>
              <Link 
                href="https://wa.me/6283137030656?text=Hallo%20Admin%2C%20saya%20tertarik%20untuk%20memulai%20brand%20kosmetik%20sendiri.%20Bisa%20konsultasi%20gratis%3F"
                target="_blank" 
                rel="noopener noreferrer"
              >
                Konsultasi Sekarang →
              </Link>
            </Button>
            <Button variant="outline_light" size="lg" className="font-sans font-semibold" asChild>
              <Link href="#prosedur">Lihat Prosedur ↓</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
