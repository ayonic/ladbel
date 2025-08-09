import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ladbel Agro Commodities',
  description: 'Created by Ayodeji Ajide',
  generator: 'Ayodeji Ajide',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/labdel.png" type="image/png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#166534" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://ladbelagro.com/" />
        <meta property="og:title" content="Ladbel Agro Commodities" />
        <meta property="og:description" content="Premium Nigerian agro commodities: Sesame Seed, Cashew Nut, Sheanut, Soya Beans, Ginger, and Paddy Rice. Trusted supply and export with a strict commitment to quality." />
        <meta property="og:image" content="/images/labdel.png" />
        <meta property="og:url" content="https://ladbelagro.com/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Ladbel Agro Commodities" />
        <meta name="twitter:description" content="Premium Nigerian agro commodities: Sesame Seed, Cashew Nut, Sheanut, Soya Beans, Ginger, and Paddy Rice. Trusted supply and export with a strict commitment to quality." />
        <meta name="twitter:image" content="/images/labdel.png" />
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{__html:`if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/service-worker.js');});}`}} />
      </body>
    </html>
  )
}
