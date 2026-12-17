'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

const links = [['/', 'Главная'], ['/about', 'О нас'], ['/blog', 'Блог']]

export default function NavBar() {
  const pathname = usePathname()
  const router = useRouter()
  return (
    <nav>
      <strong>Пешком ✳</strong>
      {links.map(([href, title]) => {
        const active = pathname === href || pathname.startsWith(href + '/')
        return (
          <Link key={href} href={href} aria-current={active ? 'page' : undefined}>
            {title}
          </Link>
        )
      })}
      <button onClick={() => router.push('/about')}>Перейти к «О нас» ↗</button>
    </nav>
  )
}
