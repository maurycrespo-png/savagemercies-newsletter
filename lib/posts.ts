import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const postsDirectory = path.join(process.cwd(), 'content/newsletters')

export interface Post {
  slug: string
  title: string
  date: string
  excerpt: string
  content: string
  scripture?: string
  segments: string[]
  featuredImage?: string
  status?: string
}

export async function getPostBySlug(slug: string): Promise<Post> {
  const fullPath = path.join(postsDirectory, `${slug}.md`)

  if (!fs.existsSync(fullPath)) {
    throw new Error(`Post not found: ${slug}`)
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  const processedContent = await remark()
    .use(html)
    .process(content)

  return {
    slug,
    title: data.title || 'Untitled',
    date: data.date || new Date().toISOString(),
    excerpt: data.excerpt || '',
    content: processedContent.toString(),
    scripture: data.scripture,
    segments: data.segments || ['all'],
    featuredImage: data.featured_image,
    status: data.status,
  }
}

export function getAllPosts(): Omit<Post, 'content'>[] {
  // Create directory if it doesn't exist
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true })
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)

  const posts = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)

      return {
        slug,
        title: data.title || 'Untitled',
        date: data.date || new Date().toISOString(),
        excerpt: data.excerpt || '',
        scripture: data.scripture,
        segments: data.segments || ['all'],
        featuredImage: data.featured_image,
        status: data.status,
      }
    })
    .filter((post) => post.status === 'published')
    .sort((a, b) => (a.date > b.date ? -1 : 1))

  return posts
}
