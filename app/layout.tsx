import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Browser Compatibility Watchdog — Get alerted when sites break on non-mainstream browsers',
  description: 'Monitors your website across Pale Moon, older browsers, and edge cases, alerting when Cloudflare or other services block users.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="296e9a5a-5ebd-470e-8126-302199f769c5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
