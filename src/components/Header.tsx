import React, { useState, useEffect } from 'react';
import { useStudio } from '../context/StudioContext';
import { ArrowUpRight, Lock, Menu, X, ShieldCheck, Sun, Moon } from 'lucide-react';
import { SiteText } from './editable/SiteText';
import { EditableText } from './editable/EditableText';

export const Header: React.FC = () => {
  const {
    navigateTo,
    currentPage,
    setIsAdminModalOpen,
    isAdminLoggedIn,
    config,
    menuContent,
    theme,
    toggleTheme,
    updateNavMenu,
    setWorksCategoryFilter,
  } = useStudio();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = (menuContent.navMenus && menuContent.navMenus.length > 0
    ? menuContent.navMenus
    : [
        { id: '1', label: 'HOME', page: 'home' as const, enabled: true },
        { id: '2', label: 'ABOUT', page: 'about' as const, enabled: true },
        { id: '3', label: 'WORKS', page: 'works' as const, enabled: true },
        { id: '4', label: 'CONTACT', page: 'contact' as const, enabled: true },
      ]
  )
    /* 회사 면접용 포트폴리오: HOME · ABOUT · WORKS · CONTACT 로 정리합니다.
       (예전 저장본에 남아 있는 SERVICE(견적 안내) 메뉴는 보이지 않게 걸러냅니다) */
    .filter((m) => m.enabled !== false && m.page !== 'service');

  const handleNavClick = (page: 'home' | 'about' | 'works' | 'service' | 'contact') => {
    setMobileMenuOpen(false);
    // WORKS 메뉴로 들어올 때는 이전 화면(INDEX 행 등)에서 남은 카테고리 필터를 초기화해
    // 항상 전체 작업물이 보이도록 합니다.
    if (page === 'works') setWorksCategoryFilter('all');
    navigateTo(page);
  };

  return (
    <>
      {/* Top Studio Status Announcement Bar */}
      {config.statusBanner && (
        <aside
          aria-label="Studio status announcement"
          className="w-full bg-[var(--ed-paper-2)] border-b border-[var(--ed-hair)] text-[12px] text-[var(--ed-soft)] py-1.5 px-4 text-center"
        >
          <div className="mx-auto max-w-[1440px] flex items-center justify-center gap-2">
            <span className="inline-block w-1 h-1 rounded-full bg-[var(--ed-accent)]" />
            <span className="ed-mono tracking-[0.08em]">{config.statusBanner}</span>
          </div>
        </aside>
      )}

      {/* Main Navigation Bar */}
      <header
        className={`sticky top-0 z-40 w-full border-b border-[var(--ed-hair)] transition-all duration-200 ${
          isScrolled ? 'bg-[var(--app-header-bg)] backdrop-blur-md' : 'bg-[var(--ed-paper)]'
        }`}
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 h-14 md:h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="text-left font-display font-extrabold text-[15px] sm:text-base md:text-lg tracking-[-0.04em] text-[var(--ed-ink)] hover:text-[var(--ed-accent)] transition-colors whitespace-nowrap min-w-0 truncate flex items-center gap-1 cursor-pointer"
          >
            <span className="truncate">
              <SiteText tkey="header.brand" fallback="PORTFOLIO_SO.A" label="상단 브랜드명" />
            </span>
            <span className="text-[var(--ed-accent)] font-black shrink-0">.</span>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[12px] font-semibold">
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={`#${item.page}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.page);
                  }}
                  className={`transition-colors cursor-pointer whitespace-nowrap shrink-0 relative py-1 group ed-mono tracking-[0.16em] ${
                    isActive ? 'text-[var(--ed-ink)]' : 'text-[var(--ed-muted)] hover:text-[var(--ed-ink)]'
                  }`}
                >
                  <span>
                    <EditableText
                      value={item.label}
                      onSave={(v) => updateNavMenu(item.id, { label: v })}
                      label={`메뉴 ${item.label}`}
                    />
                  </span>
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-[var(--ed-accent)] transition-all duration-200 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action & Admin Lock */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Theme toggle (다크 / 라이트) */}
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? '화이트 모드로 전환' : '다크 모드로 전환'}
              aria-label={theme === 'dark' ? '화이트 모드로 전환' : '다크 모드로 전환'}
              className="hidden sm:flex h-8 px-2 items-center gap-1.5 border border-[var(--ed-hair)] text-[var(--ed-muted)] hover:text-[var(--ed-ink)] hover:border-[var(--ed-ink)] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-[var(--ed-accent)]" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
              <span className="hidden lg:inline ed-mono text-[12px] tracking-[0.1em]">
                {theme === 'dark' ? 'LIGHT' : 'DARK'}
              </span>
            </button>

            {/* Admin entry trigger — 편집 모드에서 라벨을 고칠 수 있도록 div 로 둡니다 */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setIsAdminModalOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsAdminModalOpen(true);
                }
              }}
              title={isAdminLoggedIn ? '관리자 대시보드 열기' : '관리자 로그인'}
              className={`hidden sm:flex h-8 px-2 items-center gap-1.5 border text-[13px] transition-colors cursor-pointer ${
                isAdminLoggedIn
                  ? 'border-[var(--ed-accent)]/50 text-[var(--ed-accent)]'
                  : 'border-[var(--ed-hair)] text-[var(--ed-muted)] hover:text-[var(--ed-ink)] hover:border-[var(--ed-ink)]'
              }`}
            >
              {isAdminLoggedIn ? <ShieldCheck className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              <span className="hidden lg:inline ed-mono text-[12px] tracking-[0.1em]">
                <SiteText tkey="header.admin" fallback="ADMIN" label="관리자 라벨" />
              </span>
            </div>

            {/* Primary Action — 연락처로 이동 */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="group h-8 px-3 sm:px-4 text-[var(--ed-paper)] bg-[var(--ed-ink)] hover:bg-[var(--ed-accent)] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="ed-mono text-[12px] sm:text-[12px] tracking-[0.12em] uppercase">
                <SiteText tkey="header.contact" fallback="연락하기" label="헤더 연락 버튼" />
              </span>
              <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden h-8 w-8 flex items-center justify-center text-[var(--ed-ink)] border border-transparent hover:border-[var(--ed-hair)] focus:outline-none shrink-0"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[var(--ed-hair)] bg-[var(--ed-paper)] px-5 py-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`block w-full text-left py-2.5 border-b border-[var(--ed-hair)]/60 ed-mono text-[12px] tracking-[0.14em] transition-colors cursor-pointer ${
                  currentPage === item.page ? 'text-[var(--ed-accent)]' : 'text-[var(--ed-soft)] hover:text-[var(--ed-ink)]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 flex items-center justify-between gap-3">
              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsAdminModalOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    setIsAdminModalOpen(true);
                  }
                }}
                className="text-[12px] text-[var(--ed-muted)] hover:text-[var(--ed-ink)] flex items-center gap-1.5 cursor-pointer ed-mono"
              >
                <Lock className="w-3 h-3" />
                <span>
                  <SiteText tkey="header.adminLogin" fallback="관리자 로그인" label="관리자 로그인 라벨" />
                </span>
              </div>
              <button
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? '화이트 모드로 전환' : '다크 모드로 전환'}
                className="sm:hidden text-[12px] text-[var(--ed-muted)] hover:text-[var(--ed-ink)] flex items-center gap-1.5 cursor-pointer ed-mono"
              >
                {theme === 'dark' ? <Sun className="w-3 h-3 text-[var(--ed-accent)]" /> : <Moon className="w-3 h-3" />}
                <span>{theme === 'dark' ? '화이트 모드' : '다크 모드'}</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
