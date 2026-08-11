"use client"

import { SectionLabel } from "@/components/ui/section-label"
import { motion } from "motion/react"

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.215, 0.61, 0.355, 1] as any } 
  }
}

export function PortfolioSection() {
  const brandImages = [
    { src: "/images/brands/narsis.jpeg", alt: "Narsis" },
    { src: "/images/brands/versident.jpeg", alt: "Versident" },
    { src: "/images/brands/pherini.jpeg", alt: "Pherini" },
    { src: "/images/brands/nature-reaction.jpeg", alt: "Nature Reaction" },
    { src: "/images/brands/hassya-premiere.jpeg", alt: "Hassya Premiere" },
    { src: "/images/brands/eloni.jpeg", alt: "Eloni" },
    { src: "/images/brands/umyka.jpeg", alt: "Umyka Beauty Glow" },
    { src: "/images/brands/djunichol.jpeg", alt: "Djunichol Skincare" },
    { src: "/images/brands/art-glow.jpeg", alt: "Art Glow" },
    { src: "/images/brands/barmen.jpeg", alt: "Barmen" },
    { src: "/images/brands/thipank.jpeg", alt: "Thipank" },
    { src: "/images/brands/cloris-men.jpeg", alt: "Cloris Men" },
    { src: "/images/brands/sakura-kanaai.jpeg", alt: "Sakura Kanaai" },
    { src: "/images/brands/ahel-skincare.jpeg", alt: "Ahel Skincare" },
    { src: "/images/brands/zammit.jpeg", alt: "Zammit" },
    { src: "/images/brands/epelskin.jpeg", alt: "EpelSkin" },
    { src: "/images/brands/ascha-beauty.jpeg", alt: "Ascha Beauty" },
    { src: "/images/brands/dgekira.jpeg", alt: "D'Gekira Parfume" },
  ]

  const marqueeImages = [...brandImages, ...brandImages, ...brandImages]

  return (
    <section id="portofolio" className="section-padding-y bg-cream-50 overflow-hidden scroll-mt-16">
      <div className="container-default">
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          className="max-w-[680px] mb-12 md:mb-16"
        >
          <SectionLabel>Portofolio</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-ink-900 mb-4 leading-tight">
            Dipercaya oleh Berbagai Brand Skincare & Kosmetik
          </h2>
          <p className="text-base text-ink-700 leading-relaxed font-sans font-normal">
            Berikut adalah beberapa produk dari brand mitra kami yang sukses meluncur 
            dan mendapat respons luar biasa di pasar kecantikan digital.
          </p>
        </motion.div>
      </div>

      {/* Infinite Scrolling Marquee */}
      <div className="relative w-full py-8 bg-white border-y border-border/40 overflow-hidden select-none">
        {/* Edge Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-cream-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-cream-50 to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex gap-6 items-center">
          {marqueeImages.map((brand, index) => (
            <div 
              key={index} 
              className="relative w-36 h-36 md:w-44 md:h-44 flex-shrink-0 bg-white border border-border/40 p-2.5 rounded-2xl shadow-sm hover:border-gold-warm/60 transition-all duration-300"
            >
              <img 
                src={brand.src} 
                alt={brand.alt}
                className="w-full h-full object-contain rounded-xl transition-all duration-500 pointer-events-none"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Clean Quote Block */}
      <div className="container-default mt-14 md:mt-20">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto bg-white border border-border/80 p-8 md:p-14 text-center rounded-2xl shadow-sm"
        >
          <h3 className="font-sans font-bold text-xl sm:text-2xl md:text-3xl text-ink-900 mb-4 leading-snug tracking-tight">
            &ldquo;Kami siap membantu Anda dari perancangan konsep produk dari <span className="text-gold-deep italic font-serif font-normal">A sampai Z</span> hingga jadi sesuai keinginan Anda.&rdquo;
          </h3>
          
          <div className="w-12 h-px bg-gold-warm/60 mx-auto mb-4" />
          
          <p className="font-sans text-sm md:text-base text-ink-700 max-w-xl mx-auto leading-relaxed font-normal">
            Fokuskan waktu Anda pada strategi branding dan pemasaran, sementara urusan formulasi dan manufaktur kami eksekusi secara profesional.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
