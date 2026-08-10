import { SectionLabel } from "@/components/ui/section-label"
import Link from "next/link"

export function ProductCategoriesSection() {
  const categories = [
    {
      name: "Skincare",
      description: "Cleanser, Toner, Serum, Moisturizer, Sunscreen, Masker",
      image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1000",
      href: "/capabilities?category=skincare",
    },
    {
      name: "Bodycare", 
      description: "Body Lotion, Body Scrub, Hand Cream, Body Wash, Body Oil",
      image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=1000",
      href: "/capabilities?category=bodycare",
    },
    {
      name: "Haircare",
      description: "Shampoo, Conditioner, Hair Serum, Hair Mask, Hair Tonic",
      image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=1000",
      href: "/capabilities?category=haircare",
    },
    {
      name: "Cosmetics",
      description: "Cushion, Foundation, Lipstick, Lip Tint, BB Cream, CC Cream",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1000",
      href: "/capabilities?category=cosmetics",
    },
  ]

  return (
    <section className="section-padding-y bg-cream-50">
      <div className="container-default">
        <div className="max-w-[640px] md:max-w-[760px] mb-12 md:mb-16">
          <SectionLabel>Kategori Produk</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-ink-900 mb-6 md:mb-8 leading-[1.15]">
            Manufaktur untuk berbagai kategori produk kosmetik
          </h2>
          <p className="text-base md:text-lg text-ink-700 leading-relaxed">
            Dari skincare hingga makeup, kami memiliki expertise dan kapabilitas produksi
            untuk berbagai kategori produk kecantikan.
          </p>
        </div>

        {/* Mobile-Optimized Grid */}
        <div className="grid gap-6 md:gap-8 md:grid-cols-2">
          {categories.map((category, index) => (
            <Link
              key={index}
              href={category.href}
              className="group block relative overflow-hidden bg-cream-100 aspect-[4/3] sm:aspect-[3/2]"
            >
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${category.image}')` }}
              />
              
              {/* Mobile-Tuned Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/40 to-transparent" />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-cream-50 mb-2 leading-tight">{category.name}</h3>
                <p className="text-sm sm:text-base text-cream-50/80 mb-3 md:mb-4 leading-snug">{category.description}</p>
                <span className="link-inline link-arrow text-gold-warm text-sm">
                  Lihat Kapabilitas
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
