import { SectionLabel } from "@/components/ui/section-label"

export function ServicesSection() {
  const services = [
    {
      title: "Private Label",
      description: "Pilih formula ready-made dari katalog kami dan produksi dengan brand Anda sendiri. MOQ fleksibel, proses cepat.",
    },
    {
      title: "Custom Formula", 
      description: "Kembangkan formula unik sesuai konsep brand Anda. Tim R&D kami siap mewujudkan ide Anda menjadi produk nyata.",
    },
    {
      title: "Contract Manufacturing",
      description: "Manufaktur lengkap dari produksi hingga packaging. Kami handle seluruh proses produksi sesuai standar internasional.",
    },
    {
      title: "Packaging Solutions",
      description: "Konsultasi design packaging dan sourcing kemasan berkualitas. Kami bantu Anda temukan kemasan yang tepat.",
    },
  ]

  return (
    <section className="section-padding-y bg-cream-50">
      <div className="container-default">
        <div className="max-w-[640px] md:max-w-[720px] mb-12 md:mb-20">
          <SectionLabel>Layanan Kami</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-ink-900 mb-6 md:mb-8 leading-[1.15]">
            Solusi manufaktur kosmetik yang sesuai kebutuhan brand Anda
          </h2>
        </div>

        {/* Mobile-Optimized Editorial List */}
        <div className="space-y-10 md:space-y-12 lg:grid lg:grid-cols-2 lg:gap-12 lg:space-y-0 xl:gap-20">
          {services.map((service, index) => (
            <div key={index} className="group">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-ink-900 mb-4 md:mb-6 leading-tight">{service.title}</h3>
              <p className="text-base md:text-lg text-ink-700 leading-relaxed mb-4 md:mb-6 max-w-[520px]">
                {service.description}
              </p>
              <div className="h-px bg-ink-100 group-hover:bg-gold-warm transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
