import React from 'react';
import { StudioProvider, useStudio } from './context/StudioContext';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { WorksPage } from './pages/WorksPage';
import { ContactPage } from './pages/ContactPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingCTA } from './components/FloatingCTA';
import { AdminModal } from './components/admin/AdminModal';
import { SiteEditBar } from './components/admin/SiteEditBar';

const AppContent: React.FC = () => {
  const { currentPage, activeProjectDetail, isHydrated, isScreenEditMode } = useStudio();

  // 저장본에 IndexedDB 미디어 참조(idb-media://)가 남아 있으면, 실제 이미지로 복원되기 전에
  // <img src="idb-media://..."> 가 렌더되어 브라우저가 알 수 없는 스킴 오류를 냅니다.
  // 복원이 끝날 때까지 아주 짧게 대기 화면을 보여 줍니다.
  // (참조가 없는 일반 방문자는 isHydrated 가 처음부터 true 라 이 화면을 보지 않습니다)
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-[var(--app-bg)] text-[var(--app-fg)] flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-3">
          <div className="w-6 h-6 rounded-full border-2 border-zinc-600 border-t-blue-500 animate-spin" />
          <p className="text-[13px] text-zinc-400 tracking-wide">이미지 불러오는 중…</p>
        </div>
      </div>
    );
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage />;
      case 'works':
        return <WorksPage />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div
      className={`min-h-screen bg-[var(--app-bg)] text-[var(--app-fg)] selection:bg-blue-600 selection:text-white flex flex-col font-sans ${
        isScreenEditMode ? 'pb-20' : ''
      }`}
    >
      {/* Top Header with Menu Navigation */}
      <Header />

      {/*
        * 작업물을 고르면 팝업이 아니라 화면 자체가 상세 페이지로 바뀝니다.
        * 주소는 #works/<id> 로 남아 새로고침·공유·뒤로가기가 그대로 동작합니다.
        */}
      <main className="flex-1">
        {activeProjectDetail ? <ProjectDetailPage project={activeProjectDetail} /> : renderCurrentPage()}
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Conversion Floating Button */}
      <FloatingCTA />

      {/* 화면에서 편집 바 — 관리자만, 편집 모드일 때만 보입니다 */}
      <SiteEditBar />

      {/* Admin Panel Modal */}
      <AdminModal />
    </div>
  );
};

export default function App() {
  return (
    <StudioProvider>
      <AppContent />
    </StudioProvider>
  );
}
