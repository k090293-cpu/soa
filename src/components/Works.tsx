import React, { useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { Project } from '../types';
import { ArrowUpRight, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { EditableText } from './editable/EditableText';
import { SiteText } from './editable/SiteText';
import { sortProjectsForDisplay } from '../utils/workSort';
import { CATEGORY_KO, categoryWithKo, withKorean } from '../utils/bilingual';

/**
 * 홈 'SELECTED PORTFOLIO' 에 보여 줄 대표 프로젝트를 고릅니다.
 *  · 포트폴리오 맨 상단은 표지가 움직이는 목업(GIF · 애니메이션) 작업물을 고정하고,
 *  · 그 아래로 나머지 작업물을 최신 날짜순으로 채워 최대 limit 개까지만 돌려줍니다.
 */
export const pickRepresentativeProjects = (projects: Project[], limit: number): Project[] => {
  if (!limit || limit <= 0) return [];
  return sortProjectsForDisplay(projects, 'all').slice(0, limit);
};

interface WorksProps {
  /**
   * 홈 화면에서는 대표 프로젝트만 최대 이 개수만큼 보여 줍니다.
   * (지정하지 않으면 기존처럼 전체 프로젝트를 모두 표시 — #works 전체 페이지)
   */
  representativeLimit?: number;
}

/**
 * 화면에 보여 줄 작업물을 고릅니다.
 *  · 홈(representativeLimit 지정): 'ALL' 이면 움직이는 목업 표지 카드를 맨 위에 고정하고 최신 날짜순으로 limit 개만큼,
 *    카테고리를 고르면 전체 작업물에서 해당 카테고리를 모두 (움직이는 목업 먼저 + 최신 날짜순으로) 보여 줍니다.
 *  · #works 페이지(미지정): 항상 전체 작업물에서 고릅니다. (ALL 은 움직이는 목업 고정 + 그 아래 최신 날짜순)
 */
export const selectWorksProjects = (
  projects: Project[],
  activeFilter: string,
  representativeLimit?: number
): Project[] => {
  const sorted = sortProjectsForDisplay(projects, activeFilter);
  if (representativeLimit && activeFilter === 'all') return sorted.slice(0, representativeLimit);
  return sorted;
};

/**
 * 선별 작업물 섹션 — 에디토리얼 카드.
 *  · 얼굴 없는(KPI 없는) 얇은 보더 카드 + 카테고리 번호 · 제목 · 클라이언트/태그
 *  · 카드를 누르면 #works/<id> 상세 페이지로 이동합니다.
 */
export const Works: React.FC<WorksProps> = ({ representativeLimit }) => {
  const {
    projects,
    setActiveProjectDetail,
    menuContent,
    updateHomeContent,
    navigateTo,
    setWorksCategoryFilter,
    isScreenEditMode,
    isAdminLoggedIn,
    swapProjects,
  } = useStudio();
  const [activeFilter, setActiveFilter] = useState<string>('all');

  // 관리자가 '화면에서 편집' 을 켜 둔 동안에만 카드에 순서 이동 버튼을 띄웁니다.
  const canEditOrder = isScreenEditMode && isAdminLoggedIn;

  const categoriesList = menuContent.worksCategories && menuContent.worksCategories.length > 0
    ? menuContent.worksCategories
    : [
        { id: '1', key: 'web', label: '01. WEB DESIGN' },
        { id: '2', key: 'promotion', label: '02. PROMOTION DESIGN' },
        { id: '3', key: 'video', label: '03. VIDEO DESIGN' },
      ];

  // 홈 필터 탭 — 기본 4개(ALL·DETAIL·PROMOTION·VIDEO) 뒤에
  // 메뉴에서 새로 추가한 카테고리(예: `04. AI DESIGN`)를 자동으로 붙입니다.
  const baseTabs = [
    { key: 'all', label: 'ALL (전체)' },
    { key: 'web', label: 'DETAIL (상세페이지)' },
    { key: 'promotion', label: 'PROMOTION (프로모션)' },
    { key: 'video', label: 'VIDEO (영상)' },
  ];
  const extraTabs = categoriesList
    .filter((c) => !baseTabs.some((t) => t.key === c.key))
    .map((c) => {
      const rawLabel =
        c.label.replace(/^\d+\.\s*/, '').replace(/\s*DESIGN$/, '').trim() || c.key.toUpperCase();
      return { key: c.key, label: withKorean(rawLabel, CATEGORY_KO[rawLabel.toUpperCase()]) };
    });

  const filterTabs = [...baseTabs, ...extraTabs];

  // 홈에서는 'ALL' 일 때만 대표 프로젝트(최대 representativeLimit 개)를 보여 주고,
  // 카테고리(DETAIL·PROMOTION·VIDEO)를 고르면 전체 작업물에서 해당 카테고리를 모두 보여 줍니다.
  const filteredProjects = selectWorksProjects(projects, activeFilter, representativeLimit);

  const categoryWorksCount = (key: string) => projects.filter((p) => p.category === key).length;

  // 홈에서 카테고리를 골랐을 때는 대표 6개가 아니라 전체 작업물을 보고 있다는 것을 알려 줍니다.
  const isShowingAllOfCategory = Boolean(representativeLimit) && activeFilter !== 'all';

  const categoryNumber = (project: Project): string => {
    const idx = categoriesList.findIndex((c) => c.key === project.category);
    return idx >= 0 ? String(idx + 1).padStart(2, '0') : '00';
  };

  return (
    <section id="works" className="border-t border-[var(--ed-hair)] py-9 md:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 mb-6 md:mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="ed-mono text-[12px] tracking-[0.18em] text-[var(--ed-accent)]">
                <SiteText tkey="works.number" fallback="03" label="WORKS 섹션 번호" />
              </span>
              <span className="ed-eyebrow">
                <SiteText tkey="works.kicker" fallback="SELECTED PORTFOLIO (선별 작업물)" label="WORKS 상단 라벨" />
              </span>
            </div>

            <h2 className="mt-3 font-display text-[22px] sm:text-4xl md:text-[2.8rem] font-bold leading-[1.2] tracking-[-0.035em] text-[var(--ed-ink)]">
              <EditableText
                value={withKorean(menuContent.home.worksTitle || '선별한 작업물', '포트폴리오')}
                onSave={(v) => updateHomeContent({ worksTitle: v })}
                label="WORKS 제목"
                multiline
              />
            </h2>

            <p className="mt-3 text-[14px] leading-[1.85] text-[var(--ed-muted)] max-w-xl" style={{ wordBreak: 'keep-all' }}>
              <EditableText
                value={
                  menuContent.home.worksSubtitle ||
                  '가구·아동복 브랜드의 상세페이지, 이벤트 배너·팝업, 시즌 프로모션, 숏폼 영상 중에서 대표 작업을 골랐습니다.'
                }
                onSave={(v) => updateHomeContent({ worksSubtitle: v })}
                label="WORKS 설명"
                multiline
              />
            </p>
          </div>

          {/* Filter — 에디토리얼 텍스트 탭 */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--ed-hair)] lg:border-t-0 pt-4 lg:pt-0">
            {filterTabs.map((tab) => (
              <a
                key={tab.key}
                href="#works"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveFilter(tab.key);
                }}
                className={`ed-mono text-[12px] tracking-[0.14em] pb-1 border-b transition-colors cursor-pointer whitespace-nowrap ${
                  activeFilter === tab.key
                    ? 'text-[var(--ed-ink)] border-[var(--ed-accent)]'
                    : 'text-[var(--ed-muted)] border-transparent hover:text-[var(--ed-ink)]'
                }`}
              >
                <SiteText
                  tkey={`works.tab.${tab.key}`}
                  fallback={tab.label}
                  label={`작업물 필터 ${tab.label}`}
                />
              </a>
            ))}
          </div>
        </div>

        {/* 홈에서 카테고리를 골랐을 때: 대표 6개가 아닌 카테고리 전체가 나온다는 안내 */}
        {isShowingAllOfCategory && (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 -mt-4 pb-3 border-b border-[var(--ed-hair)]">
            <span className="ed-mono text-[12px] tracking-[0.14em] text-[var(--ed-muted)]">
              {filterTabs.find((t) => t.key === activeFilter)?.label || activeFilter.toUpperCase()}
              <span className="text-[var(--ed-accent)]"> · </span>
              {categoryWorksCount(activeFilter)} WORKS ({categoryWorksCount(activeFilter)}건)
            </span>
            <a
              href="#works"
              onClick={(e) => {
                e.preventDefault();
                setWorksCategoryFilter(activeFilter);
                navigateTo('works');
              }}
              className="group inline-flex items-center gap-1.5 ed-mono text-[12px] tracking-[0.14em] uppercase text-[var(--ed-ink)] hover:text-[var(--ed-accent)] transition-colors cursor-pointer"
            >
              <SiteText
                tkey="works.gotoAllInCategory"
                fallback="WORKS 전체에서 보기"
                label="카테고리 전체 보기 링크"
              />
              <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        )}

        {/* Projects Grid */}
        {filteredProjects.length === 0 && (
          <div className="p-12 text-center border border-[var(--ed-hair)] bg-[var(--ed-panel)]">
            <p className="text-[var(--ed-muted)] text-[15px]">
              <SiteText
                tkey="works.homeEmpty"
                fallback="이 카테고리의 작업물을 준비 중입니다. 전체 작업물에서 다른 프로젝트를 볼 수 있습니다."
                label="홈 카테고리 빈 상태 문구"
              />
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-7 sm:gap-x-7 sm:gap-y-12">
          {filteredProjects.map((project: Project, idx: number) => (
            <a
              key={project.id}
              href={`#works/${project.id}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                setActiveProjectDetail(project);
              }}
              className="group flex flex-col cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--ed-hair)] bg-[var(--ed-paper-2)]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                  loading={idx < 3 ? 'eager' : 'lazy'}
                />

                <span className="absolute top-0 left-0 bg-[var(--ed-paper)] border-r border-b border-[var(--ed-hair)] px-2 py-1 ed-mono text-[12px] tracking-[0.08em] text-[var(--ed-ink)] sm:px-2.5 sm:py-1.5 sm:tracking-[0.1em]">
                  {categoryNumber(project)}
                </span>

                {project.gallery?.some((m) => m.type === 'video') && (
                  <span className="absolute top-2 right-2 bg-[var(--ed-ink)] text-[var(--ed-paper)] px-1.5 py-0.5 ed-mono text-[12px] tracking-[0.08em] flex items-center gap-1 sm:top-2.5 sm:right-2.5 sm:px-2 sm:py-1 sm:tracking-[0.12em]">
                    <Play className="w-2.5 h-2.5 fill-current" />
                    VIDEO (영상)
                  </span>
                )}

                <span className="absolute bottom-2 right-2 bg-[var(--ed-paper)] border border-[var(--ed-hair)] px-1.5 py-0.5 ed-mono text-[12px] text-[var(--ed-muted)] sm:bottom-2.5 sm:right-2.5 sm:px-2">
                  {project.year}
                </span>

                {/* 순서 이동 — '화면에서 편집' 이 켜져 있을 때만 보입니다.
                    현재 화면에 보이는 앞/뒤 카드와 자리를 맞바꾸고, /api/content 에 자동 저장됩니다.
                    카드(<a>) 클릭으로 상세 페이지가 열리지 않도록 막습니다. */}
                {canEditOrder && (
                  <div
                    data-ui="works-order-controls"
                    className="absolute bottom-2 left-2 z-20 flex items-center gap-0.5 sm:bottom-2.5 sm:left-2.5 sm:gap-1"
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const prev = filteredProjects[idx - 1];
                        if (prev) swapProjects(project.id, prev.id);
                      }}
                      className={`h-6 w-6 sm:h-7 sm:w-7 flex items-center justify-center border border-[var(--ed-hair)] bg-[var(--ed-paper)]/95 text-[var(--ed-ink)] shadow-sm transition-colors cursor-pointer hover:bg-[var(--ed-ink)] hover:text-[var(--ed-paper)] ${
                        idx > 0 ? '' : 'opacity-30 hover:bg-[var(--ed-paper)]/95 hover:text-[var(--ed-ink)] cursor-default'
                      }`}
                      title={idx > 0 ? '앞 작업물과 순서 바꾸기' : '첫 번째 작업물입니다'}
                      aria-label="순서를 앞으로"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const next = filteredProjects[idx + 1];
                        if (next) swapProjects(project.id, next.id);
                      }}
                      className={`h-6 w-6 sm:h-7 sm:w-7 flex items-center justify-center border border-[var(--ed-hair)] bg-[var(--ed-paper)]/95 text-[var(--ed-ink)] shadow-sm transition-colors cursor-pointer hover:bg-[var(--ed-ink)] hover:text-[var(--ed-paper)] ${
                        idx < filteredProjects.length - 1 ? '' : 'opacity-30 hover:bg-[var(--ed-paper)]/95 hover:text-[var(--ed-ink)] cursor-default'
                      }`}
                      title={
                        idx < filteredProjects.length - 1 ? '뒤 작업물과 순서 바꾸기' : '마지막 작업물입니다'
                      }
                      aria-label="순서를 뒤로"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Meta */}
              <div className="pt-3 sm:pt-4 flex-1 flex flex-col">
                <div className="flex flex-col items-start gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 ed-mono text-[12px] tracking-[0.08em] sm:tracking-[0.12em] text-[var(--ed-muted)]">
                  <span className="w-full truncate sm:w-auto sm:min-w-0">{project.client}</span>
                  <span className="w-full truncate sm:w-auto sm:shrink-0">{categoryWithKo(project.categoryLabel.split('.').slice(1).join('.').trim() || project.category.toUpperCase())}</span>
                </div>

                <h3 className="mt-1.5 sm:mt-2 font-display text-[14px] sm:text-lg font-bold leading-[1.35] sm:leading-snug tracking-[-0.02em] text-[var(--ed-ink)] group-hover:text-[var(--ed-accent)] transition-colors break-words [word-break:keep-all] sm:[word-break:normal]">
                  {project.title}
                </h3>

                <p className="mt-1 sm:mt-1.5 text-[12px] leading-relaxed text-[var(--ed-muted)] line-clamp-2 [word-break:keep-all] sm:[word-break:normal]">
                  {project.summary || project.strategy}
                </p>

                <div className="mt-auto pt-2.5 sm:mt-4 sm:pt-3 border-t border-[var(--ed-hair)] flex items-center justify-between gap-2 sm:gap-3">
                  <div className="min-w-0 flex items-center gap-1.5 text-[12px] text-[var(--ed-soft)] overflow-hidden">
                    <span className="truncate">{project.tags[0]}</span>
                    {project.tags[1] && (
                      <>
                        <span className="hidden sm:inline text-[var(--ed-hair)]">/</span>
                        <span className="hidden sm:block truncate">{project.tags[1]}</span>
                      </>
                    )}
                  </div>

                  <span className="ed-mono text-[12px] tracking-[0.14em] text-[var(--ed-ink)] flex items-center gap-1 shrink-0 group-hover:text-[var(--ed-accent)] transition-colors">
                    <SiteText tkey="works.detailCta" fallback="VIEW (보기)" label="상세보기 버튼" />
                    <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
