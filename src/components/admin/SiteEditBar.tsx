import React from 'react';
import { useStudio } from '../../context/StudioContext';
import { PanelRightOpen, X, Home, User, LayoutGrid, Mail, Check, Loader2, CloudOff } from 'lucide-react';

/**
 * 사이트 전체 편집 바.
 *
 * 관리자로 로그인한 뒤 "화면에서 편집"을 켜면 관리자 패널이 닫히고 실제 사이트가 그대로 보입니다.
 * 이 바는 화면 맨 아래에만 붙어, 페이지를 옮겨 다니며 보이는 글자를 클릭해 고칠 수 있게 합니다.
 *
 *  · 페이지 탭: 홈 / 소개 / 작업물 / 연락처 (편집 중에는 머리글 메뉴 클릭이 편집으로 잡히므로 여기로 이동)
 *  · 저장 상태: 서버 자동 저장 여부를 그대로 보여 줍니다.
 *  · 관리자 패널: 큰 편집 화면(프로젝트·설정·레이어)을 다시 엽니다.
 */
export const SiteEditBar: React.FC = () => {
  const {
    isScreenEditMode,
    setIsScreenEditMode,
    isAdminLoggedIn,
    currentPage,
    navigateTo,
    setIsAdminModalOpen,
    isSavingToServer,
    lastServerSaveAt,
    isServerOnline,
    isHomeInlineEditMode,
  } = useStudio();

  if (!isScreenEditMode || !isAdminLoggedIn) return null;

  const pages: { key: 'home' | 'about' | 'works' | 'contact'; label: string; icon: React.ReactNode }[] = [
    { key: 'home', label: '홈', icon: <Home className="w-3 h-3" /> },
    { key: 'about', label: '소개', icon: <User className="w-3 h-3" /> },
    { key: 'works', label: '작업물', icon: <LayoutGrid className="w-3 h-3" /> },
    { key: 'contact', label: '연락처', icon: <Mail className="w-3 h-3" /> },
  ];

  const go = (page: 'home' | 'about' | 'works' | 'contact') => {
    // 편집 중인 입력이 있으면 먼저 저장되도록 포커스를 품니다.
    const active = document.activeElement as HTMLElement | null;
    if (active?.isContentEditable) active.blur();
    navigateTo(page);
  };

  const saveLabel = isSavingToServer
    ? '저장 중…'
    : lastServerSaveAt
    ? '자동 저장됨'
    : '변경 없음';

  return (
    <div
      data-ui="screen-edit-bar"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--ed-ink)]/20 bg-[var(--ed-ink)] text-[var(--ed-paper)] shadow-[0_-8px_24px_rgba(0,0,0,0.12)]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-5 py-2 flex flex-wrap items-center gap-x-4 gap-y-2">
        {/* 상태 */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--ed-accent)] animate-pulse" />
          <span className="ed-mono text-[12px] tracking-[0.16em] uppercase">EDIT MODE</span>
          <span className="hidden md:inline text-[12px] text-[var(--ed-paper)]/60">
            글자를 클릭하면 고칠 수 있고, 작업물 카드의 ◀ ▶ 로 순서를 바꿉니다
          </span>
        </div>

        {/* 페이지 탭 */}
        <div className="flex items-center gap-1 order-3 sm:order-none w-full sm:w-auto">
          {pages.map((p) => {
            const active = currentPage === p.key;
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => go(p.key)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 border ed-mono text-[12px] tracking-[0.08em] transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--ed-paper)] text-[var(--ed-ink)] border-[var(--ed-paper)]'
                    : 'border-[var(--ed-paper)]/25 text-[var(--ed-paper)]/80 hover:border-[var(--ed-paper)]/60 hover:text-[var(--ed-paper)]'
                }`}
              >
                {p.icon}
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>

        {/* 오른쪽 — 저장 상태 · 패널 · 종료 */}
        <div className="ml-auto flex items-center gap-3 shrink-0">
          <span className="hidden sm:flex items-center gap-1.5 ed-mono text-[12px] tracking-[0.08em] text-[var(--ed-paper)]/70">
            {!isServerOnline ? (
              <>
                <CloudOff className="w-3 h-3" />
                <span>브라우저에만 저장</span>
              </>
            ) : isSavingToServer ? (
              <>
                <Loader2 className="w-3 h-3 animate-spin" />
                <span>{saveLabel}</span>
              </>
            ) : (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span>{saveLabel}</span>
              </>
            )}
          </span>

          <button
            type="button"
            onClick={() => {
              setIsScreenEditMode(false);
              setIsAdminModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--ed-paper)]/25 ed-mono text-[12px] tracking-[0.08em] text-[var(--ed-paper)]/85 hover:border-[var(--ed-paper)]/60 hover:text-[var(--ed-paper)] transition-colors cursor-pointer"
            title="프로젝트·설정을 관리하는 관리자 패널 열기"
          >
            <PanelRightOpen className="w-3 h-3" />
            <span>관리자 패널</span>
          </button>

          <button
            type="button"
            onClick={() => setIsScreenEditMode(false)}
            className="flex items-center gap-1 px-2 py-1.5 bg-[var(--ed-paper)]/10 border border-[var(--ed-paper)]/25 ed-mono text-[12px] tracking-[0.08em] text-[var(--ed-paper)] hover:bg-[var(--ed-paper)]/20 transition-colors cursor-pointer"
            title="편집을 끝내고 방문자 화면으로 돌아갑니다"
          >
            <X className="w-3 h-3" />
            <span>편집 끝내기</span>
          </button>
        </div>
      </div>

      {/* 편집 모드 안내 — 처음 켰을 때 한 번만 눈에 띄게 */}
      {isHomeInlineEditMode && (
        <div className="hidden md:block border-t border-[var(--ed-paper)]/15">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-1.5 text-[12px] text-[var(--ed-paper)]/55">
            블록을 옮기려면 블록 좌상단 그립을 드래그하세요 · 삭제는 우측 상단 휴지통 · 되돌리기는 Ctrl/Cmd+Z ·
            문구는 바깥을 클릭하면 자동 저장됩니다
          </div>
        </div>
      )}
    </div>
  );
};
