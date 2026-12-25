/**
 * 지금 화면을 인터넷 없이도 다시 열 수 있게 담는다.
 *
 * 문서는 서비스 워커가 설치할 때 받아 둔다(`src/app/sw.ts` 의 precache). 첫 방문에서는 서비스 워커가
 * 켜지기 전에 받은 글꼴, 스크립트, 그림이 담기지 않으므로 여기서 한 번 더 지나가게 한다.
 */
export async function keepPage(path: string): Promise<boolean> {
  if (!('serviceWorker' in navigator) || !('caches' in window) || process.env.NODE_ENV !== 'production')
    return false
  try {
    const ready = await Promise.race([
      navigator.serviceWorker.ready.then(() => true),
      new Promise<false>((done) => setTimeout(() => done(false), 15000)),
    ])
    if (!ready) return false
    if (!navigator.serviceWorker.controller)
      await Promise.race([
        new Promise((done) =>
          navigator.serviceWorker.addEventListener('controllerchange', done, { once: true }),
        ),
        new Promise((done) => setTimeout(done, 3000)),
      ])
    if (!navigator.serviceWorker.controller) return false
    const files = new Set(
      performance
        .getEntriesByType('resource')
        .map(({ name }) => name)
        .filter((name) => name.startsWith(location.origin) && /\.(?:js|css|woff2|webp|png)(?:\?|$)/.test(name)),
    )
    await Promise.all([...files].map((file) => fetch(file).then((response) => response.arrayBuffer())))
    return Boolean(await caches.match(path, { ignoreSearch: true }))
  } catch {
    return false
  }
}
