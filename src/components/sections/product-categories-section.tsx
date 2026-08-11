"use client"

import { SectionLabel } from "@/components/ui/section-label"
import Link from "next/link"
import { motion } from "motion/react"

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.215, 0.61, 0.355, 1] as any } 
  }
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 }
  }
}

export function ProductCategoriesSection() {
  const categories = [
    {
      name: "Skincare",
      description: "Cleanser, Toner, Serum, Moisturizer, Sunscreen, Masker, Essence",
      image: "https://harakaerfi.com/wp-content/uploads/2024/04/Skincare@300x-100-1024x1024.jpg",
      href: "https://wa.me/6283137030656?text=Hallo%20Admin%2C%20saya%20tertarik%20maklon%20produk%20Skincare%20di%20Haraka%20Erfi.%20Berapa%20MOQ-nya%20dan%20apa%20saja%20yang%20bisa%20dibuat%3F",
    },
    {
      name: "Bodycare", 
      description: "Body Lotion, Body Scrub, Hand Cream, Body Wash, Body Butter",
      image: "https://harakaerfi.com/wp-content/uploads/2024/04/Body-Care-@300x-100-1024x1024.jpg",
      href: "https://wa.me/6283137030656?text=Hallo%20Admin%2C%20saya%20tertarik%20maklon%20produk%20Body%20Care%20di%20Haraka%20Erfi.%20Berapa%20MOQ-nya%20dan%20apa%20saja%20yang%20bisa%20dibuat%3F",
    },
    {
      name: "Parfume",
      description: "Eau de Parfum, Eau de Toilette, Body Mist, Cologne, Scented Spray",
      image: "https://harakaerfi.com/wp-content/uploads/2024/04/Parfume@300x-100-1024x1024.jpg",
      href: "https://wa.me/6283137030656?text=Hallo%20Admin%2C%20saya%20tertarik%20maklon%20produk%20Parfum%20di%20Haraka%20Erfi.%20Berapa%20MOQ-nya%20dan%20apa%20saja%20varian%20yang%20tersedia%3F",
    },
    {
      name: "Haircare",
      description: "Shampoo, Conditioner, Hair Serum, Hair Mask, Hair Tonic, Hair Oil",
      image: "https://harakaerfi.com/wp-content/uploads/2024/04/Haircare@300x-100-1024x1024.jpg",
      href: "https://wa.me/6283137030656?text=Hallo%20Admin%2C%20saya%20tertarik%20maklon%20produk%20Hair%20Care%20di%20Haraka%20Erfi.%20Berapa%20MOQ-nya%20dan%20apa%20saja%20yang%20bisa%20dibuat%3F",
    },
  ]

  return (
    <section id="produk" className="section-padding-y bg-cream-50 scroll-mt-16 overflow-hidden">
      <div className="container-default">
        {/* Title */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          className="max-w-[680px] mb-12 md:mb-16"
        >
          <SectionLabel>Kategori Produk</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-ink-900 mb-4 leading-tight">
            Produk Kosmetik yang Dapat Kami Produksi
          </h2>
          <p className="text-base text-ink-700 leading-relaxed font-sans font-normal">
            Dari skincare hingga parfum mewah, kami memiliki keahlian formulasi dan fasilitas produksi 
            berstandar CPKB untuk mewujudkan brand impian Anda.
          </p>
        </motion.div>

        {/* Grid Category Cards */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="grid gap-6 md:grid-cols-2"
        >
          {categories.map((category, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="w-full"
            >
              <Link
                href={category.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block relative overflow-hidden bg-navy aspect-[4/3] sm:aspect-[3/2] rounded-2xl border border-border/60 shadow-sm transition-all duration-400 hover:shadow-xl hover:border-gold-warm/60"
              >
                {/* Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url('${category.image}')` }}
                />
                
                {/* Gradient Overlay — Dark bottom gradient for crisp text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/60 to-transparent transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end z-10">
                  <h3 className="text-2xl sm:text-3xl font-sans font-bold text-white! mb-2 leading-tight tracking-tight group-hover:text-gold-warm transition-colors duration-300">
                    {category.name}
                  </h3>
                  <p className="text-sm md:text-[15px] text-cream-50! opacity-90 mb-4 leading-relaxed font-sans font-normal">
                    {category.description}
                  </p>
                  <span className="text-gold-warm text-sm font-sans font-bold inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-200">
                    Konsultasi {category.name} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
