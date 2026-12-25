'use client'

import { useState } from 'react'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import type { Face, FaceKey } from '@/lib/site'
import { SiteDraft } from '@/services/admin/_components'
import { FaceForm } from './face-form'
import { FacePreview } from './face-preview'

export default function Faces() {
  const [picked, setPicked] = useState<FaceKey>('work')
  return (
    <SiteDraft title="앞면" width="6xl">
      {(draft, change) => {
        const face = draft.faces.find(({ key }) => key === picked) ?? draft.faces[0]
        const patch = (part: Partial<Face>) =>
          change((current) => ({
            ...current,
            faces: current.faces.map((item) => (item.key === picked ? { ...item, ...part } : item)),
          }))
        return (
          <>
            <SegmentedControl<FaceKey>
              aria-label="고칠 앞면"
              value={picked}
              onValueChange={setPicked}
              options={draft.faces.map(({ key, label }) => ({ label, value: key }))}
            />
            <div className="grid items-start gap-6 lg:grid-cols-[1fr_400px]">
              <FacePreview content={draft} face={face} />
              <FaceForm key={picked} content={draft} face={face} onChange={patch} />
            </div>
          </>
        )
      }}
    </SiteDraft>
  )
}
