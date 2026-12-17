import Link from 'next/link'
import { posts } from './posts'

export default function BlogPage() {
  return (
    <>
      <h1>Блог</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`}>0{post.id}　{post.title} →</Link>
          </li>
        ))}
      </ul>
    </>
  )
}
