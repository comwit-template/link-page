import { useSyncExternalStore } from 'react'

const never = () => () => {}

/** 지금 열려 있는 주소. 연결한 도메인이 바뀌어도 QR 이 그 주소를 따른다. 서버에서는 비어 있다. */
export const useOrigin = () => useSyncExternalStore(never, () => location.origin, () => '')
