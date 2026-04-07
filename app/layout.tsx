import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Odyssey Music — Vente de packs instrumentaux WAV',
  description:
    'Plan simple, sécuritaire et professionnel pour vendre des packs musicaux WAV avec licence d’utilisation.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
