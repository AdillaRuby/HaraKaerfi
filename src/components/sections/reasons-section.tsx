"use client"

import { SectionLabel } from "@/components/ui/section-label"
import { motion } from "motion/react"

export function ReasonsSection() {
  const reasons = [
    {
      num: "01",
      title: "Lebih Mudah",
      description: "Anda tidak perlu ribet mengurusi segalanya sendirian. Cukup duduk manis dan pantau perkembangan bisnis Anda dari jauh selagi kami memproses produk Anda.",
      image: "https://harakaerfi.com/wp-content/uploads/2024/04/Easy.png",
    },
    {
      num: "02",
      title: "Hemat Biaya",
      description: "Kami menyediakan seluruh kebutuhan produksi satu pintu ( R&D, desain, kemasan, sertifikasi ), yang jauh lebih hemat daripada mendirikan pabrik atau melakukannya sendiri.",
      image: "https://harakaerfi.com/wp-content/uploads/2024/04/Low-cost.png",
    },
    {
      num: "03",
      title: "Efisien",
      description: "Kami membantu bisnis Anda dari formulasi awal hingga produk siap didistribusikan. Anda dapat fokus penuh membangun strategi brand, pemasaran, dan penjualan produk.",
      image: "https://harakaerfi.com/wp-content/uploads/2024/04/Efisien.png",
    },
  ]

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.215, 0.61, 0.355, 1] as any } 
    }
  }

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      }
    }
  }

  return (
    <section id="alasan" className="section-padding-y bg-cream-50 scroll-mt-16 overflow-hidden">
      <div className="container-default">
        
        {/* Title & Stats Intro with Repeat Scroll Animation */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          variants={fadeInUp}
          className="max-w-[760px] mx-auto text-center mb-16 md:mb-24"
        >
          <SectionLabel>Mengapa Mulai Sekarang?</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-ink-900 mb-6 leading-tight">
            3 Alasan Paling Logis Kenapa Anda Harus Segera Bikin Brand Kosmetik Sendiri
          </h2>
          <p className="text-base md:text-lg text-ink-700 leading-relaxed font-sans font-light max-w-2xl mx-auto mb-8">
            Tahukah Anda? Industri Kosmetik dan Skincare memiliki pertumbuhan yang sangat stabil. 
            Artinya, sekarang adalah kesempatan emas bagi Anda untuk mengambil peluang bisnis kecantikan bersama kami!
          </p>
          <div className="w-16 h-px bg-gold-warm/60 mx-auto" />
        </motion.div>

        {/* 3 Columns Cards Layout with Repeat Scroll Anim */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          variants={staggerContainer}
          className="grid gap-8 md:grid-cols-3 max-w-[1120px] mx-auto"
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="group bg-white border border-slate-200/50 p-8 md:p-10 flex flex-col items-center text-center justify-between rounded-3xl shadow-sm hover:shadow-xl hover:border-gold-warm/40 transition-all duration-500 transform hover:-translate-y-1.5"
            >
              <div className="flex flex-col items-center">
                {/* Illustration Image in elegant circle backdrop */}
                <div className="w-24 h-24 mb-6 rounded-full bg-gold-pale flex items-center justify-center border border-gold-warm/20 shadow-inner group-hover:border-gold-warm/40 transition-colors duration-300">
                  <img
                    src={reason.image}
                    alt={reason.title}
                    className="w-12 h-12 object-contain filter grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500 ease-out"
                  />
                </div>

                <div className="font-mono text-sm text-gold-deep font-semibold mb-3 tracking-widest">
                  ALASAN {reason.num}
                </div>
                
                <h3 className="font-serif text-xl sm:text-2xl text-ink-900 mb-4 font-normal group-hover:text-gold-deep transition-colors duration-200">
                  {reason.title}
                </h3>
                
                <p className="font-sans text-sm sm:text-base text-ink-700 leading-relaxed font-light">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
