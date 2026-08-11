import Link from "next/link"

export function Footer() {
  return (
    <footer id="kontak" className="bg-navy scroll-mt-16 border-t border-cream-50/5">
      <div className="container-default py-12 md:py-16 lg:py-20">
        {/* Footer Grid */}
        <div className="space-y-10 md:space-y-12 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <img 
                src="https://harakaerfi.com/wp-content/uploads/2024/04/PNG-2.png" 
                alt="PT Haraka Erfi Logo" 
                className="h-10 md:h-12 w-auto object-contain brightness-0 invert" 
              />
              <span className="text-xl md:text-2xl font-serif text-cream-50 font-medium">
                Haraka Erfi
              </span>
            </div>
            <p className="text-sm md:text-[15px] text-ink-300 max-w-md leading-relaxed">
              PT Haraka Erfi adalah Unit Usaha dari Hakara Manufacturing. Kami Manajemen PT Haraka siap memberikan pelayanan terbaik dengan jaminan kepuasan pelanggan secara optimal.
            </p>
          </div>

          {/* Layanan Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-mono uppercase tracking-widest text-gold-warm mb-4">
              Layanan Maklon
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Maklon Skincare", text: "Skincare" },
                { label: "Maklon Bodycare", text: "Body%20Care" },
                { label: "Maklon Parfum", text: "Parfum" },
                { label: "Maklon Haircare", text: "Hair%20Care" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={`https://wa.me/6283137030656?text=Hallo%20Admin%20Saya%20Ingin%20Maklon%20${item.text}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink-300 hover:text-cream-50 transition-colors py-1 block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak Details */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-mono uppercase tracking-widest text-gold-warm mb-4">
              Contact Info
            </h3>
            <address className="not-italic text-sm text-ink-300 space-y-4">
              <div>
                <span className="font-mono text-[10px] text-gold-pale block uppercase tracking-widest mb-1">Head Office</span>
                <p className="leading-relaxed">
                  PT HARAKA MULTIFAEDAH<br />
                  Jl. Raya Cimatis No. 80, Kel. Jatikarya, Kec. Jatisampurna, Bekasi<br />
                  <span className="text-xs text-cream-50/40">(Belakang Plaza Cibubur, Dekat Citra Grand)</span>
                </p>
              </div>
              <div className="space-y-2">
                <p>
                  <span className="font-mono text-[10px] text-gold-pale block uppercase tracking-widest mb-0.5">R&amp;D Product</span>
                  <a
                    href="https://wa.me/6283137030656?text=Hallo%20Admin%20Saya%20Ingin%20Maklon%20Kosmetik"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cream-50 transition-colors"
                  >
                    0831-3703-0656
                  </a>
                </p>
                <p>
                  <span className="font-mono text-[10px] text-gold-pale block uppercase tracking-widest mb-0.5">Telepon Kantor</span>
                  <a href="tel:02139733633" className="hover:text-cream-50 transition-colors">
                    021-39733633
                  </a>
                </p>
                <p>
                  <span className="font-mono text-[10px] text-gold-pale block uppercase tracking-widest mb-0.5">Email</span>
                  <a
                    href="mailto:info@harakamultifaedah.co.id"
                    className="hover:text-cream-50 transition-colors"
                  >
                    info@harakamultifaedah.co.id
                  </a>
                </p>
              </div>
            </address>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-cream-50/5 mt-10 md:mt-12 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-cream-50/40">
            © Copyright 2024 - 2026 PT Haraka Erfi. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-xs text-cream-50/40">
            <Link href="/#tentang" className="hover:text-cream-50/60 transition-colors py-1">Tentang</Link>
            <Link href="/#produk" className="hover:text-cream-50/60 transition-colors py-1">Produk</Link>
            <Link href="/#layanan" className="hover:text-cream-50/60 transition-colors py-1">Layanan</Link>
            <Link href="/#prosedur" className="hover:text-cream-50/60 transition-colors py-1">Prosedur</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
