import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MediaItem, Project } from '../types';
import { useStudio } from '../context/StudioContext';
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  Image as ImageIcon,
  Layers,
  Sparkles,
  TrendingUp,
  User,
  Wrench,
} from 'lucide-react';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { VideoPlayer } from '../components/media/VideoPlayer';
import { MediaLightbox } from '../components/media/MediaLightbox';
import { parseVideoUrl, VIDEO_PROVIDER_LABEL } from '../utils/videoEmbed';
import {
  MEDIA_STAGE_MAX_WIDTH,
  ORIENTATION_LABEL,
  THUMB_SIZE_CLASS,
  VIDEO_ASPECT_CLASS,
  resolveMediaOrientation,
} from '../utils/mediaLayout';

/**
 * 작업물 상세 페이지 (전용 화면).
 *
 * 예전에는 목록 위에 팝업(모달)으로 떴지만, 이제 화면 전체가 상세 페이지로 바뀝니다.
 *  · 주소는 `#works/<프로젝트 id>` — 새로고침·링크 공유·뒤로가기가 그대로 동작합니다.
 *  · 영상은 방향에 따라 다르게 보입니다. (쇼츠는 세로 9:16, 일반 영상은 가로 16:9)
 *  · 이미지는 높이를 잘라 넣지 않고 원본 비율 그대로 맨 위부터 보여 주어,
 *    세로로 긴 상세페이지도 스크롤하며 읽을 수 있습니다.
 */

interface ProjectDetailPageProps {
  project: Project;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ project }) => {
  const { closeProjectDetail, navigateTo, setActiveProjectDetail, setSelectedInquiryCategory, projects } =
    useStudio();

  /* ── 보여 줄 미디어 목록 ───────────────────────────────────────────────
     갤러리가 있으면 그것을, 없으면 대표 이미지(+영상 미리보기)로 채웁니다. */
  const mediaList: MediaItem[] = useMemo(() => {
    if (project.gallery && project.gallery.length > 0) return project.gallery;

    const list: MediaItem[] = [
      {
        id: 'main-img',
        type: 'image',
        url: project.image,
        name: project.title,
        isCover: true,
      },
    ];
    if (project.videoPreviewUrl) {
      list.push({
        id: 'main-vid',
        type: 'video',
        url: project.videoPreviewUrl,
        name: `${project.title} 영상`,
      });
    }
    if (project.secondaryImages && project.secondaryImages.length > 0) {
      project.secondaryImages.forEach((img, idx) => {
        list.push({
          id: `sec-img-${idx}`,
          type: 'image',
          url: img,
          name: `${project.title} 스틸컷 ${idx + 1}`,
        });
      });
    }
    return list;
  }, [project]);

  /*
   * 이미지만 여러 장인 작업물(상세페이지·프로모션 배너)은 1·2·3페이지로 끊지 않고
   * 위에서 아래로 한 줄로 끝까지 이어 붙입니다.
   *  · 페이지 넘김·썸네일 스트립 없이 스크롤만 내리면 처음부터 끝까지 한 번에 보입니다.
   *  · 이미지를 누르면 라이트박스로 크게 보는 동작은 그대로입니다.
   *  · 영상이 섞인 작업물은 기존처럼 방향별 플레이어와 썸네일 스트립을 씁니다.
   */
  const isContinuousGallery = mediaList.length > 1 && mediaList.every((m) => m.type === 'image');

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  /** 미디어를 바꿀 때 쇼케이스 위치를 다시 보여 주기 위한 참조 */
  const stageRef = useRef<HTMLDivElement | null>(null);
  const stageReadyRef = useRef(false);

  const safeIndex = Math.min(activeIndex, Math.max(mediaList.length - 1, 0));
  const activeMedia: MediaItem | undefined = mediaList[safeIndex];
  const orientation = activeMedia ? resolveMediaOrientation(activeMedia) : 'landscape';

  /* 프로젝트가 바뀌면 첫 미디어부터, 화면은 맨 위부터 */
  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
    stageReadyRef.current = false;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.id]);

  /* 브라우저 탭 제목 — 공유했을 때 프로젝트 이름이 보이도록 */
  useEffect(() => {
    const prev = document.title;
    document.title = `${project.title} | PORTFOLIO_SO.A`;
    return () => {
      document.title = prev;
    };
  }, [project.title]);

  /*
   * 썸네일로 다른 미디어를 고르면, 영상·이미지의 높이가 크게 달라집니다.
   * (세로 쇼츠 ↔ 가로 영상, 긴 상세페이지 이미지 ↔ 배너)
   * 그래서 바뀐 미디어가 상단 고정 바에 가리지 않도록 쇼케이스 위치로 되돌립니다.
   */
  useEffect(() => {
    if (!stageReadyRef.current) {
      stageReadyRef.current = true;
      return;
    }
    const el = stageRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 128;
    window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
  }, [safeIndex]);

  const goPrev = useCallback(
    () => setActiveIndex((prev) => (prev > 0 ? prev - 1 : mediaList.length - 1)),
    [mediaList.length]
  );
  const goNext = useCallback(
    () => setActiveIndex((prev) => (prev < mediaList.length - 1 ? prev + 1 : 0)),
    [mediaList.length]
  );

  /* 라이트박스가 닫혀 있을 때만 방향키로 미디어를 넘깁니다.
     (한 줄로 이어 보는 작업물에는 넘길 페이지가 없으므로 제외) */
  useEffect(() => {
    if (lightboxOpen || isContinuousGallery || mediaList.length < 2) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, isContinuousGallery, mediaList.length, goPrev, goNext]);

  /** 영상 재생 전에 보여 줄 썸네일 주소 */
  const thumbOf = (m: MediaItem): string | null => {
    if (m.type !== 'video') return m.url;
    if (m.thumbnail) return m.thumbnail;
    return parseVideoUrl(m.url)?.thumbnail ?? null;
  };

  /** 이 스타일로 문의 — 카테고리에 맞는 견적 항목을 골라 문의 페이지로 */
  const handleInquireThisStyle = () => {
    let cat = '상세페이지';
    if (project.category === 'promotion') cat = '프로모션 배너';
    if (project.category === 'video') cat = '숏폼 영상';
    setSelectedInquiryCategory(cat);
    navigateTo('contact');
  };

  /* 하단에 보여 줄 다른 작업물 — 같은 카테고리를 먼저 */
  const relatedProjects = useMemo(() => {
    const others = projects.filter((p) => p.id !== project.id);
    const same = others.filter((p) => p.category === project.category);
    const rest = others.filter((p) => p.category !== project.category);
    return [...same, ...rest].slice(0, 3);
  }, [projects, project.id, project.category]);

  const videoInfo = activeMedia?.type === 'video' ? parseVideoUrl(activeMedia.url) : null;

  return (
    <div className="animate-in fade-in duration-200 pb-20">
      {/* ── 상단 고정 바: 목록으로 / 현재 작업물 / 문의 ───────────────────── */}
      <div className="sticky top-16 md:top-20 z-30 w-full border-b border-zinc-800 bg-[var(--app-surface-glass)] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={closeProjectDetail}
            className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>작업물 목록</span>
          </button>

          <div className="flex items-center gap-3 min-w-0">
            <span className="hidden md:block text-xs text-zinc-400 truncate max-w-[280px]">
              {project.title}
            </span>
            <button
              type="button"
              onClick={handleInquireThisStyle}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>이 스타일로 문의</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ── 제목 · 요약 · 기본 정보 ──────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12">
        <nav aria-label="현재 위치" className="flex items-center flex-wrap gap-2 text-xs font-semibold text-zinc-500">
          <button onClick={() => navigateTo('home')} className="hover:text-white transition-colors cursor-pointer">
            HOME
          </button>
          <span className="text-zinc-600">/</span>
          <button onClick={() => navigateTo('works')} className="hover:text-white transition-colors cursor-pointer">
            WORKS
          </button>
          <span className="text-zinc-600">/</span>
          <span className="text-blue-400 truncate max-w-[240px] sm:max-w-none">{project.title}</span>
        </nav>

        <header className="mt-5 space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-blue-400 tracking-wider">
              {project.categoryLabel}
            </span>
            <span className="text-zinc-600">/</span>
            <span className="text-[11px] text-zinc-400 font-mono">{project.year}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            {project.title}
          </h1>

          {project.subtitle && <p className="text-base text-zinc-300 font-medium">{project.subtitle}</p>}

          {project.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {project.tags.slice(0, 4).map((tag, i) => (
                <span
                  key={`${tag}-${i}`}
                  className="text-[11px] font-medium text-zinc-300 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* 기본 정보 — 상자 없이 구분선과 간격으로만 정리 */}
          <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400 pt-3 border-t border-zinc-850">
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-zinc-500" />
              <dt className="text-zinc-500">클라이언트</dt>
              <dd className="font-semibold text-zinc-200">{project.client}</dd>
            </div>
            <span className="text-zinc-700 hidden sm:inline">·</span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-zinc-500" />
              <dt className="text-zinc-500">제작 연도</dt>
              <dd className="font-semibold text-zinc-200">{project.year}</dd>
            </div>
            {project.impactMetric && (
              <>
                <span className="text-zinc-700 hidden sm:inline">·</span>
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                  <dt className="text-zinc-500">성과 지표</dt>
                  <dd className="font-semibold text-blue-400">
                    {project.impactMetric.value} ({project.impactMetric.label})
                  </dd>
                </div>
              </>
            )}
          </dl>
        </header>
      </div>

      {/* ── 미디어 쇼케이스 ──────────────────────────────────────────────
          영상은 방향별로, 이미지는 원본 비율 그대로 보여 줍니다. */}
      {!isContinuousGallery && activeMedia && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 md:mt-10">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 text-[11px] text-zinc-400">
              {activeMedia.type === 'video' ? (
                <Film className="w-3.5 h-3.5 text-blue-400" />
              ) : (
                <ImageIcon className="w-3.5 h-3.5 text-zinc-400" />
              )}
              <span className="font-mono">
                {activeMedia.type === 'video' ? '동영상' : '이미지'} {safeIndex + 1}/{mediaList.length}
              </span>
              <span className="text-zinc-600">·</span>
              <span>
                {activeMedia.type === 'video'
                  ? `${videoInfo ? VIDEO_PROVIDER_LABEL[videoInfo.provider] : '영상'} · ${ORIENTATION_LABEL[orientation]}`
                  : '원본 비율 그대로'}
              </span>
            </div>

            {mediaList.length > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-zinc-700 text-[11px] font-semibold text-zinc-300 transition-colors cursor-pointer"
                  aria-label="이전 미디어"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">이전</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-zinc-700 text-[11px] font-semibold text-zinc-300 transition-colors cursor-pointer"
                  aria-label="다음 미디어"
                >
                  <span className="hidden sm:inline">다음</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div ref={stageRef} className="relative flex justify-center scroll-mt-32">
            {/* 세로 영상은 좁고 길게, 가로 영상은 넓게. 이미지는 원본 비율 그대로 읽기 좋은 폭으로 */}
            <div
              className={`relative ${
                activeMedia.type === 'video'
                  ? MEDIA_STAGE_MAX_WIDTH[orientation]
                  : 'w-full max-w-4xl mx-auto'
              }`}
              style={
                activeMedia.type === 'video' && orientation === 'portrait'
                  ? { maxWidth: 'min(420px, calc(72dvh * 9 / 16))' }
                  : undefined
              }
            >
              {/* 이전 / 다음 — 미디어 틀 바로 옆에 붙입니다.
                  (화면 끝에 두면 좁은 화면에서 손이 멀어집니다) */}
              {mediaList.length > 1 && activeMedia.type === 'video' && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="이전 미디어"
                    className="absolute left-1 sm:-left-14 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center backdrop-blur-md border border-zinc-700 transition-all cursor-pointer shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="다음 미디어"
                    className="absolute right-1 sm:-right-14 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center backdrop-blur-md border border-zinc-700 transition-all cursor-pointer shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {activeMedia.type === 'video' ? (
                <VideoPlayer
                  key={activeMedia.id}
                  url={activeMedia.url}
                  thumbnail={activeMedia.thumbnail}
                  title={activeMedia.name || `${project.title} 영상`}
                  aspectClassName={VIDEO_ASPECT_CLASS[orientation]}
                  /* 썸네일 덮개 없이 플레이어를 바로 띄웁니다.
                     모바일에서 재생 버튼을 두 번 누르던 문제를 없앱니다. */
                  immediate
                />
              ) : (
                <figure className="relative">
                  <button
                    type="button"
                    data-theme="dark"
                    onClick={() => setLightboxOpen(true)}
                    className="group relative block w-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 cursor-zoom-in"
                    aria-label={`${activeMedia.name || project.title} 크게 보기`}
                  >
                    {/* 높이를 자르지 않고 원본 비율 그대로 — 세로로 긴 상세페이지는 스크롤해서 봅니다 */}
                    <img
                      src={activeMedia.url}
                      alt={activeMedia.name || project.title}
                      className="block w-full h-auto"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/75 backdrop-blur-md text-zinc-200 text-[11px] font-medium px-2.5 py-1.5 rounded-lg border border-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3.5 h-3.5" />
                      크게 보기
                    </span>
                  </button>
                  {activeMedia.name && (
                    <figcaption className="mt-2 text-[11px] text-zinc-500 text-center">
                      {activeMedia.name}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>
          </div>

          {/* 썸네일 스트립 — 영상은 비율에 맞는 모양으로 */}
          {mediaList.length > 1 && (
            <div className="mt-5 flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-1">
              {mediaList.map((media, idx) => {
                const thumb = thumbOf(media);
                const itemOrientation = resolveMediaOrientation(media);
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={media.id || idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`${media.name || `${idx + 1}번째 미디어`} 보기`}
                    aria-current={isActive}
                    className={`relative shrink-0 rounded-lg overflow-hidden border transition-all cursor-pointer ${THUMB_SIZE_CLASS[itemOrientation]} ${
                      isActive
                        ? 'border-blue-500 ring-2 ring-blue-500/40'
                        : 'border-zinc-800 hover:border-zinc-700 opacity-70 hover:opacity-100'
                    }`}
                  >
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={media.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                        <Film className="w-5 h-5 text-zinc-600" />
                      </div>
                    )}

                    {media.type === 'video' && (
                      <>
                        <span className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <span className="w-5 h-5 rounded-full bg-white/90 flex items-center justify-center">
                            <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-zinc-900 ml-0.5">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </span>
                        </span>
                        <span className="absolute bottom-1 right-1 bg-black/80 text-[9px] text-blue-300 font-mono px-1 rounded">
                          {itemOrientation === 'portrait' ? '9:16' : '16:9'}
                        </span>
                      </>
                    )}

                    {media.type === 'image' && (
                      <span className="absolute bottom-1 right-1 bg-black/80 text-[9px] text-zinc-300 font-mono px-1 rounded">
                        IMG
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* ── 이미지 전용 작업물: 세로 한 줄 통스크롤 ─────────────────────
          상세페이지·프로모션처럼 이어지는 이미지 컷을 끊지 않고, 위에서부터
          끝까지 한 줄로 붙여 놓아 스크롤만 내리면 전체를 한 번에 볼 수 있습니다. */}
      {isContinuousGallery && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 md:mt-10">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 text-[11px] text-zinc-400">
              <ImageIcon className="w-3.5 h-3.5 text-zinc-400" />
              <span className="font-mono">이미지 {mediaList.length}장</span>
              <span className="text-zinc-600">·</span>
              <span>끊지 않고 세로로 이어 보기</span>
            </div>
            <span className="hidden sm:flex items-center gap-1.5 text-[11px] text-zinc-500">
              <Expand className="w-3.5 h-3.5" />
              <span>이미지를 누르면 크게 볼 수 있습니다</span>
            </span>
          </div>

          <div
            data-theme="dark"
            className="w-full max-w-4xl mx-auto flex flex-col rounded-2xl overflow-hidden border border-zinc-800/70 bg-zinc-950"
          >
            {mediaList.map((media, idx) => (
              <button
                key={media.id || idx}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setLightboxOpen(true);
                }}
                className="group relative block w-full min-h-[160px] bg-zinc-900/70 cursor-zoom-in"
                aria-label={`${media.name || `${idx + 1}번째 이미지`} 크게 보기`}
              >
                {/* 높이를 자르지 않고 원본 비율 그대로 — 컷 사이 여백 없이 이어집니다 */}
                <img
                  src={media.url}
                  alt={media.name || `${project.title} 이미지 ${idx + 1}`}
                  className="block w-full h-auto"
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/70 backdrop-blur-md text-zinc-200 text-[11px] font-mono px-2 py-1 rounded-md border border-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity">
                  {idx + 1} / {mediaList.length}
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── 본문: 개요 · 기획 · 성과 ────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 md:mt-20 space-y-12">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="p-6 md:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
            <div className="text-[11px] font-mono font-semibold text-blue-400">01. OVERVIEW</div>
            <h2 className="text-base font-bold text-white">프로젝트 개요 및 목적</h2>
            <p className="text-sm text-zinc-400 leading-relaxed">{project.overview}</p>
          </article>

          <article className="p-6 md:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
            <div className="text-[11px] font-mono font-semibold text-blue-400">02. STRATEGY</div>
            <h2 className="text-base font-bold text-white">디자인 기획 & 접근 방식</h2>
            <p className="text-sm text-zinc-400 leading-relaxed">{project.strategy}</p>
          </article>

          {project.impactMetric && (
            <article className="p-6 md:p-8 rounded-2xl bg-blue-950/20 border border-blue-900/40 space-y-3 md:col-span-2">
              <div className="text-[11px] font-mono font-semibold text-blue-400">03. RESULTS & IMPACT</div>
              <h2 className="text-base font-bold text-white">입증된 성과 및 데이터</h2>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                <div className="text-3xl font-extrabold text-blue-400 font-display tabular-nums">
                  {project.impactMetric.value}
                </div>
                <div className="text-sm font-semibold text-zinc-200">{project.impactMetric.label}</div>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">{project.impactMetric.detail}</p>
            </article>
          )}
        </section>

        {/* 전후 비교가 있는 프로젝트만 */}
        {project.beforeAfter && (
          <section className="p-6 md:p-8 rounded-2xl bg-zinc-950 border border-zinc-800/80 space-y-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold text-blue-400">
                <Sparkles className="w-4 h-4" />
                <span>BEFORE & AFTER</span>
              </div>
              <h2 className="text-lg font-bold text-white">개선 전 / 후 비교</h2>
            </div>
            <BeforeAfterSlider data={project.beforeAfter} />
          </section>
        )}

        {/* 작업 범위 · 사용 툴 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-zinc-850">
          {project.deliverables && project.deliverables.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-400" />
                <span>제공 작업 범위 & 최종 산출물</span>
              </h2>
              <ul className="space-y-2">
                {project.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 mt-0.5 shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-4">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Wrench className="w-4 h-4 text-blue-400" />
              <span>사용 소프트웨어 및 기술</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool, i) => (
                <span
                  key={`${tool}-${i}`}
                  className="text-xs font-medium text-zinc-300 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 문의 전환 */}
        <section className="p-6 md:p-8 rounded-2xl bg-gradient-to-r from-blue-950/60 to-zinc-900 border border-blue-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-lg font-bold text-white">이 프로젝트와 비슷한 작업이 필요하신가요?</h2>
            <p className="text-sm text-zinc-400 mt-1">
              상세페이지, 배너, 숏폼 영상까지 브랜드 목표에 맞춰 맞춤 제안을 드립니다.
            </p>
          </div>
          <button
            type="button"
            onClick={handleInquireThisStyle}
            className="px-6 py-3.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-lg shadow-blue-600/30"
          >
            <span>이 스타일로 견적 문의</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </section>
      </div>

      {/* ── 다른 작업물 ─────────────────────────────────────────────────── */}
      {relatedProjects.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-24">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-[11px] font-semibold text-blue-400 tracking-wider">NEXT WORKS</div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white mt-1">다른 작업물</h2>
            </div>
            <button
              type="button"
              onClick={closeProjectDetail}
              className="flex items-center gap-1 text-xs font-bold text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <span>전체 보기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProjects.map((item) => (
              <article
                key={item.id}
                onClick={() => setActiveProjectDetail(item)}
                className="group rounded-2xl overflow-hidden bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40"
              >
                <div data-theme="dark" className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <span className="absolute top-3 left-3 text-[10px] font-mono text-zinc-200 bg-black/70 backdrop-blur-md px-2 py-1 rounded border border-zinc-800">
                    {item.categoryLabel.split('.')[1]?.trim() || item.category.toUpperCase()}
                  </span>
                </div>
                <div className="p-5 space-y-1.5">
                  <div className="text-[11px] text-zinc-500">{item.client}</div>
                  <h3 className="font-display text-base font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 전체 화면 라이트박스 (이미지 크게 보기) */}
      {lightboxOpen && (
        <MediaLightbox items={mediaList} initialIndex={safeIndex} onClose={() => setLightboxOpen(false)} />
      )}
    </div>
  );
};
