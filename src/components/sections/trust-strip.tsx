export function TrustStrip() {
  const certifications = ["BPOM", "HALAL", "CPKB", "ISO 22716"]
  
  const stats = [
    { value: "Est. 2015", label: "Berpengalaman" },
    { value: "250+ Brands", label: "Diluncurkan" },
    { value: "1,200+ Formula", label: "Dikembangkan" },
  ]

  return (
    <section className="bg-cream-100 py-5 md:py-6">
      <div className="container-default">
        <div className="space-y-6 md:space-y-0 md:flex md:items-center md:justify-between md:gap-8">
          {/* Mobile-First Certifications */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-8 font-mono text-xs uppercase tracking-wider text-ink-500">
            {certifications.map((cert) => (
              <span key={cert} className="px-1">{cert}</span>
            ))}
          </div>

          {/* Separator — Hidden on Mobile */}
          <div className="hidden md:block w-px h-8 bg-ink-200" />

          {/* Mobile-Optimized Stats */}
          <div className="grid grid-cols-3 gap-4 md:flex md:items-center md:gap-10">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-mono text-xs md:text-sm text-ink-900 leading-tight">{stat.value}</div>
                <div className="text-xs text-ink-500 mt-1 leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
