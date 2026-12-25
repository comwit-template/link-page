import type { Metadata } from 'next'
import { connection } from 'next/server'
import CardScreen from '@/services/app/page/card'
import { cardMetadata } from '@/services/app/page/card/metadata'

export async function generateMetadata(): Promise<Metadata> {
  await connection()
  return cardMetadata('')
}

export default function Page() {
  return <CardScreen />
}
