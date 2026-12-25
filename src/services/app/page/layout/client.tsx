'use client'

import { desk } from '@/services/app/_components/desk'

export function AppLayoutClient({ children }: { children: React.ReactNode }) {
  return <div className={desk}>{children}</div>
}
