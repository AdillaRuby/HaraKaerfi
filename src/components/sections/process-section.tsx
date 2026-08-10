import { SectionLabel } from "@/components/ui/section-label"

export function ProcessSection() {
  const steps = [
    {
      label: "Konsultasi",
      description: "Diskusi visi brand, target market, dan requirement produk Anda dengan tim kami.",
    },
    {
      label: "Product Development", 
      description: "Tim R&D develop formula dan packaging sesuai brief. Uji stabilitas dan kompatibilitas.",
    },
    {
      label: "Sample",
      description: "Produksi sample untuk approval. Revisi hingga formula final sesuai ekspektasi.",
    },
    {
      label: "Registration",
      description: "Support dokumentasi dan proses registrasi BPOM, sertifikasi Halal jika diperlukan.",
    },
    {
      label: "Production",
      description: "Produksi skala penuh dengan quality control ketat di setiap tahap manufaktur.",
    },
    {
      label: "Delivery", 
      description: "Produk final dengan packaging lengkap siap untuk diluncurkan ke pasar.",
    },
  ]

  return (
    <section className="section-padding-y bg-ink-900">
      <div className="container-default">
        <div className="max-w-[640px] mb-12 md:mb-20">
          <SectionLabel dark>Proses Kami</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-cream-50 mb-6 md:mb-8 leading-[1.15]">
            Dari ide ke produk, kami pandu setiap langkah
          </h2>
        </div>

        {/* Mobile-First Process Timeline */}
        <div className="space-y-10 md:space-y-12">
          {steps.map((step, index) => (
            <div key={index} className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-start">
              <div className="lg:col-span-3">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-cream-50 mb-3 md:mb-0 leading-tight">{step.label}</h3>
              </div>
              <div className="lg:col-span-9">
                <p className="text-base md:text-lg text-cream-50/80 leading-relaxed max-w-[520px]">
                  {step.description}
                </p>
              </div>
              {/* Mobile Progress Indicator */}
              {index < steps.length - 1 && (
                <div className="w-px h-8 bg-gold-warm/20 mx-auto lg:hidden mt-6" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
