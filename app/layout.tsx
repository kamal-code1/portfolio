import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Kamal Drissi El Bouzaidi - Développeur Full Stack",
  description:
    "Portfolio de Kamal Drissi El Bouzaidi, développeur Full Stack spécialisé en React.js, Node.js, Express.js et MongoDB. Créateur d'applications web modernes et performantes.",
  keywords: "développeur full stack, react, node.js, mongodb, express.js, développement web, portfolio",
  authors: [{ name: "Kamal Drissi El Bouzaidi" }],
  creator: "Kamal Drissi El Bouzaidi",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: "Kamal Drissi El Bouzaidi - Développeur Full Stack",
    description: "Portfolio de Kamal Drissi El Bouzaidi, développeur Full Stack passionné",
    siteName: "Portfolio Kamal Drissi El Bouzaidi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kamal Drissi El Bouzaidi - Développeur Full Stack",
    description: "Portfolio de Kamal Drissi El Bouzaidi, développeur Full Stack passionné",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
