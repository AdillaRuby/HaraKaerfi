"use client"

import { SectionLabel } from "@/components/ui/section-label"
import { motion } from "motion/react"
import { ShieldCheck, FileCheck, Award, CheckCircle2 } from "lucide-react"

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

export function LegalitasSection() {
  const legalItems = [
    {
      icon: ShieldCheck,
      title: "Notifikasi Kosmetik BPOM",
      description: "Pendampingan penuh proses notifikasi BPOM resmi sehingga produk Anda legal dan siap dipasarkan secara aman di Indonesia.",
    },
    {
      icon: Award,
      title: "Sertifikasi Halal MUI / BPJPH",
      description: "Pendampingan pengurusan sertifikasi Halal resmi untuk meningkatkan tingkat kepercayaan calon konsumen muslim.",
    },
    {
      icon: FileCheck,
      title: "Pendaftaran Merek (HAKI)",
      description: "Perlindungan hukum identitas merek dan logo brand kosmetik Anda dari risiko peniruan melalui pendaftaran Hak Cipta & Merek.",
    },
  ]

  return (
    <section id="legalitas" className="section-padding-y bg-cream-50 scroll-mt-16 overflow-hidden">
      <div className="container-default">
        {/* Title */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          className="max-w-[680px] mb-12 md:mb-16"
        >
          <SectionLabel>Legalitas</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-ink-900 mb-4 leading-tight">
            Pendampingan Legalitas & Izin Edar
          </h2>
          <p className="text-base text-ink-700 leading-relaxed font-sans font-normal">
            Kami mendampingi seluruh proses legalitas agar produk kosmetik Anda 100% legal, aman, dan siap dijual secara resmi.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="grid gap-6 md:grid-cols-3"
        >
          {legalItems.map((item, index) => {
            const IconComponent = item.icon
            return (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="group bg-white border border-border/80 p-7 md:p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:border-gold-warm/60 flex flex-col justify-between"
              >
                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 mb-6 rounded-xl bg-gold-pale/80 text-gold-deep flex items-center justify-center group-hover:bg-gold-warm group-hover:text-navy transition-colors duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  
                  <h3 className="text-xl font-sans font-bold text-ink-900 mb-3 leading-snug tracking-tight group-hover:text-gold-deep transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-[15px] font-sans text-ink-700 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CPKB Trust Banner */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          className="mt-12 p-6 md:p-8 bg-white border border-border/80 rounded-2xl shadow-sm flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left"
        >
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 border border-emerald-200/50">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-sans font-bold text-ink-900 mb-1">
              Pabrik Terakreditasi Standar CPKB
            </h4>
            <p className="text-sm md:text-[15px] text-ink-700 font-sans font-normal leading-relaxed max-w-2xl">
              Seluruh proses produksi kami mengikuti standar Cara Pembuatan Kosmetik yang Baik (CPKB) sesuai regulasi ketat BPOM Republik Indonesia.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
