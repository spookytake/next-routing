import Link from 'next/link'

interface CommentPageProps {
  params: Promise<{ id: string; commentId: string }>
}

export default async function CommentPage({ params }: CommentPageProps) {
  const { id, commentId } = await params
  return (
    <>
      <h1>Комментарий {commentId}</h1>
      <p>К посту №{id}</p>
      <Link href={`/blog/${encodeURIComponent(id)}`}>← Вернуться к посту</Link>
    </>
  )
}
