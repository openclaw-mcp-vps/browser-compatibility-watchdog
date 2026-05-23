export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Browser Compatibility Watchdog
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Get alerted when your site breaks on{' '}
          <span className="text-[#58a6ff]">non-mainstream browsers</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Automated checks using Pale Moon, legacy browsers, and edge-case user agents.
          Know instantly when Cloudflare or your stack starts blocking real users.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Monitoring — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required to start. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { title: 'Pale Moon & Legacy UAs', desc: 'Tests with real user-agent strings from Pale Moon, Waterfox, older Chrome/Firefox.' },
          { title: 'Block Detection', desc: 'Detects Cloudflare challenges, 403s, and JS errors that only affect minority browsers.' },
          { title: 'Instant Alerts', desc: 'Email and webhook notifications the moment a regression or block is detected.' },
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-4">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] mb-6">/month</p>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            {[
              'Up to 10 monitored URLs',
              'Checks every 6 hours',
              '10+ browser user agents',
              'Email + webhook alerts',
              'Block & error detection',
              'Dashboard with history',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Which browsers does it test with?',
              a: 'We simulate Pale Moon 33, Waterfox Classic, Firefox ESR 78, Chrome 80, and several other legacy user agents that are commonly blocked by WAFs and CDNs.',
            },
            {
              q: 'How does block detection work?',
              a: 'Each check looks for Cloudflare challenge pages, HTTP 403/429 responses, CAPTCHA triggers, and JavaScript errors that only appear for specific user agents.',
            },
            {
              q: 'Can I add my own custom user agents?',
              a: 'Yes. The Pro plan lets you define custom user-agent strings so you can test any browser fingerprint that matters to your audience.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} Browser Compatibility Watchdog. All rights reserved.
      </footer>
    </main>
  )
}
