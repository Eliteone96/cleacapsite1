import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ClearCap - Fast Business Funding in 48 Hours or Less",
  description:
    "We secure business lending within 7 days through our verified lender network. If we can't deliver qualified capital options, you owe nothing.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
        <Script src="https://fast.wistia.com/player.js" strategy="lazyOnload" />
        <Script src="https://fast.wistia.com/embed/sah9bjihrd.js" strategy="lazyOnload" type="module" />
        <Script src="//embed.typeform.com/next/embed.js" strategy="lazyOnload" />
      </body>
    </html>
  )
}
