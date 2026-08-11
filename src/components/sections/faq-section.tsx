"use client"

import { SectionLabel } from "@/components/ui/section-label"
import * as Accordion from "@radix-ui/react-accordion"
import { ChevronDown, HelpCircle } from "lucide-react"
import { motion } from "motion/react"

const faqs = [
  {
    q: "Berapa minimal order (MOQ) maklon di PT Haraka Erfi?",
    a: "Jumlah Minimum Pemesanan (MOQ) di Haraka Erfi sangat fleksibel, mulai dari 1000 pcs. Fasilitas ini kami hadirkan khusus untuk mempermudah perintis brand baru & wirausaha UMKM agar dapat meluncurkan produk tanpa beban modal awal yang besar.",
  },
  {
    q: "Berapa lama estimasi total dari pembuatan sampel hingga produk siap jual?",
    a: "Estimasi total dari acc sampel hingga produk siap jual kurang lebih 3 bulan. Setelah sampel disetujui, produk masuk proses pendaftaran BPOM, finalisasi desain kemasan, dan produksi massal — seluruh tahapan ini membutuhkan waktu sekitar 3 bulan agar produk Anda 100% legal dan siap dipasarkan.",
  },
  {
    q: "Apakah izin edar BPOM dan sertifikasi Halal diurus sepenuhnya?",
    a: "Ya, betul! Tim legalitas kami mendampingi seluruh proses pendaftaran notifikasi resmi BPOM, pengurusan sertifikasi Halal, serta pendaftaran merek (HAKI) sehingga produk Anda 100% legal dan aman dijual bebas.",
  },
  {
    q: "Bagaimana jika saya belum punya formula atau desain kemasan sama sekali?",
    a: "Tenang saja! Kami adalah partner konseptor A-Z. Tim R&D kami akan membuatkan sampel formula custom sesuai bahan aktif impian Anda, dan tim desainer kami akan merancang konsep logo serta wadah kemasan yang menarik di pasaran.",
  },
  {
    q: "Apakah sampel produk bisa direvisi jika aromanya atau teksturnya belum cocok?",
    a: "Tentu bisa! Tim R&D kami memberikan kesempatan revisi sampel hingga tekstur, aroma, warna, dan khasiat formula 100% cocok dengan keinginan dan persetujuan Anda sebelum masuk lini produksi massal.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="section-padding-y bg-cream-50 scroll-mt-16 overflow-hidden">
      <div className="container-default">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          
          {/* Header (4 Cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4"
          >
            <SectionLabel>Tanya Jawab</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-ink-900 mb-4 leading-tight">
              Pertanyaan Sering Diajukan
            </h2>
            <p className="text-base text-ink-700 font-sans font-normal leading-relaxed mb-6">
              Temukan jawaban seputar prosedur maklon, minimal order, hingga legalitas BPOM &amp; Halal.
            </p>
            <div className="p-5 rounded-2xl bg-cream border border-border/80 flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-gold-deep flex-shrink-0 mt-0.5" />
              <div className="text-sm text-ink-700 leading-relaxed font-sans">
                Ada pertanyaan lain? <br />
                <a 
                  href="https://wa.me/6283137030656?text=Hallo%20Admin%20Saya%20Ingin%20Tanya%20Seputar%20Maklon" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-bold text-gold-deep hover:text-navy transition-colors underline"
                >
                  Tanyakan langsung ke Admin WA →
                </a>
              </div>
            </div>
          </motion.div>

          {/* Accordion (8 Cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-8"
          >
            <Accordion.Root type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <Accordion.Item
                  key={index}
                  value={`item-${index}`}
                  className="bg-white border border-border/80 rounded-2xl overflow-hidden shadow-sm transition-all duration-200 data-[state=open]:border-gold-warm/60 data-[state=open]:shadow-md"
                >
                  <Accordion.Header className="flex">
                    <Accordion.Trigger className="flex flex-1 items-center justify-between p-6 text-left font-sans font-bold text-base md:text-lg text-ink-900 hover:text-gold-deep transition-colors group">
                      <span>{faq.q}</span>
                      <ChevronDown className="w-5 h-5 text-ink-500 transition-transform duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:text-gold-deep flex-shrink-0 ml-4" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="px-6 pb-6 pt-0 font-sans text-sm md:text-base text-ink-700 leading-relaxed font-normal border-t border-border/40 mt-1 pt-4">
                    {faq.a}
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
