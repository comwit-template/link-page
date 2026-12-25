'use server'

import { findFace, viewFace, type CardPage } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { openSite } from '@/server/site'

async function _find(slug: string): Promise<CardPage | null> {
  const content = await openSite()
  const face = content && findFace(content, String(slug))
  return face ? viewFace(content, face) : null
}

export const find = createAction(_find)
