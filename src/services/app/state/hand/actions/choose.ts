import { action } from '@comwit/state'
import type { FaceKey } from '@/lib/site'
import { keepPage } from '@/lib/service-worker/keep-page'
import { hand } from '../model'
import type { HandActions } from '../types'

export const chooseActions = action<HandActions>(({ state }) => {
  class ChooseActions {
    private model = state(hand)
    pick(key: FaceKey | null) {
      this.model.picked = key
    }
    async keep() {
      this.model.isKept = await keepPage('/hand')
    }
  }
  return new ChooseActions()
})
