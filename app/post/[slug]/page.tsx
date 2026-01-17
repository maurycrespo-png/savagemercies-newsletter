import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { getPostBySlug, getAllPosts } from '@/lib/posts'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  let post

  try {
    post = await getPostBySlug(params.slug)
  } catch (error) {
    notFound()
  }

  return (
    <>
      <Header />

      <main className="bg-ivory py-16">
        <article className="container mx-auto px-4 max-w-3xl">
          {/* Header */}
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-graphite">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-slate">
              <p>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
              {post.scripture && (
                <>
                  <span>•</span>
                  <p className="text-gold italic">{post.scripture}</p>
                </>
              )}
            </div>
          </header>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none
              prose-headings:font-display prose-headings:text-graphite
              prose-p:text-graphite prose-p:leading-relaxed
              prose-a:text-sky prose-a:no-underline hover:prose-a:text-crimson
              prose-blockquote:border-l-4 prose-blockquote:border-crimson
              prose-blockquote:bg-white prose-blockquote:italic prose-blockquote:pl-6
              prose-strong:text-graphite
              prose-ul:text-graphite prose-ol:text-graphite"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Signature */}
          <div className="mt-12 pt-8 border-t border-gold">
            <p className="text-lg">
              More next week,
              <br />
              <strong>Maury</strong>
            </p>
          </div>

          {/* CTA */}
          <div className="mt-12 bg-white p-8 rounded text-center">
            <h3 className="text-2xl font-bold mb-4 text-graphite">
              Get weekly insights like this
            </h3>
            <p className="text-slate mb-6">
              Join readers who want more than platitudes.
            </p>
            <Link
              href="/subscribe"
              className="inline-block bg-crimson text-white px-8 py-4 rounded font-semibold hover:bg-opacity-90 transition-all"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              Subscribe to Savage Mercies
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </>
  )
}
