import { SectionLabel } from "@/components/ui/section-label"
import { cn } from "@/lib/utils"

export function FacilitySection() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=1000",
      alt: "Laboratorium Formulasi",
      label: "Laboratorium",
    },
    {
      src: "https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=1000",
      alt: "Lantai Produksi",
      label: "Produksi",
    },
    {
      src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000",
      alt: "Quality Control",
      label: "Quality Control",
    },
  ]

  return (
    <section className="section-padding-y bg-cream-50">
      <div className="container-default">
        <div className="space-y-8 lg:grid lg:grid-cols-12 lg:gap-12 lg:space-y-0 xl:gap-20 lg:items-start">
          {/* Mobile-First Text */}
          <div className="lg:col-span-4">
            <SectionLabel>Fasilitas</SectionLabel>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-ink-900 mb-6 md:mb-8 leading-[1.15]">
              Produksi berskala dengan standar laboratorium
            </h2>
            <p className="text-base md:text-lg text-ink-700 leading-relaxed max-w-[520px]">
              Fasilitas manufaktur modern dengan sertifikasi CPKB dan ISO 22716.
              Setiap produk diproduksi dalam lingkungan terkontrol untuk hasil konsisten.
            </p>
          </div>

          {/* Mobile-Optimized Images */}
          <div className="lg:col-span-8">
            {/* Mobile: Single Column Stack */}
            <div className="space-y-2 sm:hidden">
              {images.map((image, index) => (
                <div key={index} className="relative aspect-[3/2] bg-cream-200 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${image.src}')` }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-ink-900/60 to-transparent">
                    <span className="text-xs font-mono tracking-wider uppercase text-cream-50">{image.label}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Tablet+: Editorial Grid */}
            <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {images.map((image, index) => (
                <div key={index} className={cn(
                  "relative bg-cream-200 overflow-hidden",
                  index === 0 ? "sm:col-span-2 lg:col-span-1 aspect-square lg:aspect-[4/5]" : 
                  index === 1 ? "aspect-[3/2] sm:aspect-square" :
                  "sm:col-span-2 lg:col-span-1 aspect-[3/2] sm:aspect-square lg:aspect-[4/5]"
                )}>
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${image.src}')` }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-ink-900/60 to-transparent">
                    <span className="text-xs font-mono tracking-wider uppercase text-cream-50">{image.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
