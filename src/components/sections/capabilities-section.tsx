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

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 }
  }
}

export function CapabilitiesSection() {
  const capabilities = [
    {
      title: "Pengembangan Formula & Sampel",
      description: "Pengembangan formulasi sampel oleh tim R&D profesional, disesuaikan dengan bahan aktif, aroma, dan tekstur keinginan Anda.",
      image: "https://harakaerfi.com/wp-content/uploads/elementor/thumbs/ASSET-PRODUK-scaled-qm742n21d2h73muhc5hlzuxknl5qmxycbqvm9oqrzc.jpg",
    },
    {
      title: "Konsep & Desain Produk",
      description: "Layanan desain logo, kemasan produk, dan konsep branding eksklusif dari A-Z untuk memastikan brand Anda tampil menonjol.",
      image: "/images/konsep-desain.jpg",
    },
    {
      title: "Solusi Kemasan & Sourcing",
      description: "Konsultasi desain packaging dan sourcing kemasan berkualitas tinggi sesuai konsep produk impian Anda.",
      image: "https://harakaerfi.com/wp-content/uploads/elementor/thumbs/containers-arrangement-high-angle-scaled-qm74ejofxiry5tjvtarhkurrjah44x7xyod13v3960.jpg",
    },
    {
      title: "Manufaktur CPKB & QC Ketat",
      description: "Seluruh produk diproduksi di pabrik berstandar CPKB (Cara Pembuatan Kosmetik yang Baik) dengan Quality Control ketat.",
      image: "/images/manufaktur-cpkb.jpg",
    },
  ]

  return (
    <section id="layanan" className="section-padding-y bg-cream scroll-mt-16 overflow-hidden">
      <div className="container-default">
        {/* Title */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          className="max-w-[680px] mb-12 md:mb-16"
        >
          <SectionLabel>Layanan Kami</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-ink-900 mb-4 leading-tight">
            Layanan End-to-End dalam Satu Tempat
          </h2>
          <p className="text-base text-ink-700 leading-relaxed font-sans font-normal">
            Dari formulasi R&D, desain kemasan, hingga manufaktur skala besar, kami menyediakan solusi satu pintu untuk brand Anda.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="grid gap-6 sm:grid-cols-2"
        >
          {capabilities.map((item, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp}
              className="group bg-white border border-border/80 flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-xl hover:border-gold-warm/60"
            >
              {/* Image — Full Cover Fit */}
              <div className="relative aspect-[16/10] sm:h-64 w-full overflow-hidden border-b border-border/40 bg-cream-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="p-7 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-sans text-xs font-bold text-gold-deep mb-2.5 block uppercase tracking-wider">
                    Layanan 0{index + 1}
                  </span>
                  <h3 className="text-xl font-sans font-bold text-ink-900 mb-3 leading-snug tracking-tight group-hover:text-gold-deep transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-[15px] font-sans text-ink-700 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
