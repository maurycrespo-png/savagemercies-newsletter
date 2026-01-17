import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { getAllPosts } from '@/lib/posts'

export default function HomePage() {
  const posts = getAllPosts()
  const latestPosts = posts.slice(0, 3)

  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-ivory py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-graphite">
              God is Good and Dangerous
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-slate max-w-3xl mx-auto">
              Weekly insights on suffering, sovereignty, and hope for those who want more than platitudes.
            </p>
            <Link
              href="/subscribe"
              className="inline-block bg-crimson text-white px-8 py-4 rounded font-semibold hover:bg-opacity-90 transition-all"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              Subscribe Now
            </Link>
          </div>
        </section>

        {/* Latest Posts Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-graphite text-center">
              Latest Posts
            </h2>

            {latestPosts.length === 0 ? (
              <p className="text-center text-slate">
                No posts yet. Check back soon!
              </p>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {latestPosts.map((post) => (
                  <article
                    key={post.slug}
                    className="bg-ivory p-6 rounded shadow-sm hover:shadow-md transition-shadow"
                  >
                    <Link href={`/post/${post.slug}`}>
                      <h3 className="text-xl font-bold mb-2 text-graphite hover:text-crimson transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate mb-4">
                        {new Date(post.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                      <p className="text-graphite text-sm">
                        {post.excerpt}
                      </p>
                    </Link>
                  </article>
                ))}
              </div>
            )}

            <div className="text-center mt-12">
              <Link
                href="/archive"
                className="text-sky hover:text-crimson font-semibold"
                style={{ fontFamily: 'var(--font-ui)' }}
              >
                View All Posts →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
