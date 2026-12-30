import React from 'react';
import { useStudio } from '../context/StudioContext';
import { ArrowUpRight } from 'lucide-react';
import { SiteText } from './editable/SiteText';

/**
 * INDEX 섹션 — 01 상세페이지 / 02 프로모션·배너 / 03 숏폼·영상 / 04 AI 디자인.
 *
 * 레퍼런스처럼 왼쪽에 큰 Index 타이틀과 아스테리스크, 오른쪽에 1px 헤어라인으로 나뉜 행.
 * 각 행을 누르면 #works 페이지가 해당 카테고리로 필터된 채 열립니다.
 *
 * 숫자(01~04) · 행 제목 · 영문 · 설명 · "VIEW WORKS" 까지 모두 SiteText 로 연결되어
 * 관리자 편집 모드에서 한 글자씩 고칠 수 있습니다.
 * (행의 key 값은 works 카테고리 필터와 연결되므로 화면에서 바꾸지 않습니다)
 */

const INDEX_ROWS = [
  {
    no: '01',
    key: 'web',
    title: '상세페이지',
    en: 'WEB & DETAIL DESIGN (웹·상세 디자인)',
    note: '상품의 소구점을 읽는 순서대로',
  },
  {
    no: '02',
    key: 'promotion',
    title: '프로모션 · 배너',
    en: 'PROMOTION DESIGN (프로모션 디자인)',
    note: '시즌 세일 · 기획전 키비주얼',
  },
  {
    no: '03',
    key: 'video',
    title: '숏폼 · 영상',
    en: 'SHORT-FORM & VIDEO (숏폼·영상)',
    note: '쇼츠 · 릴스 세로형 편집',
  },
  {
    no: '04',
    key: 'ai',
    title: 'AI 디자인',
    en: 'GENERATIVE AI DESIGN (생성형 AI 디자인)',
    note: 'AI 캐릭터 · 생성형 이미지',
  },
];

const Asterisk: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 100 100" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="7">
    <line x1="50" y1="6" x2="50" y2="94" />
    <line x1="11.9" y1="28" x2="88.1" y2="72" />
    <line x1="11.9" y1="72" x2="88.1" y2="28" />
  </svg>
);

export const SectionIndex: React.FC = () => {
  const { navigateTo, setWorksCategoryFilter, isHomeInlineEditMode } = useStudio();

  const goCategory = (key: string) => {
    if (isHomeInlineEditMode) return;
    setWorksCategoryFilter(key);
    navigateTo('works');
  };

  return (
    <section id="index" className="border-t border-[var(--ed-hair)] py-9 md:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          {/* 왼쪽 — Index 타이틀 + 아스테리스크 */}
          <div className="lg:col-span-4 flex flex-col justify-between lg:min-h-[240px]">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--ed-accent)]" />
                <span className="ed-eyebrow">
                  <SiteText
                    tkey="index.kicker"
                    fallback="CATEGORY INDEX (카테고리 목차)"
                    label="INDEX 킥커"
                  />
                </span>
              </div>

              <h2 className="mt-3 ed-display text-[var(--ed-ink)] text-[clamp(36px,9vw,112px)] leading-[0.82] tracking-[-0.05em]">
                <SiteText tkey="index.title" fallback="Index" ko="목차" label="INDEX 대형 제목" />
              </h2>
            </div>

            <div className="mt-4 lg:mt-8 flex items-end justify-between">
              <Asterisk className="w-8 h-8 md:w-16 md:h-16 text-[var(--ed-accent)]" />
              <span className="ed-mono text-[12px] tracking-[0.16em] text-[var(--ed-muted)] whitespace-pre-line text-right">
                <SiteText
                  tkey="index.sub"
                  fallback={'SELECTED CATEGORIES (선별 카테고리)\n01 — 04'}
                  label="INDEX 하단 라벨"
                  multiline
                />
              </span>
            </div>
          </div>

          {/* 오른쪽 — 카테고리 행 */}
          <div className="lg:col-span-8">
            <div className="border-b border-[var(--ed-hair)]">
              {INDEX_ROWS.map((row) => (
                <a
                  key={row.key}
                  href="#works"
                  onClick={(e) => {
                    e.preventDefault();
                    goCategory(row.key);
                  }}
                  className="group w-full grid grid-cols-[34px_1fr_auto] md:grid-cols-[52px_1fr_auto] items-center gap-3 md:gap-6 border-t border-[var(--ed-hair)] py-3.5 md:py-7 px-2 md:px-4 text-left transition-colors duration-200 hover:bg-[var(--ed-ink)] cursor-pointer"
                >
                  <span className="ed-mono text-[12px] md:text-[12px] tracking-[0.12em] text-[var(--ed-accent)] group-hover:text-[var(--ed-paper)] transition-colors">
                    <SiteText
                      tkey={`index.${row.key}.no`}
                      fallback={row.no}
                      label={`INDEX ${row.no} 번호`}
                    />
                  </span>

                  <span className="min-w-0">
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-display text-[16px] md:text-[1.6rem] font-bold tracking-[-0.02em] text-[var(--ed-ink)] group-hover:text-[var(--ed-paper)] transition-colors">
                        <SiteText tkey={`index.${row.key}.title`} fallback={row.title} label={`INDEX ${row.no} 제목`} />
                      </span>
                      <span className="ed-mono text-[12px] md:text-[12px] tracking-[0.14em] text-[var(--ed-muted)] group-hover:text-[var(--ed-paper)]/70 transition-colors">
                        <SiteText tkey={`index.${row.key}.en`} fallback={row.en} label={`INDEX ${row.no} 영문`} />
                      </span>
                    </span>
                    <span className="mt-1 block text-[12px] text-[var(--ed-muted)] group-hover:text-[var(--ed-paper)]/60 transition-colors">
                      <SiteText
                        tkey={`index.${row.key}.note`}
                        fallback={row.note}
                        label={`INDEX ${row.no} 설명`}
                      />
                    </span>
                  </span>

                  <span className="flex items-center gap-2 ed-mono text-[12px] tracking-[0.14em] text-[var(--ed-muted)] group-hover:text-[var(--ed-paper)] transition-colors shrink-0">
                    <span className="hidden sm:inline">
                      <SiteText tkey="index.view" fallback="VIEW WORKS (작업물 보기)" label="INDEX 행 버튼" />
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 md:w-4 md:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
