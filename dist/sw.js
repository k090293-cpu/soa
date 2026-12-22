/*
 * soa-eight.vercel.app — 최소 서비스 워커 (PWA 설치용)
 *
 * 의도적으로 "아무것도 캐시하지 않습니다".
 *  - /api/content·/api/media 등 API 응답과 모든 HTML·페이지 이동은 항상 네트워크에서 바로 받습니다.
 *    (관리자 편집·새 배포가 즉시 반영되도록, 옛 캐시로 고정되는 일이 없게)
 *  - fetch 핸들러는 브라우저 기본 네트워크 처리를 그대로 두기 위해 respondWith 를 호출하지 않습니다.
 *    → 오프라인 폴백 캐시 없음. 설치 프롬프트(Chromium)용 fetch 핸들러만 존재합니다.
 *  - 새 버전이 배포되면 install 에서 바로 skipWaiting, activate 에서 clients.claim 으로 교체합니다.
 */

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // 예전 실험용 캐시가 남아 있으면 정리 (이 워커는 캐시를 만들지 않음)
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      } catch (e) {
        /* caches API 미지원 환경은 무시 */
      }
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', () => {
  // 패스스루: respondWith 를 호출하지 않으면 브라우저가 네트워크로 직접 요청합니다.
  // (API·HTML·정적 자산 모두 캐시하지 않음)
});
