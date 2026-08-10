import Link from "next/link"
import { Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-ink-900">
      <div className="container-default py-12 md:py-16 lg:py-20">
        {/* Mobile-First Footer Grid */}
        <div className="space-y-10 md:space-y-12 lg:space-y-0 lg:grid lg:grid-cols-4 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="text-xl md:text-2xl font-serif text-cream-50 mb-4">
              Haraka Erfi
            </div>
            <p className="text-sm md:text-base text-cream-50/60 max-w-[280px] leading-relaxed mb-6">
              Mitra Manufaktur Kosmetik Premium Indonesia
            </p>
            <div className="flex gap-4">
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-cream-50/60 hover:text-cream-50 transition-colors"
              >
                <Instagram size={20} />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-cream-50/60 hover:text-cream-50 transition-colors"
              >
                <Linkedin size={20} />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>

          {/* Layanan */}
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-gold-warm mb-4">
              Layanan
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services/formulasi-custom"
                  className="text-sm md:text-base text-cream-50/70 hover:text-cream-50 transition-colors py-1 block"
                >
                  Formulasi Custom
                </Link>
              </li>
              <li>
                <Link
                  href="/services/private-label"
                  className="text-sm md:text-base text-cream-50/70 hover:text-cream-50 transition-colors py-1 block"
                >
                  Private Label
                </Link>
              </li>
              <li>
                <Link
                  href="/services/kemasan"
                  className="text-sm md:text-base text-cream-50/70 hover:text-cream-50 transition-colors py-1 block"
                >
                  Desain & Kemasan
                </Link>
              </li>
              <li>
                <Link
                  href="/services/regulasi"
                  className="text-sm md:text-base text-cream-50/70 hover:text-cream-50 transition-colors py-1 block"
                >
                  Regulasi & Sertifikasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Perusahaan */}
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-gold-warm mb-4">
              Perusahaan
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/tentang"
                  className="text-sm md:text-base text-cream-50/70 hover:text-cream-50 transition-colors py-1 block"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/fasilitas"
                  className="text-sm md:text-base text-cream-50/70 hover:text-cream-50 transition-colors py-1 block"
                >
                  Fasilitas
                </Link>
              </li>
              <li>
                <Link
                  href="/proses"
                  className="text-sm md:text-base text-cream-50/70 hover:text-cream-50 transition-colors py-1 block"
                >
                  Proses Kerja
                </Link>
              </li>
              <li>
                <Link
                  href="/portofolio"
                  className="text-sm md:text-base text-cream-50/70 hover:text-cream-50 transition-colors py-1 block"
                >
                  Portofolio
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-gold-warm mb-4">
              Kontak
            </h3>
            <address className="not-italic text-sm md:text-base text-cream-50/70 space-y-3">
              <p>Jl. [Alamat Lengkap]<br />[Kota, Kode Pos]</p>
              <p>
                <a
                  href="mailto:info@harakaerfi.com"
                  className="hover:text-cream-50 transition-colors py-1 inline-block"
                >
                  info@harakaerfi.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+62XXXXXXXXXX"
                  className="hover:text-cream-50 transition-colors py-1 inline-block"
                >
                  +62 XXX XXXX XXXX
                </a>
              </p>
              <p className="text-xs font-mono text-cream-50/50 pt-2">
                Senin–Jumat, 09.00–17.00 WIB
              </p>
            </address>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-cream-50/10 mt-10 md:mt-12 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs md:text-sm text-cream-50/50">
            © 2025 Haraka Erfi. Hak cipta dilindungi.
          </p>
          <div className="flex gap-6 text-xs md:text-sm text-cream-50/50">
            <Link href="/privacy" className="hover:text-cream-50/70 transition-colors py-1">
              Kebijakan Privasi
            </Link>
            <Link href="/terms" className="hover:text-cream-50/70 transition-colors py-1">
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
