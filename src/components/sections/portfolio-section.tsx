import { SectionLabel } from "@/components/ui/section-label"
import Link from "next/link"

export function PortfolioSection() {
  // Placeholder structure — ready to accept real client data
  const portfolioItems = [
    {
      category: "Skincare",
      title: "Natural Glow Serum",
      description: "Brand lokal dengan formula brightening natural ingredients.",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1000",
      metric: "500% growth tahun pertama",
    },
    {
      category: "Bodycare",
      title: "Luxury Body Care Line",
      description: "Premium body lotion dan scrub dengan essential oils.",
      image: "https://images.unsplash.com/photo-1556228852-80c3df5e1da0?q=80&w=1000",
      metric: "3 product launched",
    },
    {
      category: "Haircare",
      title: "Scalp Treatment Series",
      description: "Formula anti-dandruff dengan natural extracts.",
      image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=1000",
      metric: "MOQ 1000 pcs",
    },
  ]

  return (
    <section className="section-padding-y bg-cream-100">
      <div className="container-default">
        <div className="max-w-[640px] md:max-w-[760px] mb-12 md:mb-16">
          <SectionLabel>Portofolio</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-ink-900 mb-6 md:mb-8 leading-[1.15]">
            Brand-brand yang telah kami bantu wujudkan
          </h2>
          <p className="text-base md:text-lg text-ink-700 leading-relaxed">
            Dari brand baru hingga established, kami telah membantu ratusan brand owner
            mewujudkan produk impian mereka.
          </p>
        </div>

        {/* Mobile-Optimized Portfolio Grid */}
        <div className="space-y-8 md:space-y-10 lg:grid lg:grid-cols-3 lg:gap-8 lg:space-y-0 mb-10 md:mb-12">
          {portfolioItems.map((item, index) => (
            <div key={index} className="group">
              <div className="relative aspect-[4/5] bg-cream-200 overflow-hidden mb-4 md:mb-5">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${item.image}')` }}
                />
              </div>
              <span className="inline-block px-2 py-1 bg-gold-pale text-ink-900 text-xs font-mono tracking-wider uppercase mb-3">{item.category}</span>
              <h3 className="text-lg sm:text-xl font-serif text-ink-900 mb-2 leading-tight">{item.title}</h3>
              <p className="text-sm sm:text-base text-ink-700 mb-3 leading-relaxed max-w-[400px]">{item.description}</p>
              <div className="text-gold-deep font-mono text-xs sm:text-sm">{item.metric}</div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/portofolio"
            className="link-inline link-arrow text-base md:text-lg"
          >
            Lihat Semua Portofolio
          </Link>
        </div>
      </div>
    </section>
  )
}
