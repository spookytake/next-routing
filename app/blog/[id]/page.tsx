import Link from 'next/link'
import { posts } from '../posts'

interface PostPageProps {
  params: Promise<{ id: string }>
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params
  const post = posts.find(item => item.id === id)
  return (
    <>
      <h1>Пост №{id}</h1>
      <h2>{post?.title}</h2>
      <p>{post?.text ?? 'Текст пока не опубликован.'}</p>
      <Link href={`/blog/${encodeURIComponent(id)}/comments/5`}>Комментарий 5 →</Link>
      <p><Link href="/blog">← Все прогулки</Link></p>
    </>
  )
}
