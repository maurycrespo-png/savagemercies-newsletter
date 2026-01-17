import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function SubscribePage() {
  return (
    <>
      <Header />

      <main className="bg-ivory py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-4xl font-bold mb-6 text-graphite text-center">
            Subscribe to Savage Mercies
          </h1>

          <p className="text-center text-slate mb-12 text-lg">
            Weekly insights on suffering, sovereignty, and hope for those who want more than platitudes.
          </p>

          <div className="bg-white p-8 md:p-12 rounded shadow">
            <form className="space-y-6">
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2" style={{ fontFamily: 'var(--font-ui)' }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-slate/30 rounded focus:outline-none focus:ring-2 focus:ring-crimson"
                  placeholder="you@example.com"
                />
              </div>

              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2" style={{ fontFamily: 'var(--font-ui)' }}>
                  First Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 border border-slate/30 rounded focus:outline-none focus:ring-2 focus:ring-crimson"
                  placeholder="Your name"
                />
              </div>

              {/* Segment */}
              <div>
                <label htmlFor="segment" className="block text-sm font-semibold mb-2" style={{ fontFamily: 'var(--font-ui)' }}>
                  I'm a...
                </label>
                <select
                  id="segment"
                  name="segment"
                  className="w-full px-4 py-3 border border-slate/30 rounded focus:outline-none focus:ring-2 focus:ring-crimson"
                >
                  <option value="all">General subscriber</option>
                  <option value="students">Student (high school / college)</option>
                  <option value="young_dads">Young dad</option>
                  <option value="pastors">Pastor / teacher</option>
                </select>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-crimson text-white px-8 py-4 rounded font-semibold hover:bg-opacity-90 transition-all"
                style={{ fontFamily: 'var(--font-ui)' }}
              >
                Subscribe
              </button>

              <p className="text-xs text-slate text-center">
                No spam. Unsubscribe anytime.
              </p>
            </form>

            {/* Temporary note */}
            <div className="mt-8 p-4 bg-ivory rounded text-sm text-center text-slate">
              <p>
                <strong>Note:</strong> Subscription functionality coming in Milestone 2. For now, this is a preview of the form design.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
