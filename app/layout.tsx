import type { ReactNode } from 'react'
import NavBar from './components/NavBar'
import './globals.css'

export const metadata = { title: 'Пешком — Петербург' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <NavBar />
        <main>{children}</main>
      </body>
    </html>
  )
}
