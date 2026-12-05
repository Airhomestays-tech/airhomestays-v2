import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Airhomestays',
  description: 'Airhomestays web app (not started yet).',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: 'system-ui, sans-serif',
          background: '#FFFFFF',
          color: '#131313',
        }}
      >
        {children}
      </body>
    </html>
  )
}
