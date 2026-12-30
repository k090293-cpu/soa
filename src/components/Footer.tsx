import React from 'react';
import { useStudio } from '../context/StudioContext';
import { Lock, ArrowUp, ShieldCheck } from 'lucide-react';
import { SiteText } from './editable/SiteText';

export const Footer: React.FC = () => {
  const { navigateTo, setIsAdminModalOpen, isAdminLoggedIn, config, isHomeInlineEditMode } = useStudio();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 편집 모드에서는 페이지 이동을 막습니다 (문구 수정에 집중)
  const guardNav = (fn: () => void) => () => {
    if (isHomeInlineEditMode) return;
    fn();
  };

  const NAV_ITEMS: { key: string; page: 'home' | 'about' | 'works' | 'contact'; sectionId?: string; fallback: string }[] = [
    { key: 'home', page: 'home', fallback: 'HOME (메인)' },
    { key: 'about', page: 'about', fallback: 'ABOUT (소개·경력)' },
    { key: 'works', page: 'works', fallback: 'WORKS (전체 작업물)' },
    { key: 'performance', page: 'home', sectionId: 'performance', fallback: 'PERFORMANCE (성과)' },
    { key: 'contact', page: 'contact', fallback: 'CONTACT (연락처)' },
  ];

  const SERVICE_ITEMS = [
    '· 상세페이지 · 기획전 랜딩',
    '· 이벤트 배너 · 팝업',
    '· 시즌 프로모션 키비주얼',
    '· 쇼츠 · 릴스 숏폼 영상 편집',
    '· 브랜드 · 서비스 홍보 영상',
  ];

  return (
    <footer className="border-t border-[var(--ed-hair)] bg-[var(--ed-paper-2)] text-[var(--ed-soft)]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand info */}
          <div className="md:col-span-5 space-y-4">
            <div className="ed-display text-[var(--ed-ink)] text-[30px] sm:text-[36px] leading-none tracking-[-0.055em] flex items-baseline gap-0.5">
              <SiteText tkey="footer.brand" fallback="PORTFOLIO_SO.A" label="브랜드명" />
              <span className="text-[var(--ed-accent)]">.</span>
            </div>

            <div className="ed-mono text-[12px] tracking-[0.18em] text-[var(--ed-muted)]">
              <SiteText
                tkey="footer.role"
                fallback="VISUAL & VIDEO DESIGNER (시각·영상 디자이너) — JEJU, KR"
                label="푸터 역할 라벨"
              />
            </div>

            <p className="text-[12px] leading-[1.9] text-[var(--ed-muted)] max-w-sm">
              <SiteText
                tkey="footer.desc"
                fallback="상세페이지, 이벤트 배너·팝업, 시즌 프로모션, 숏폼·홍보 영상을 만드는 디자이너 김소아의 포트폴리오입니다. 브랜드 사내 디자이너로 실무 7년 0개월을 일했습니다."
                label="브랜드 소개"
                multiline
              />
            </p>

            <div className="ed-mono text-[12px] leading-[1.9] tracking-[0.04em] text-[var(--ed-muted)] space-y-1">
              <p>
                <SiteText tkey="footer.bizNo" fallback="대표: 김소아" label="대표 정보" />
              </p>
              <p>
                <SiteText tkey="footer.emailLabel" fallback="이메일:" label="이메일 라벨" /> {config.email}{' '}
                <SiteText tkey="footer.phoneLabel" fallback="| 연락처:" label="연락처 라벨" /> {config.phone}
              </p>
              <p>
                <SiteText tkey="footer.address" fallback="제주특별자치도 제주시" label="주소" multiline />
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 md:border-l border-[var(--ed-hair)] md:pl-8 space-y-3">
            <div className="ed-eyebrow">
              <SiteText tkey="footer.navTitle" fallback="NAVIGATION (바로가기)" label="네비 제목" />
            </div>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.sectionId ? `#${item.sectionId}` : `#${item.page}`}
                    onClick={(e) => {
                      e.preventDefault();
                      guardNav(() => navigateTo(item.page, item.sectionId))();
                    }}
                    className="text-[12px] text-[var(--ed-soft)] hover:text-[var(--ed-accent)] transition-colors cursor-pointer"
                  >
                    <SiteText tkey={`footer.nav.${item.key}`} fallback={item.fallback} label={`푸터 ${item.key}`} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Fields Quick Scope */}
          <div className="md:col-span-4 md:border-l border-[var(--ed-hair)] md:pl-8 space-y-3">
            <div className="ed-eyebrow">
              <SiteText tkey="footer.servicesTitle" fallback="FIELDS (분야)" label="분야 제목" />
            </div>
            <ul className="space-y-1.5">
              {SERVICE_ITEMS.map((item, idx) => (
                <li key={idx} className="ed-mono text-[12px] leading-relaxed tracking-[0.01em] text-[var(--ed-muted)]">
                  <SiteText tkey={`footer.service.${idx}`} fallback={item} label={`푸터 서비스${idx + 1}`} multiline />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="mt-10 pt-5 border-t border-[var(--ed-hair)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 ed-mono text-[12px] tracking-[0.1em] text-[var(--ed-muted)]">
          <div>
            <SiteText
              tkey="footer.copyright"
              fallback={`© ${new Date().getFullYear()} PORTFOLIO_SO.A. All rights reserved. (모든 권리 보유)`}
              label="저작권 문구"
            />
          </div>

          <div className="flex items-center gap-5">
            {/* Admin entry trigger */}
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
              className="flex items-center gap-1.5 text-[12px] text-[var(--ed-muted)] hover:text-[var(--ed-ink)] transition-colors cursor-pointer ed-mono"
            >
              {isAdminLoggedIn ? <ShieldCheck className="w-3 h-3 text-[var(--ed-accent)]" /> : <Lock className="w-3 h-3" />}
              <span>
                {isAdminLoggedIn ? (
                  <SiteText tkey="footer.adminLoggedIn" fallback="관리자 대시보드" label="관리자 버튼" />
                ) : (
                  <SiteText tkey="footer.adminLoggedOut" fallback="포트폴리오 관리자" label="관리자 버튼" />
                )}
              </span>
            </div>

            <div
              role="button"
              tabIndex={0}
              onClick={handleScrollTop}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleScrollTop();
                }
              }}
              className="flex items-center gap-1 text-[12px] text-[var(--ed-muted)] hover:text-[var(--ed-ink)] transition-colors cursor-pointer ed-mono"
            >
              <SiteText tkey="footer.toTop" fallback="맨 위로" label="맨위로 버튼" />
              <ArrowUp className="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
