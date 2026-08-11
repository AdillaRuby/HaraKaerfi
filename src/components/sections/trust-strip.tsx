export function TrustStrip() {
  const certifications = ["BPOM", "HALAL", "CPKB", "ISO 22716"]
  
  const stats = [
    { value: "Est. 2015", label: "Berpengalaman" },
  ]

  return (
    <section className="bg-cream-50 py-4 md:py-5 border-b border-border/30">
      <div className="container-default">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Certifications */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-5 md:gap-8 font-mono text-[11px] uppercase tracking-widest text-ink-500">
            {certifications.map((cert) => (
              <span key={cert}>{cert}</span>
            ))}
          </div>

          {/* Separator */}
          <div className="hidden sm:block w-px h-6 bg-border" />

          {/* Stats */}
          <div className="flex items-center gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center sm:text-right">
                <div className="font-mono text-xs md:text-sm text-ink-900 leading-tight font-medium">{stat.value}</div>
                <div className="text-[10px] text-ink-500 mt-0.5 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
