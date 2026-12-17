import Link from 'next/link'

export default function AboutPage() {
  return (
    <article>
      <h1>О нас</h1>
      <p>Мы студенты из Петербурга. После занятий выходим из метро на одну станцию раньше и идём домой пешком. Здесь записываем, что заметили по дороге.</p>
      <Link href="/blog">Читать блог →</Link>
    </article>
  )
}
