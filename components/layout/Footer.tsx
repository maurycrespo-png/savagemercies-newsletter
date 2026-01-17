import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-graphite text-ivory">
      <div className="container mx-auto px-4 py-12">
        {/* Tagline */}
        <div className="text-center mb-8">
          <p className="text-xl italic text-gold">
            God is Good and Dangerous
          </p>
        </div>

        {/* Description */}
        <div className="text-center mb-8 text-sm">
          <p>
            Weekly insights on suffering, sovereignty, and hope.
            <br />
            For those who want more than platitudes.
          </p>
        </div>

        {/* Links */}
        <div className="flex items-center justify-center space-x-6 mb-8 text-sm">
          <Link href="/">Home</Link>
          <span className="text-slate">•</span>
          <Link href="/archive">Archive</Link>
          <span className="text-slate">•</span>
          <Link href="/subscribe">Subscribe</Link>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-slate">
          <p>© {new Date().getFullYear()} Savage Mercies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
