import React, { useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { Project } from '../types';
import { ArrowUpRight, TrendingUp, Sparkles, Play } from 'lucide-react';
import { EditableText } from './editable/EditableText';
import { SiteText } from './editable/SiteText';

/**
 * 홈 'SELECTED PORTFOLIO' 에 보여 줄 대표 프로젝트를 고릅니다.
 *  · featured === true 인 프로젝트를 먼저 담고,
 *  · limit 개에 모자라면 목록 순서(상위 프로젝트)대로 채워 최대 limit 개까지만 돌려줍니다.
 */
export const pickRepresentativeProjects = (projects: Project[], limit: number): Project[] => {
  if (!limit || limit <= 0) return [];
  const featured = projects.filter((p) => p.featured === true);
  if (featured.length >= limit) return featured.slice(0, limit);
  const rest = projects.filter((p) => p.featured !== true);
  return [...featured, ...rest].slice(0, limit);
};

interface WorksProps {
  /**
   * 홈 화면에서는 대표 프로젝트만 최대 이 개수만큼 보여 줍니다.
   * (지정하지 않으면 기존처럼 전체 프로젝트를 모두 표시 — #works 전체 페이지)
   */
  representativeLimit?: number;
}

export const Works: React.FC<WorksProps> = ({ representativeLimit }) => {
  const { projects, setActiveProjectDetail, menuContent, updateHomeContent } = useStudio();
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const categoriesList = menuContent.worksCategories && menuContent.worksCategories.length > 0
    ? menuContent.worksCategories
    : [
        { id: '1', key: 'web', label: '01. WEB DESIGN' },
        { id: '2', key: 'promotion', label: '02. PROMOTION DESIGN' },
        { id: '3', key: 'video', label: '03. VIDEO DESIGN' },
      ];

  const filterTabs = [
    { key: 'all', label: '전체 (ALL)' },
    ...categoriesList.map((c) => ({ key: c.key, label: c.label })),
  ];

  // 홈에서는 대표 프로젝트 목록 안에서만 카테고리를 좁혀 봅니다. (최대 representativeLimit 개)
  const representativeProjects = representativeLimit
    ? pickRepresentativeProjects(projects, representativeLimit)
    : projects;

  const filteredProjects = activeFilter === 'all'
    ? representativeProjects
    : representativeProjects.filter((p) => p.category === activeFilter);

  return (
    <section id="works" className="py-20 md:py-28 border-t border-zinc-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <SiteText tkey="works.kicker" fallback="03. SELECTED PORTFOLIO" label="WORKS 상단 라벨" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              <EditableText
                value={menuContent.home.worksTitle || '선별한 작업물'}
                onSave={(v) => updateHomeContent({ worksTitle: v })}
                label="WORKS 제목"
                multiline
              />
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl">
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

          {/* Interactive Filter Tabs - Functional segmented buttons */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-zinc-900/80 border border-zinc-800 rounded-xl">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  activeFilter === tab.key
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                <SiteText
                  tkey={`works.filter.${tab.key}`}
                  fallback={tab.label}
                  label={`${tab.label} 탭`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 && (
          <div className="p-12 text-center rounded-2xl bg-zinc-950 border border-zinc-900">
            <p className="text-zinc-400 text-sm">
              <SiteText
                tkey="works.homeEmpty"
                fallback="이 카테고리의 대표 프로젝트를 준비 중입니다. 전체 작업물에서 더 많은 프로젝트를 볼 수 있습니다."
                label="홈 카테고리 빈 상태 문구"
              />
            </p>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project: Project) => (
            <a
              key={project.id}
              href={`#works/${project.id}`}
              onClick={(e) => {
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
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="text-[11px] font-mono font-medium tracking-wide text-zinc-300 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-md border border-zinc-800">
                    {project.categoryLabel.split('.')[1]?.trim() || project.category.toUpperCase()}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {project.gallery?.some((m) => m.type === 'video') && (
                      <span className="text-[10px] font-mono text-blue-300 bg-black/75 backdrop-blur-md px-2 py-1 rounded-md border border-blue-800/70 flex items-center gap-1">
                        <Play className="w-3 h-3 fill-current" />
                        <span>VIDEO</span>
                      </span>
                    )}
                    {project.gallery && project.gallery.length > 1 && (
                      <span className="text-[10px] font-mono text-zinc-300 bg-black/70 backdrop-blur-md px-2 py-1 rounded-md border border-zinc-800 flex items-center gap-1">
                        <SiteText
                          tkey={`works.mediaCount.${project.id}`}
                          fallback={`미디어 ${project.gallery.length}개`}
                          label="미디어 개수 라벨"
                        />
                      </span>
                    )}
                    {project.beforeAfter && (
                      <span className="text-[11px] font-medium text-blue-300 bg-blue-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-blue-800/60 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-blue-400" />
                        <SiteText tkey="works.beforeAfter" fallback="Before / After" label="비포애프터 라벨" />
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Impact Metric Tag on Image */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs">
                  {project.impactMetric ? (
                    <div className="flex items-center gap-1.5 text-blue-400 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-blue-500/30">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span className="font-bold">{project.impactMetric.value}</span>
                      <span className="text-zinc-400 text-[11px]">({project.impactMetric.label})</span>
                    </div>
                  ) : (
                    <span />
                  )}
                  <span className="text-zinc-400 text-[11px] font-mono">{project.year}</span>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="text-xs text-zinc-500 font-medium">{project.client}</div>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {project.summary || project.strategy}
                  </p>
                </div>

                {/* Card Footer: Tags & Detail CTA */}
                <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between">
                  {/* Clean unboxed tags with typographic separator */}
                  <div className="flex items-center gap-2 text-[11px] text-zinc-400 overflow-hidden">
                    <span>{project.tags[0]}</span>
                    {project.tags[1] && (
                      <>
                        <span className="text-zinc-700">·</span>
                        <span className="truncate">{project.tags[1]}</span>
                      </>
                    )}
                  </div>

                  <span className="text-xs font-bold text-blue-400 flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                    <SiteText tkey="works.detailCta" fallback="상세 보기" label="상세보기 버튼" />
                    <ArrowUpRight className="w-3.5 h-3.5" />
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
