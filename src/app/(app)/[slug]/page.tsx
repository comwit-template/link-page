import type { Metadata } from 'next'
import { connection } from 'next/server'
import CardScreen from '@/services/app/page/card'
import { cardMetadata } from '@/services/app/page/card/metadata'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  await connection()
  return cardMetadata((await params).slug)
}

export default function Page() {
  return <CardScreen />
}
