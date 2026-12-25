import { action } from '@comwit/state'
import { card } from '../model'
import type { CardActions } from '../types'

export const loadActions = action<CardActions>(({ state }) => {
  class LoadActions {
    private model = state(card)
    async refresh(slug: string) {
      await this.model.page.query(slug)
    }
  }
  return new LoadActions()
})
