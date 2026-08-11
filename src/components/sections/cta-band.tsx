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
    <section className={cn("section-padding-y bg-navy text-center border-t border-cream-50/10", className)}>
      <div className="container-default">
        {eyebrow && (
          <div className="text-xs font-sans font-bold tracking-widest uppercase text-gold-warm mb-3">
            — {eyebrow}
          </div>
        )}
        
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold text-cream-50 leading-tight tracking-tight mx-auto mb-4 max-w-[640px]">
          {headline}
        </h2>
        
        {subtext && (
          <p className="text-base text-ink-300 font-sans font-normal leading-relaxed mx-auto mb-8 max-w-[540px]">
            {subtext}
          </p>
        )}
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg" className="w-full sm:w-auto font-sans font-bold" asChild>
            <Link href={primaryCTA.href} target="_blank" rel="noopener noreferrer">
              {primaryCTA.label}
            </Link>
          </Button>
          {secondaryCTA && (
            <Link
              href={secondaryCTA.href}
              className="text-gold-warm hover:text-white transition-colors py-3 px-2 text-base font-sans font-semibold"
            >
              {secondaryCTA.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
