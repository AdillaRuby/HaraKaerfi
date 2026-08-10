import { SectionLabel } from "@/components/ui/section-label"
import { StatBlock } from "@/components/ui/stat-block"

export function CapabilitiesSection() {
  const capabilities = [
    {
      title: "Research & Development",
      description: "Tim formulasi berpengalaman dengan laboratorium modern untuk develop formula inovatif.",
    },
    {
      title: "Formulation Testing",
      description: "Uji stabilitas, kompatibilitas, dan performa produk sesuai standar industri.",
    },
    {
      title: "Production",
      description: "Fasilitas produksi dengan kapasitas hingga 100,000 pcs per bulan.",
    },
    {
      title: "Packaging",
      description: "Sourcing kemasan berkualitas dan filling sesuai standar GMP.",
    },
    {
      title: "Quality Control",
      description: "Kontrol kualitas ketat di setiap tahap produksi untuk hasil konsisten.",
    },
    {
      title: "Documentation",
      description: "Dokumentasi lengkap untuk registrasi BPOM dan sertifikasi Halal.",
    },
  ]

  const stats = [
    {
      value: "500 pcs",
      label: "Minimum Order",
      subtext: "Test run tersedia",
    },
    {
      value: "100K+",
      label: "Kapasitas/Bulan",
      subtext: "Produksi skala besar",
    },
    {
      value: "8–12 wks",
      label: "Lead Time", 
      subtext: "Formula to shelf",
    },
  ]

  return (
    <section className="section-padding-y bg-cream-100">
      <div className="container-default">
        <div className="max-w-[640px] md:max-w-[760px] mx-auto text-center mb-12 md:mb-16">
          <SectionLabel>Kapabilitas</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-ink-900 mb-6 leading-[1.15]">
            Manufaktur terintegrasi dengan standar internasional
          </h2>
        </div>

        {/* Mobile-Optimized Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-20 pb-12 md:pb-20 border-b border-ink-100">
          {stats.map((stat, index) => (
            <StatBlock key={index} {...stat} />
          ))}
        </div>

        {/* Mobile-First Capabilities Grid */}
        <div className="space-y-8 md:space-y-10 lg:grid lg:grid-cols-2 lg:gap-x-12 lg:gap-y-10 lg:space-y-0 xl:grid-cols-3 xl:gap-x-16">
          {capabilities.map((capability, index) => (
            <div key={index}>
              <div className="text-xs font-mono tracking-wider text-gold-deep mb-3 md:mb-4">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="text-lg sm:text-xl font-sans font-semibold text-ink-900 mb-3 md:mb-4 leading-tight">{capability.title}</h3>
              <p className="text-sm sm:text-base text-ink-700 leading-relaxed max-w-[400px]">{capability.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
