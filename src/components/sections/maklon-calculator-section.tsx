"use client"

import { useState } from "react"
import { SectionLabel } from "@/components/ui/section-label"
import { motion } from "motion/react"
import { Calculator, Check, ArrowRight, Sparkles } from "lucide-react"

const categories = [
  { id: "skincare", name: "Skincare", desc: "Serum, Cream, Toner, Cleanser" },
  { id: "bodycare", name: "Bodycare", desc: "Lotion, Scrub, Body Wash" },
  { id: "parfume", name: "Parfume", desc: "EDP, EDT, Body Mist" },
  { id: "haircare", name: "Haircare", desc: "Shampoo, Hair Serum, Masker" },
]

const quantities = [
  { id: "500", label: "500 pcs", tag: "Cocok Pemula" },
  { id: "1000", label: "1.000 pcs", tag: "Populer" },
  { id: "5000", label: "5.000+ pcs", tag: "Skala Besar" },
]

export function MaklonCalculatorSection() {
  const [selectedCategory, setSelectedCategory] = useState("skincare")
  const [selectedQuantity, setSelectedQuantity] = useState("1000")
  const [includeHalal, setIncludeHalal] = useState(true)
  const [includeDesign, setIncludeDesign] = useState(true)

  const currentCat = categories.find((c) => c.id === selectedCategory)
  const currentQty = quantities.find((q) => q.id === selectedQuantity)

  // Generate dynamic pre-filled WhatsApp text
  const waText = encodeURIComponent(
    `Halo Admin PT Haraka Erfi, saya ingin konsultasi estimasi maklon:\n\n` +
    `• Kategori: ${currentCat?.name}\n` +
    `• Quantitas: ${currentQty?.label}\n` +
    `• Notifikasi BPOM: Ya\n` +
    `• Sertifikasi Halal: ${includeHalal ? "Ya" : "Tidak"}\n` +
    `• Desain & Packaging: ${includeDesign ? "Ya" : "Tidak"}\n\n` +
    `Mohon info estimasi biaya dan tahapan sampel R&D selanjutnya. Terima kasih!`
  )

  const waUrl = `https://wa.me/6283137030656?text=${waText}`

  return (
    <section id="kalkulator" className="section-padding-y bg-navy text-cream-50 scroll-mt-16 overflow-hidden">
      <div className="container-default">
        {/* Title */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-[680px] mb-12 md:mb-16"
        >
          <SectionLabel dark>Simulasi Interaktif</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-cream-50 mb-4 leading-tight">
            Kalkulator Estimasi Maklon
          </h2>
          <p className="text-base text-ink-300 font-sans font-normal leading-relaxed">
            Hitung simulasi kebutuhan produksi brand Anda, dapatkan rincian estimasi, dan langsung hubungi admin via WhatsApp.
          </p>
        </motion.div>

        {/* Calculator Grid */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          
          {/* Controls Column (8 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Category */}
            <div>
              <label className="font-sans text-xs font-bold text-gold-warm uppercase tracking-wider block mb-3">
                1. Pilih Kategori Produk
              </label>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                      selectedCategory === cat.id
                        ? "bg-gold-warm/15 border-gold-warm text-cream-50 shadow-md"
                        : "bg-navy-soft border-cream-50/10 text-ink-300 hover:border-cream-50/25"
                    }`}
                  >
                    <div className="font-sans font-bold text-sm text-cream-50 mb-1 flex items-center justify-between">
                      {cat.name}
                      {selectedCategory === cat.id && (
                        <Check className="w-4 h-4 text-gold-warm" />
                      )}
                    </div>
                    <div className="text-xs text-ink-300 font-normal">{cat.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Quantity */}
            <div>
              <label className="font-sans text-xs font-bold text-gold-warm uppercase tracking-wider block mb-3">
                2. Target Jumlah Pemesanan (MOQ)
              </label>
              <div className="grid grid-cols-3 gap-3">
                {quantities.map((qty) => (
                  <button
                    key={qty.id}
                    onClick={() => setSelectedQuantity(qty.id)}
                    className={`p-4 rounded-xl border text-center transition-all duration-200 ${
                      selectedQuantity === qty.id
                        ? "bg-gold-warm/15 border-gold-warm text-cream-50 shadow-md"
                        : "bg-navy-soft border-cream-50/10 text-ink-300 hover:border-cream-50/25"
                    }`}
                  >
                    <span className="text-xs text-gold-warm font-bold block mb-1">{qty.tag}</span>
                    <div className="font-sans font-bold text-base text-cream-50">{qty.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Addons */}
            <div>
              <label className="font-sans text-xs font-bold text-gold-warm uppercase tracking-wider block mb-3">
                3. Layanan Tambahan Legalitas & Desain
              </label>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-navy-soft border border-cream-50/10 flex items-center justify-between">
                  <div>
                    <div className="font-sans font-bold text-sm text-cream-50">Notifikasi Resmi BPOM</div>
                    <div className="text-xs text-ink-300">Pendampingan pengurusan notifikasi izin edar BPOM</div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                    Wajib &amp; Termasuk
                  </span>
                </div>

                <button
                  onClick={() => setIncludeHalal(!includeHalal)}
                  className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all duration-200 ${
                    includeHalal
                      ? "bg-gold-warm/10 border-gold-warm/60 text-cream-50"
                      : "bg-navy-soft border-cream-50/10 text-ink-300"
                  }`}
                >
                  <div>
                    <div className="font-sans font-bold text-sm text-cream-50">Sertifikasi Halal MUI</div>
                    <div className="text-xs text-ink-300">Pengurusan pendampingan sertifikat Halal</div>
                  </div>
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${includeHalal ? "bg-gold-warm border-gold-warm text-navy" : "border-cream-50/30"}`}>
                    {includeHalal && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </button>

                <button
                  onClick={() => setIncludeDesign(!includeDesign)}
                  className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all duration-200 ${
                    includeDesign
                      ? "bg-gold-warm/10 border-gold-warm/60 text-cream-50"
                      : "bg-navy-soft border-cream-50/10 text-ink-300"
                  }`}
                >
                  <div>
                    <div className="font-sans font-bold text-sm text-cream-50">Desain Logo &amp; Kemasan Premium</div>
                    <div className="text-xs text-ink-300">Layanan konseptor desain produk A-Z</div>
                  </div>
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${includeDesign ? "bg-gold-warm border-gold-warm text-navy" : "border-cream-50/30"}`}>
                    {includeDesign && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </button>
              </div>
            </div>

          </div>

          {/* Result Card Column (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 p-6 sm:p-8 rounded-2xl bg-navy-soft border border-gold-warm/40 shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between border-b border-cream-50/10 pb-4">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-gold-warm" />
                  <span className="font-sans font-bold text-sm text-cream-50">Ringkasan Estimasi</span>
                </div>
                <span className="text-[11px] font-bold text-gold-warm bg-gold-warm/15 px-2.5 py-1 rounded-full border border-gold-warm/30">
                  ± 30 Hari Kerja
                </span>
              </div>

              {/* Summary Items */}
              <div className="space-y-3 text-sm font-sans">
                <div className="flex justify-between py-1 border-b border-cream-50/5">
                  <span className="text-ink-300">Kategori:</span>
                  <span className="font-bold text-cream-50">{currentCat?.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-cream-50/5">
                  <span className="text-ink-300">Jumlah Batch:</span>
                  <span className="font-bold text-gold-warm">{currentQty?.label}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-cream-50/5">
                  <span className="text-ink-300">BPOM:</span>
                  <span className="font-bold text-emerald-400">Termasuk</span>
                </div>
                <div className="flex justify-between py-1 border-b border-cream-50/5">
                  <span className="text-ink-300">Halal:</span>
                  <span className="font-bold text-cream-50">{includeHalal ? "Ya" : "Tidak"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-cream-50/5">
                  <span className="text-ink-300">Desain Kemasan:</span>
                  <span className="font-bold text-cream-50">{includeDesign ? "Ya" : "Tidak"}</span>
                </div>
              </div>

              {/* Notice */}
              <div className="p-4 rounded-xl bg-gold-warm/10 border border-gold-warm/20 text-xs text-cream-50/80 leading-relaxed">
                <Sparkles className="w-4 h-4 text-gold-warm mb-1" />
                Estimasi biaya akurat akan dihitung langsung oleh tim R&amp;D sesuai bahan aktif dan spesifikasi wadah kemasan pilihan Anda.
              </div>

              {/* Action Button */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full h-14 bg-gold-warm hover:bg-gold-deep text-navy hover:text-white font-sans font-bold text-base rounded-xl transition-all duration-200 shadow-lg shadow-gold-warm/15 group"
              >
                Kirim Rincian ke WhatsApp
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
