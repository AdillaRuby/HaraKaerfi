import { HeroSection } from "@/components/sections/hero-section"
import { TrustStrip } from "@/components/sections/trust-strip"
import { IntroSection } from "@/components/sections/intro-section"
import { ServicesSection } from "@/components/sections/services-section"
import { WhyHarakaSection } from "@/components/sections/why-haraka-section"
import { CapabilitiesSection } from "@/components/sections/capabilities-section"
import { FacilitySection } from "@/components/sections/facility-section"
import { ProcessSection } from "@/components/sections/process-section"
import { ProductCategoriesSection } from "@/components/sections/product-categories-section"
import { PortfolioSection } from "@/components/sections/portfolio-section"
import { CTABand } from "@/components/sections/cta-band"

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TrustStrip />
      <IntroSection />
      <ServicesSection />
      <WhyHarakaSection />
      <CapabilitiesSection />
      <FacilitySection />
      <ProcessSection />
      <ProductCategoriesSection />
      <PortfolioSection />
      <CTABand
        eyebrow="Siap Memulai?"
        headline="Mari Wujudkan Brand Kosmetik Impian Anda"
        subtext="Konsultasi pertama gratis. Kami siap membantu Anda dari formulasi hingga produksi."
        primaryCTA={{
          label: "Konsultasi Sekarang",
          href: "/kontak",
        }}
        secondaryCTA={{
          label: "Pelajari Proses Kami",
          href: "/proses",
        }}
      />
    </main>
  )
}
