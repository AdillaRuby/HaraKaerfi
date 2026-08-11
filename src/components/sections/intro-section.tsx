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

export function IntroSection() {
  return (
    <section id="tentang" className="section-padding-y bg-cream scroll-mt-16 overflow-hidden">
      <div className="container-default">
        <div className="space-y-12 lg:grid lg:grid-cols-12 lg:gap-16 xl:gap-20 lg:space-y-0 lg:items-center">
          
          {/* Text Content */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUp}
            className="lg:col-span-6"
          >
            <SectionLabel>Tentang Kami</SectionLabel>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-ink-900 mb-6 leading-tight">
              Partner Maklon dari Ide{" "}
              <span className="text-gold-deep italic font-serif font-normal">Hingga Produk Siap Jual.</span>
            </h2>

            <div className="space-y-5 text-base text-ink-700 max-w-[540px] leading-relaxed font-sans font-normal">
              <p>
                PT Haraka Erfi merupakan unit usaha manufaktur kosmetik terintegrasi di bawah naungan{" "}
                <strong className="text-ink-900 font-semibold">PT Haraka Multifaedah</strong>, yang telah berpengalaman menjual berbagai macam jenis kosmetik sejak tahun 2015.
              </p>
              <p>
                Kami bukan hanya sekadar pabrik maklon produksi, melainkan partner strategis dan konseptor produk Anda. 
                Kami mendampingi proses dari hulu ke hilir: mulai dari riset bahan aktif, perancangan formula, desain kemasan, hingga legalitas izin edar.
              </p>
            </div>

            {/* Compact Trust Points */}
            <div className="flex flex-wrap gap-8 mt-8 mb-8">
              <div>
                <div className="font-sans font-extrabold text-3xl text-ink-900">2015+</div>
                <div className="text-xs text-ink-500 font-sans uppercase font-bold tracking-wider mt-1">Berpengalaman</div>
              </div>
              <div className="w-px bg-border" />
              <div>
                <div className="font-sans font-extrabold text-3xl text-ink-900">CPKB</div>
                <div className="text-xs text-ink-500 font-sans uppercase font-bold tracking-wider mt-1">Standar Produksi</div>
              </div>
              <div className="w-px bg-border" />
              <div>
                <div className="font-sans font-extrabold text-3xl text-ink-900">R&D</div>
                <div className="text-xs text-ink-500 font-sans uppercase font-bold tracking-wider mt-1">Formulasi Khusus</div>
              </div>
            </div>

            <Link
              href="#prosedur"
              className="inline-flex items-center gap-2 text-base font-sans font-bold text-gold-deep hover:text-navy transition-colors"
            >
              Lihat Prosedur Maklon Kami <span aria-hidden="true">→</span>
            </Link>
          </motion.div>

          {/* Image Collage */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeInUp}
            className="lg:col-span-6 grid grid-cols-2 gap-3"
          >
            <div className="space-y-3">
              <div className="relative aspect-[4/3] overflow-hidden bg-cream-200 rounded-2xl shadow-sm">
                <img
                  src="https://harakaerfi.com/wp-content/uploads/2024/04/IMG-20230215-WA0000.jpg"
                  alt="Laboratorium R&D PT Haraka Erfi"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <div className="relative aspect-square overflow-hidden bg-cream-200 rounded-2xl shadow-sm">
                <img
                  src="https://harakaerfi.com/wp-content/uploads/2024/04/IMG-20230215-WA0001.jpg"
                  alt="Mesin pengisian kosmetik"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="space-y-3 pt-8">
              <div className="relative aspect-square overflow-hidden bg-cream-200 rounded-2xl shadow-sm">
                <img
                  src="https://harakaerfi.com/wp-content/uploads/2024/04/IMG-20230215-WA0002.jpg"
                  alt="Mesin pengemasan produk"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-cream-200 rounded-2xl shadow-sm">
                <img
                  src="https://harakaerfi.com/wp-content/uploads/2024/04/motor-17-scaled.jpg"
                  alt="Armada pengiriman PT Haraka Erfi"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
