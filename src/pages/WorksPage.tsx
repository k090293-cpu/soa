import React, { useState, useEffect, useMemo } from 'react';
import { useStudio } from '../context/StudioContext';
import { Project } from '../types';
import { sortProjectsForDisplay } from '../utils/workSort';
import { categoryWithKo } from '../utils/bilingual';
import {
  ArrowUpRight,
  TrendingUp,
  Sparkles,
  Search,
  Play
} from 'lucide-react';

export const WorksPage: React.FC = () => {
  const { projects, setActiveProjectDetail, navigateTo, menuContent, worksCategoryFilter, setWorksCategoryFilter } = useStudio();
  const [activeFilter, setActiveFilter] = useState<string>(worksCategoryFilter || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  // 홈 INDEX 행에서 넘어온 카테고리 필터를 반영합니다.
  useEffect(() => {
    setActiveFilter(worksCategoryFilter || 'all');
  }, [worksCategoryFilter]);

  const selectFilter = (key: string) => {
    setActiveFilter(key);
    setWorksCategoryFilter(key);
  };

  const categoriesList = menuContent.worksCategories && menuContent.worksCategories.length > 0
    ? menuContent.worksCategories
    : [
        { id: '1', key: 'web', label: '01. WEB DESIGN' },
        { id: '2', key: 'promotion', label: '02. PROMOTION DESIGN' },
        { id: '3', key: 'video', label: '03. VIDEO DESIGN' },
      ];

  const filterTabs = [
    { key: 'all', label: '전체 (ALL)' },
    ...categoriesList.map((c) => ({ key: c.key, label: categoryWithKo(c.label) })),
  ];

  /*
   * 정렬 순서 (2026-12-22)
   *  · ALL: 표지가 움직이는 목업(GIF · 애니메이션) 카드를 맨 위에 고정 + 그 아래로 나머지 작업물을 최신 날짜순
   *    (연도 → 등록 시각 / `proj-<ms>` 아이디)
   *  · 카테고리 필터: 해당 카테고리 안에서도 움직이는 목업 카드가 먼저 + 그 아래 최신 날짜순
   *  · 검색어가 있으면 정렬된 목록에서 걸러 보여 줍니다.
   */
  const filteredProjects = useMemo(() => {
    const sorted = sortProjectsForDisplay(projects, activeFilter);
    const query = searchQuery.trim().toLowerCase();
    if (!query) return sorted;
    return sorted.filter((p) => {
      return (
        p.title.toLowerCase().includes(query) ||
        (p.subtitle || '').toLowerCase().includes(query) ||
        p.client.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [projects, activeFilter, searchQuery]);

  return (
    <div className="py-9 md:py-20 animate-in fade-in duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 md:space-y-16">
        {/* Breadcrumb & Page Header */}
        <div className="space-y-4 max-w-4xl">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-zinc-400">
            <button
              onClick={() => navigateTo('home')}
              className="inline-flex items-center min-h-[44px] px-3 -ml-3 rounded-full border border-zinc-800 bg-zinc-900/70 text-[13px] font-semibold text-zinc-200 hover:text-white hover:border-zinc-600 transition-colors cursor-pointer sm:min-h-0 sm:px-0 sm:-ml-0 sm:rounded-none sm:border-0 sm:bg-transparent"
            >
              HOME (홈)
            </button>
            <span className="text-zinc-600">/</span>
            <span className="text-blue-400">WORKS (작업물)</span>
          </div>

          <h1 className="font-display text-[28px] sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
            PORTFOLIO & <br />
            <span className="bg-gradient-to-r from-blue-500 via-blue-400 to-blue-200 bg-clip-text text-transparent">
              SELECTED WORKS.
            </span>
            <span className="mt-3 block text-[13px] sm:text-[15px] font-semibold tracking-normal text-zinc-400">
              (포트폴리오 &amp; 선별 작업물)
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal pt-2">
            가구 브랜드 (주)더캐슬과 아동복 브랜드 MOAMO에서 직접 만든 상세페이지, 이벤트 배너·팝업,
            시즌 프로모션, 숏폼 영상 작업 아카이브입니다.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="p-4 md:p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-950 rounded-xl border border-zinc-850">
              {filterTabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => selectFilter(tab.key)}
                  className={`px-3.5 py-1.5 text-[13px] font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    activeFilter === tab.key
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Keyword Search */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="프로젝트, 태그, 클라이언트 검색..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-[13px] text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Result Count and Active Filter Info */}
          <div className="flex items-center justify-between text-[13px] text-zinc-500 pt-1 border-t border-zinc-850/60">
            <span>
              총 <strong className="text-zinc-200">{filteredProjects.length}개</strong>의 프로젝트가 표시됩니다.
            </span>
            <span className="hidden sm:inline font-mono text-[12px]">SORT BY (정렬): GIF FIXED (움직이는 목업 우선) / RECENT (최신순)</span>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="p-16 text-center rounded-2xl bg-zinc-950 border border-zinc-900 space-y-3">
            <p className="text-zinc-400 text-[15px]">검색 조건에 맞는 프로젝트가 없습니다.</p>
            <button
              onClick={() => {
                setActiveFilter('all');
                setWorksCategoryFilter('all');
                setSearchQuery('');
              }}
              className="text-[13px] text-blue-400 hover:underline"
            >
              전체 필터 초기화
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-6 md:gap-8">
            {filteredProjects.map((project: Project) => (
              <a
                key={project.id}
                href={`#works/${project.id}`}
                onClick={(e) => {
                  // 새 탭으로 열 때(⌘/Ctrl+클릭)는 브라우저 기본 동작에 맡깁니다.
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  setActiveProjectDetail(project);
                }}
                className="group rounded-2xl overflow-hidden bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/50"
              >
                {/* Media Thumbnail Container */}
                <div data-theme="dark" className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Top overlay badges */}
                  <div className="absolute top-2 left-2 right-2 md:top-3.5 md:left-3.5 md:right-3.5 flex items-center justify-between gap-1.5">
                    <span className="min-w-0 truncate text-[10px] md:text-[12px] font-mono font-medium tracking-wide text-zinc-300 bg-black/70 backdrop-blur-md px-1.5 py-0.5 md:px-2.5 md:py-1 rounded-md border border-zinc-800">
                      {categoryWithKo(project.categoryLabel.split('.')[1]?.trim() || project.category.toUpperCase())}
                    </span>

                    <div className="flex items-center gap-1 md:gap-1.5 shrink-0">
                      {project.gallery?.some((m) => m.type === 'video') && (
                        <span className="text-[10px] md:text-[12px] font-mono text-blue-300 bg-black/75 backdrop-blur-md px-1.5 py-0.5 md:px-2 md:py-1 rounded-md border border-blue-800/70 flex items-center gap-1">
                          <Play className="w-2.5 h-2.5 md:w-3 md:h-3 fill-current" />
                          <span>VIDEO (영상)</span>
                        </span>
                      )}
                      {project.gallery && project.gallery.length > 1 && (
                        <span className="text-[10px] md:text-[12px] font-mono text-zinc-300 bg-black/70 backdrop-blur-md px-1.5 py-0.5 md:px-2 md:py-1 rounded-md border border-zinc-800 flex items-center gap-1 whitespace-nowrap">
                          <span>미디어 {project.gallery.length}개</span>
                        </span>
                      )}
                      {project.beforeAfter && (
                        <span className="text-[10px] md:text-[12px] font-medium text-blue-300 bg-blue-950/80 backdrop-blur-md px-1.5 py-0.5 md:px-2.5 md:py-1 rounded-md border border-blue-800/60 flex items-center gap-1 whitespace-nowrap">
                          <Sparkles className="w-2.5 h-2.5 md:w-3 md:h-3 text-blue-400 shrink-0" />
                          <span>Before / After (전·후 비교)</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bottom Impact Metric Tag on Image */}
                  <div className="absolute bottom-2 left-2 right-2 md:bottom-3.5 md:left-3.5 md:right-3.5 flex items-center justify-between gap-1.5 text-[11px] md:text-[13px]">
                    {project.impactMetric ? (
                      <div className="flex items-center gap-1 md:gap-1.5 min-w-0 text-blue-400 bg-black/80 backdrop-blur-md px-1.5 py-0.5 md:px-2.5 md:py-1 rounded-md border border-blue-500/30">
                        <TrendingUp className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" />
                        <span className="font-bold truncate">{project.impactMetric.value}</span>
                        <span className="hidden md:inline text-zinc-400 text-[12px] whitespace-nowrap">({project.impactMetric.label})</span>
                      </div>
                    ) : (
                      <span />
                    )}
                    <span className="text-zinc-400 text-[10px] md:text-[12px] font-mono shrink-0">{project.year}</span>
                  </div>
                </div>

                {/* Card Meta Content */}
                <div className="p-3 md:p-6 flex-1 flex flex-col justify-between space-y-2.5 md:space-y-4">
                  <div className="space-y-1.5 md:space-y-2">
                    <div className="text-[11px] md:text-[13px] text-zinc-500 font-medium truncate md:whitespace-normal md:overflow-visible">{project.client}</div>
                    <h3 className="font-display text-[14px] md:text-xl font-bold leading-[1.35] md:leading-[1.75rem] text-white group-hover:text-blue-400 transition-colors break-words md:break-normal [word-break:keep-all] md:[word-break:normal]">
                      {project.title}
                    </h3>
                    <p className="text-[12px] md:text-[13px] text-zinc-400 line-clamp-2 leading-relaxed [word-break:keep-all] md:[word-break:normal]">
                      {project.summary || project.strategy}
                    </p>
                  </div>

                  {/* Card Footer: Tags & Detail CTA */}
                  <div className="pt-2 md:pt-3 border-t border-zinc-800/60 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 md:gap-2 min-w-0 text-[11px] md:text-[12px] text-zinc-400 overflow-hidden">
                      <span className="truncate">{project.tags[0]}</span>
                      {project.tags[1] && (
                        <>
                          <span className="hidden md:inline text-zinc-700">·</span>
                          <span className="hidden md:block truncate">{project.tags[1]}</span>
                        </>
                      )}
                    </div>

                    <span className="text-[11px] md:text-[13px] font-bold text-blue-400 flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                      <span className="whitespace-nowrap">상세 보기</span>
                      <ArrowUpRight className="w-3 h-3 md:w-3.5 md:h-3.5" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Bottom CTA Strip */}
        <div className="p-6 md:p-12 rounded-3xl bg-zinc-950 border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white"> 작업 방식이나 경력이 궁금하신가요?</h3>
            <p className="text-[13px] sm:text-[15px] text-zinc-400">
              실무 경력과 작업 프로세스는 ABOUT에 정리해 두었습니다. 채용·면접 관련 연락은 CONTACT로 주세요.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigateTo('about')}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white text-[13px] font-bold rounded-xl transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-blue-600/30 whitespace-nowrap"
            >
              <span>경력·소개 보기</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className="px-5 py-3.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[13px] font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>연락처 보기</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
