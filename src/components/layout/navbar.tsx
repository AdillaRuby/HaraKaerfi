"use client"

import Link from "next/link"
import { useScrolled } from "@/hooks/use-scrolled"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { Logo } from "@/components/ui/logo"
import { trackWhatsAppClick } from "@/lib/facebook-pixel"

const navLinks = [
  { label: "Tentang", href: "/#tentang" },
  { label: "Produk", href: "/#produk" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Mengapa Kami", href: "/#mengapa" },
  { label: "Proses", href: "/#prosedur" },
  { label: "Kontak", href: "/#kontak" },
]

export function Navbar() {
  const scrolled = useScrolled(80)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-transparent"
        )}
      >
        <div className="container-default flex h-16 md:h-[72px] items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Logo 
              variant={scrolled ? "dark" : "white"}
              size="md"
              className="transition-all duration-300"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[14px] font-sans font-medium tracking-wide transition-colors",
                  scrolled
                    ? "text-ink-700 hover:text-ink-900 font-semibold"
                    : "text-cream-50/85 hover:text-cream-50 font-medium"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <Link
              href="https://wa.me/6283137030656?text=Hallo%20Admin%2C%20saya%20ingin%20konsultasi%20maklon%20kosmetik.%20Bisa%20bantu%20saya%3F"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('navbar-desktop')}
              className={cn(
                "inline-flex items-center gap-1.5 h-10 px-5 text-[13px] font-sans font-bold rounded-lg transition-all duration-200",
                scrolled
                  ? "bg-gold-warm text-navy hover:bg-gold-deep hover:text-white"
                  : "bg-gold-warm text-navy hover:bg-gold-deep hover:text-white"
              )}
            >
              Konsultasi
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn(
              "lg:hidden p-3 -mr-3 transition-colors",
              scrolled ? "text-ink-900" : "text-cream-50"
            )}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-navy lg:hidden">
          <div className="container-default pt-20 pb-8 min-h-screen flex flex-col">
            <nav className="flex flex-col gap-5 flex-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-2xl md:text-3xl font-sans font-bold text-cream-50 hover:text-gold-warm transition-colors py-2 tracking-tight"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="pt-6 mt-auto border-t border-cream-50/10">
              <Link
                href="https://wa.me/6283137030656?text=Hallo%20Admin%2C%20saya%20ingin%20konsultasi%20maklon%20kosmetik.%20Bisa%20bantu%20saya%3F"
                onClick={() => {
                  setMobileMenuOpen(false)
                  trackWhatsAppClick('navbar-mobile')
                }}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full h-14 bg-gold-warm text-navy font-sans font-bold text-base rounded-lg transition-colors hover:bg-gold-deep hover:text-white"
              >
                Konsultasi via WhatsApp
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
