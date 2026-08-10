import { SectionLabel } from "@/components/ui/section-label"

export function WhyHarakaSection() {
  const differentiators = [
    {
      title: "MOQ Rendah",
      description: "Mulai dari 500 pcs saja. Cocok untuk brand baru yang ingin test market.",
    },
    {
      title: "Produksi Cepat", 
      description: "Lead time 8–12 minggu dari approval formula hingga produk jadi.",
    },
    {
      title: "Custom Development",
      description: "Tim R&D berpengalaman siap develop formula sesuai konsep brand Anda.",
    },
    {
      title: "Sertifikasi Lengkap",
      description: "BPOM, Halal MUI, CPKB, ISO 22716. Kami support proses registrasi Anda.",
    },
    {
      title: "Integrated Manufacturing",
      description: "Satu atap dari formulasi, produksi, packaging, hingga dokumentasi.",
    },
    {
      title: "Konsultasi Gratis",
      description: "Diskusi kebutuhan brand Anda tanpa biaya. Kami bantu dari awal.",
    },
  ]

  return (
    <section className="section-padding-y bg-cream-100">
      <div className="container-default">
        <div className="max-w-[640px] md:max-w-[760px] mb-12 md:mb-20">
          <SectionLabel>Mengapa Haraka Erfi</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-ink-900 mb-6 md:mb-8 leading-[1.15]">
            Partner yang tepat untuk mewujudkan brand kosmetik Anda
          </h2>
        </div>

        {/* Mobile-First Grid — Responsive without forcing desktop patterns */}
        <div className="space-y-8 md:space-y-10 lg:grid lg:grid-cols-2 lg:gap-x-12 lg:gap-y-10 lg:space-y-0 xl:grid-cols-3 xl:gap-x-16">
          {differentiators.map((item, index) => (
            <div key={index}>
              <h3 className="text-lg sm:text-xl font-serif text-ink-900 mb-3 md:mb-4 leading-tight">{item.title}</h3>
              <p className="text-sm sm:text-base text-ink-700 leading-relaxed max-w-[400px]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
