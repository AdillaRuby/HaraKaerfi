"use client"

import Link from "next/link"
import { useScrolled } from "@/hooks/use-scrolled"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Navbar() {
  const scrolled = useScrolled(80)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 z-50 w-full transition-all duration-200",
          scrolled
            ? "border-b border-ink-100 bg-cream-50/96 backdrop-blur-sm"
            : "bg-transparent"
        )}
      >
        <div className="container-default flex h-16 md:h-18 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className={cn(
              "text-lg md:text-xl font-serif font-medium transition-colors",
              scrolled ? "text-ink-900" : "text-cream-50"
            )}
          >
            Haraka Erfi
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            <Link
              href="/tentang"
              className={cn(
                "text-sm transition-colors",
                scrolled
                  ? "text-ink-700 hover:text-ink-900"
                  : "text-cream-50/90 hover:text-cream-50"
              )}
            >
              About
            </Link>
            <Link
              href="/services"
              className={cn(
                "text-sm transition-colors",
                scrolled
                  ? "text-ink-700 hover:text-ink-900"
                  : "text-cream-50/90 hover:text-cream-50"
              )}
            >
              Services
            </Link>
            <Link
              href="/capabilities"
              className={cn(
                "text-sm transition-colors",
                scrolled
                  ? "text-ink-700 hover:text-ink-900"
                  : "text-cream-50/90 hover:text-cream-50"
              )}
            >
              Capabilities
            </Link>
            <Link
              href="/capabilities"
              className={cn(
                "text-sm transition-colors",
                scrolled
                  ? "text-ink-700 hover:text-ink-900"
                  : "text-cream-50/90 hover:text-cream-50"
              )}
            >
              Products
            </Link>
            <Link
              href="/proses"
              className={cn(
                "text-sm transition-colors",
                scrolled
                  ? "text-ink-700 hover:text-ink-900"
                  : "text-cream-50/90 hover:text-cream-50"
              )}
            >
              Process
            </Link>
            <Link
              href="/kontak"
              className={cn(
                "text-sm transition-colors",
                scrolled
                  ? "text-ink-700 hover:text-ink-900"
                  : "text-cream-50/90 hover:text-cream-50"
              )}
            >
              Contact
            </Link>
          </div>

          {/* CTA Pill */}
          <div className="hidden lg:block">
            <Button variant="pill" size="sm" asChild>
              <Link href="/kontak">Konsultasi Sekarang</Link>
            </Button>
          </div>

          {/* Mobile Menu Button — Larger Touch Target */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn(
              "lg:hidden p-3 -mr-3 transition-colors",
              scrolled ? "text-ink-900" : "text-cream-50"
            )}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay — Improved UX */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-ink-900 lg:hidden">
          <div className="container-default pt-20 pb-8 min-h-screen flex flex-col">
            <nav className="flex flex-col gap-6 flex-1">
              <Link
                href="/tentang"
                className="text-2xl md:text-3xl font-serif text-cream-50 hover:text-gold-warm transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/services"
                className="text-2xl md:text-3xl font-serif text-cream-50 hover:text-gold-warm transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/capabilities"
                className="text-2xl md:text-3xl font-serif text-cream-50 hover:text-gold-warm transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Capabilities
              </Link>
              <Link
                href="/capabilities"
                className="text-2xl md:text-3xl font-serif text-cream-50 hover:text-gold-warm transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Products
              </Link>
              <Link
                href="/proses"
                className="text-2xl md:text-3xl font-serif text-cream-50 hover:text-gold-warm transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Process
              </Link>
              <Link
                href="/kontak"
                className="text-2xl md:text-3xl font-serif text-cream-50 hover:text-gold-warm transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </nav>

            <div className="pt-6 mt-auto border-t border-cream-50/10">
              <Button variant="pill" size="lg" className="w-full" asChild>
                <Link href="/kontak" onClick={() => setMobileMenuOpen(false)}>
                  Konsultasi Sekarang
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
