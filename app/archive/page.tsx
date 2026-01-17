import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { getAllPosts } from '@/lib/posts'

export default function ArchivePage() {
  const posts = getAllPosts()

  return (
    <>
      <Header />

      <main className="bg-ivory py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-12 text-graphite text-center">
            Newsletter Archive
          </h1>

          <div className="max-w-3xl mx-auto space-y-8">
            {posts.length === 0 ? (
              <p className="text-center text-slate">
                No posts yet. Check back soon!
              </p>
            ) : (
              posts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-white p-8 rounded shadow-sm hover:shadow-md transition-shadow"
                >
                  <Link href={`/post/${post.slug}`}>
                    <h2 className="text-2xl font-bold mb-2 text-graphite hover:text-crimson transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-slate mb-4">
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                    {post.scripture && (
                      <p className="text-sm text-gold mb-3 italic">
                        {post.scripture}
                      </p>
                    )}
                    <p className="text-graphite">
                      {post.excerpt}
                    </p>
                  </Link>
                </article>
              ))
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
