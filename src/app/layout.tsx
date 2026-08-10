import type { Metadata } from "next"
import { DM_Sans, DM_Serif_Display, DM_Mono } from "next/font/google"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import "@/styles/globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "optional", // Prevent FOUT — no layout shift
  weight: ["300", "400", "500", "600"],
})

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "optional",
  weight: ["400"],
  style: ["normal", "italic"],
})

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "optional",
  weight: ["400", "500"],
})

export const metadata: Metadata = {
  title: {
    default: "Haraka Erfi — Mitra Manufaktur Kosmetik Premium Indonesia",
    template: "%s — Haraka Erfi",
  },
  description:
    "Contract manufacturing kosmetik terpercaya di Indonesia. Formulasi custom, private label, kemasan, dan dukungan regulasi BPOM & Halal. MOQ fleksibel, sertifikasi lengkap.",
  keywords: [
    "maklon kosmetik Indonesia",
    "contract manufacturing kosmetik",
    "private label skincare",
    "formulasi kosmetik custom",
    "BPOM certified",
    "halal cosmetics manufacturing",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://harakaerfi.com",
    siteName: "Haraka Erfi",
    title: "Haraka Erfi — Mitra Manufaktur Kosmetik Premium Indonesia",
    description:
      "Contract manufacturing kosmetik terpercaya di Indonesia dengan sertifikasi lengkap dan dukungan end-to-end.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${dmSans.variable} ${dmSerifDisplay.variable} ${dmMono.variable}`}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
