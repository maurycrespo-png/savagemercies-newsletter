import Link from 'next/link'

export function Header() {
  return (
    <header className="bg-graphite text-ivory">
      <div className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold hover:text-gold transition-colors"
          >
            SAVAGE MERCIES
          </Link>

          {/* Navigation Links */}
          <ul className="flex items-center space-x-6 text-sm" style={{ fontFamily: 'var(--font-ui)' }}>
            <li>
              <Link href="/" className="hover:text-gold">
                Home
              </Link>
            </li>
            <li>
              <Link href="/archive" className="hover:text-gold">
                Archive
              </Link>
            </li>
            <li>
              <Link href="/subscribe" className="hover:text-gold">
                Subscribe
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
