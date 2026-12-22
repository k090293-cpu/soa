import React, { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { Project } from '../types';

/**
 * 홈 `SELECTED PORTFOLIO` 바로 아래 — 대표 작업물 목업 갤러리.
 *
 * 소아 님이 보낸 실제 사진 목업 템플릿 4장(듀얼 틸트 스마트폰 · 3대 스마트폰 ·
 * 핸드헬드 스마트폰 · 스탠딩 빌보드)에 작업물을 OpenCV 원근 변환으로 합성한
 * 이미지를 `public/mockups/` 에서 그대로 보여 줍니다.
 *  · 이미지·캡션을 누르면 해당 작업물의 상세 페이지(`#works/<id>`)로 이동합니다.
 *  · 빌보드처럼 작업물이 여러 개인 목업은 보드별 클릭 영역(핫스팟)을 둡니다.
 *  · 목업 이미지는 정적 파일이라 라이브 `/api/content` 데이터는 건드리지 않습니다.
 */

interface FeaturedLink {
  /** 상세 페이지로 이동할 작업물 id (라이브 /api/content 의 project.id) */
  pid: string;
  /** 데이터에 해당 id 가 없을 때 보여 줄 이름 */
  name: string;
  /** 이미지 안 클릭 영역 (퍼센트, 0~100) — 빌보드처럼 여러 작업물일 때만 */
  hot?: { x: number; y: number; w: number; h: number };
}

interface FeaturedShot {
  file: string;
  /** 원본 이미지 크기 — 레이아웃 흔들림(CLS) 방지 */
  w: number;
  h: number;
  no: string;
  tag: string;
  title: string;
  desc: string;
  links: FeaturedLink[];
}

const SHOTS: FeaturedShot[] = [
  {
    file: '/mockups/featured-mockup-dual-tilt.jpg',
    w: 2048,
    h: 1463,
    no: '01',
    tag: 'DUAL TILT · SMARTPHONE',
    title: '듀얼 틸트 스마트폰',
    desc: '하늘 그라데이션 위로 기울어진 두 대의 스마트폰에 제주 유기농 노지 감귤 상세페이지를 담았습니다.',
    links: [{ pid: 'proj-1797582257622', name: '제주 유기농 노지 감귤 상세페이지' }],
  },
  {
    file: '/mockups/featured-mockup-three-phones.jpg',
    w: 2048,
    h: 1463,
    no: '02',
    tag: 'THREE PHONES · WINDOW SHADOW',
    title: '3대 스마트폰',
    desc: '창문 그림자가 드리운 그레이 톤 위 세 대의 스마트폰에 다이아브 리더 가죽소파 상세페이지 3컷을 배치했습니다.',
    links: [{ pid: 'cl-detail-01', name: '다이아브 리더 가죽소파 상세페이지' }],
  },
  {
    file: '/mockups/featured-mockup-handheld.jpg',
    w: 2048,
    h: 1463,
    no: '03',
    tag: 'HAND-HELD · SMARTPHONE',
    title: '핸드헬드 스마트폰',
    desc: '손에 든 스마트폰 화면에 식기건조대 판매 이미지 세트를 실제 촬영한 듯이 담았습니다.',
    links: [{ pid: 'cl-event-03', name: '식기건조대 판매 이미지 세트' }],
  },
  {
    file: '/mockups/featured-mockup-billboards.jpg',
    w: 2048,
    h: 1274,
    no: '04',
    tag: 'STANDING BILLBOARD · POSTER',
    title: '스탠딩 빌보드 3면',
    desc: '콘크리트 계단 옆 스탠딩 빌보드 세 면에 대표 포스터와 프로모션 작업을 실었습니다.',
    links: [
      {
        pid: 'proj-1797561398373',
        name: '마스타하이볼 - 토마토해물파스탕 포스터',
        hot: { x: 0, y: 19, w: 9, h: 53 },
      },
      {
        pid: 'cl-detail-01',
        name: '다이아브 리더 가죽소파 상세페이지',
        hot: { x: 12.4, y: 15.5, w: 20.6, h: 52 },
      },
      {
        pid: 'cl-event-03',
        name: '식기건조대 판매 이미지 세트',
        hot: { x: 37.8, y: 12.5, w: 16.6, h: 48.5 },
      },
    ],
  },
];

/** 프로젝트 상세(`#works/<id>`)로 이동 — Works 카드와 같은 방식(수정키 클릭은 새 탭). */
function openProjectLink(
  setActiveProjectDetail: (p: Project) => void,
  project: Project | undefined
) {
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!project) return;
    e.preventDefault();
    setActiveProjectDetail(project);
  };
}

export const FeaturedMockupSection: React.FC = () => {
  const { projects, setActiveProjectDetail } = useStudio();

  const byId = useMemo(() => {
    const map = new Map<string, Project>();
    for (const p of projects) map.set(p.id, p);
    return map;
  }, [projects]);

  const resolved = useMemo(
    () =>
      SHOTS.map((shot) => ({
        ...shot,
        links: shot.links.map((l) => ({
          ...l,
          project: byId.get(l.pid),
          label: byId.get(l.pid)?.title || l.name,
        })),
      })),
    [byId]
  );

  return (
    <section id="featured-mockup" className="border-t border-[var(--ed-hair)] py-9 md:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section header — Works 섹션과 같은 에디토리얼 톤 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-8 mb-6 md:mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="ed-mono text-[12px] tracking-[0.18em] text-[var(--ed-accent)]">03′</span>
              <span className="ed-eyebrow">FEATURED MOCKUP</span>
            </div>

            <h2
              className="mt-3 font-display text-[22px] sm:text-4xl md:text-[2.8rem] font-bold leading-[1.2] tracking-[-0.035em] text-[var(--ed-ink)]"
              style={{ wordBreak: 'keep-all' }}
            >
              대표 작업물, 기기 목업으로 미리보기
            </h2>

            <p
              className="mt-3 text-[14px] leading-[1.85] text-[var(--ed-muted)] max-w-xl"
              style={{ wordBreak: 'keep-all' }}
            >
              선별한 대표 작업물을 실제 스마트폰과 빌보드 목업에 담았습니다. 이미지나 작업물 이름을 누르면 해당 작업물의 상세
              페이지로 이동합니다.
            </p>
          </div>
        </div>

        {/* 목업 갤러리 — 2열(모바일 1열), 이미지 원본 비율 그대로(잘림 없음) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 items-start">
          {resolved.map((shot) => {
            const single = shot.links.length === 1 && !shot.links[0].hot;
            const primary = shot.links[0];

            return (
              <article
                key={shot.file}
                className="group relative flex flex-col border border-[var(--ed-hair)] bg-[var(--ed-panel)]"
              >
                {/* 목업 이미지 */}
                <div className="relative overflow-hidden border-b border-[var(--ed-hair)] bg-[var(--ed-paper-2)]">
                  <img
                    src={shot.file}
                    alt={`${shot.title} — ${shot.links.map((l) => l.label).join(', ')}`}
                    width={shot.w}
                    height={shot.h}
                    className="block w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    loading="lazy"
                    decoding="async"
                  />

                  {/* 클릭 영역 — 한 작업물이면 이미지 전체, 여러 작업물이면 보드별 핫스팟 */}
                  {single ? (
                    <a
                      href={`#works/${primary.pid}`}
                      onClick={openProjectLink(setActiveProjectDetail, primary.project)}
                      aria-label={`${primary.label} 상세 페이지 보기`}
                      className="absolute inset-0 z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ed-accent)]"
                    />
                  ) : (
                    shot.links.map((l) =>
                      l.hot ? (
                        <a
                          key={`${shot.file}-${l.pid}`}
                          href={`#works/${l.pid}`}
                          onClick={openProjectLink(setActiveProjectDetail, l.project)}
                          aria-label={`${l.label} 상세 페이지 보기`}
                          title={l.label}
                          className="absolute z-10 rounded-[2px] cursor-pointer transition-shadow hover:ring-2 hover:ring-[var(--ed-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ed-accent)]"
                          style={{
                            left: `${l.hot.x}%`,
                            top: `${l.hot.y}%`,
                            width: `${l.hot.w}%`,
                            height: `${l.hot.h}%`,
                          }}
                        />
                      ) : null
                    )
                  )}
                </div>

                {/* 캡션 */}
                <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="ed-mono text-[12px] tracking-[0.16em] text-[var(--ed-accent)]">{shot.no}</span>
                    <span className="ed-mono text-[12px] tracking-[0.12em] text-[var(--ed-muted)] text-right">
                      {shot.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-[17px] sm:text-[1.3rem] font-bold tracking-[-0.02em] text-[var(--ed-ink)]">
                    {shot.title}
                  </h3>

                  <p className="text-[13px] leading-relaxed text-[var(--ed-muted)]" style={{ wordBreak: 'keep-all' }}>
                    {shot.desc}
                  </p>

                  <div className="mt-auto pt-3 border-t border-[var(--ed-hair)] flex flex-wrap items-center gap-x-4 gap-y-2">
                    {shot.links.map((l) => (
                      <a
                        key={`cap-${shot.file}-${l.pid}`}
                        href={`#works/${l.pid}`}
                        onClick={openProjectLink(setActiveProjectDetail, l.project)}
                        className="inline-flex items-center gap-1 ed-mono text-[12px] tracking-[0.08em] text-[var(--ed-ink)] border-b border-transparent hover:text-[var(--ed-accent)] hover:border-[var(--ed-accent)] transition-colors cursor-pointer"
                      >
                        <span className="break-words">{l.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
