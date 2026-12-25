'use server'

import { viewFace, type CardPage } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { getAdminServerSession } from '@/server/auth/admin'
import { siteRepository } from '@/server/repository'

/** 친구용 주소까지 들어 있으니 주인에게만 보낸다. */
async function _find(): Promise<CardPage[] | null> {
  const session = await getAdminServerSession()
  if (!session?.user || session.user.role !== 'admin' || session.user.banned) return null
  const content = await siteRepository.find()
  return content ? content.faces.map((face) => viewFace(content, face)) : null
}

export const find = createAction(_find)
