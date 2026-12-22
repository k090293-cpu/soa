import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

// PWA: 홈 화면 웹앱 설치용 서비스 워커 등록.
// public/sw.js 는 아무것도 캐시하지 않는 패스스루 워커라 API·HTML·새 배포가 항상 실시간으로 반영됩니다.
// 등록이 실패해도 사이트 동작에는 영향이 없도록 조용히 무시합니다.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
