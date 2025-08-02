import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Localists - Find Local Services",
  description:
    "Connect with local service providers and professionals in your area. Find web designers, developers, and other skilled professionals.",
  keywords: "local services, web designer, professionals, service providers, freelancers",
  authors: [{ name: "Localists" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "Localists - Find Local Services",
    description: "Connect with local service providers and professionals in your area.",
    type: "website",
    locale: "en_US",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
