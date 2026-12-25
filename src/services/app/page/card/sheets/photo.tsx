'use client'

import type { Photo as PhotoValue } from '@/lib/site'
import { cn } from '@/lib/utils'
import styles from './sheets.module.css'

/** 4:5 자리에 맞춘 사진. 자리가 먼저 잡혀 있어 글이 밀리지 않는다. */
export function Photo({
  photo,
  alt,
  small,
  className,
}: {
  photo: PhotoValue
  alt: string
  small?: boolean
  className?: string
}) {
  return (
    <img
      src={photo.url}
      srcSet={photo.thumb ? `${photo.thumb} 576w, ${photo.url} ${photo.width}w` : undefined}
      sizes={small ? '(min-width: 700px) 320px, 70vw' : '(min-width: 700px) 480px, 90vw'}
      width={photo.width}
      height={photo.height}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={cn(styles.photo, className)}
    />
  )
}
