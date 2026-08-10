import { SectionLabel } from "@/components/ui/section-label"
import Link from "next/link"

export function IntroSection() {
  return (
    <section className="section-padding-y bg-cream-50">
      <div className="container-default">
        <div className="space-y-8 lg:grid lg:grid-cols-12 lg:gap-12 lg:space-y-0 xl:gap-20 lg:items-center">
          {/* Mobile-First Text Content */}
          <div className="lg:col-span-7">
            <SectionLabel>Tentang Kami</SectionLabel>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-ink-900 mb-6 md:mb-8 leading-[1.15]">
              Partner manufaktur kosmetik terpercaya dengan standar internasional
            </h2>

            <div className="space-y-4 text-base md:text-lg text-ink-700 max-w-[560px] leading-relaxed">
              <p>
                Haraka Erfi adalah perusahaan manufaktur kosmetik yang berdedikasi membantu
                brand owner mewujudkan produk berkualitas tinggi. Dengan pengalaman lebih dari
                8 tahun, kami menyediakan solusi lengkap dari formulasi hingga produksi.
              </p>
              <p>
                Fasilitas produksi kami dilengkapi dengan teknologi modern dan didukung oleh
                tim R&D berpengalaman. Setiap produk diproduksi sesuai standar CPKB dan
                disertifikasi oleh lembaga terpercaya.
              </p>
            </div>

            <Link
              href="/tentang"
              className="link-inline link-arrow text-base md:text-lg mt-6 md:mt-8 inline-block"
            >
              Pelajari Lebih Lanjut Tentang Kami
            </Link>
          </div>

          {/* Mobile-Optimized Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[5/4] md:aspect-[4/5] bg-cream-200 overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=1000')",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
