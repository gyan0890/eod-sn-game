import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Starknet Bunker 2026',
  description: "It's December 31, 2026. Can you unlock the Starknet bunker?",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#0A0E13', color: '#E5E9F0', fontFamily: 'system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
