import type { ReactNode } from 'react'

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <section>
      <small>Раздел «Блог» / Петербург</small>
      {children}
      <label>Заметка на время прогулки
        <input placeholder="Сохранится при переходах внутри блога" />
      </label>
    </section>
  )
}
