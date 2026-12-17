import Link from 'next/link'

export default function Home() {
  return (
    <article>
      <small>Санкт-Петербург / Путевые заметки</small>
      <h1>Город на скорости шага</h1>
      <p>Три короткие прогулки по Петербургу. Выбирай, куда сегодня свернуть после пар.</p>
      <Link href="/blog">Выбрать прогулку →</Link>
    </article>
  )
}
