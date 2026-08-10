import { Button } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface CTABandProps {
  eyebrow?: string
  headline: string
  subtext?: string
  primaryCTA: {
    label: string
    href: string
  }
  secondaryCTA?: {
    label: string
    href: string
  }
  className?: string
}

export function CTABand({
  eyebrow,
  headline,
  subtext,
  primaryCTA,
  secondaryCTA,
  className,
}: CTABandProps) {
  return (
    <section className={cn("section-padding-y bg-ink-900 text-center", className)}>
      <div className="container-default">
        {eyebrow && (
          <div className="text-xs font-mono tracking-wider uppercase text-gold-warm mb-4 md:mb-6">
            — {eyebrow}
          </div>
        )}
        
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-cream-50 leading-[1.1] mx-auto mb-6 md:mb-8 max-w-[640px]">
          {headline}
        </h2>
        
        {subtext && (
          <p className="text-base md:text-lg text-cream-50/80 leading-relaxed mx-auto mb-8 md:mb-10 max-w-[520px]">
            {subtext}
          </p>
        )}
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <Button variant="primary" size="lg" className="w-full sm:w-auto min-h-[52px]" asChild>
            <Link href={primaryCTA.href}>{primaryCTA.label}</Link>
          </Button>
          {secondaryCTA && (
            <Link
              href={secondaryCTA.href}
              className="text-gold-warm hover:text-gold-deep transition-colors link-arrow py-3 px-2 text-base"
            >
              {secondaryCTA.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
