'use client'

import { useEffect, type ReactNode } from 'react'

export default function BlogTemplate({ children }: { children: ReactNode }) {
  useEffect(() => {
    console.log('BlogTemplate смонтирован заново')
  }, [])

  return <div>{children}</div>
}
