import React, { useCallback } from 'react';
import { useStudio } from '../context/StudioContext';
import { ArrowDown, ArrowUpRight, ArrowRight } from 'lucide-react';
import { HERO } from '../data/interviewContent';
import { HERO_FACTS } from '../data/profileFacts';
import { EditableText } from './editable/EditableText';
import { SiteText } from './editable/SiteText';
import { SiteImage } from './editable/SiteImage';
import { HomeBlockShell } from './editable/HomeBlockShell';
import { useBlockDrag } from '../hooks/useBlockDrag';
import { HOME_BLOCK_LABELS } from '../utils/homeBlocks';
import { HERO_IMAGE_KEY, HERO_IMAGE_FALLBACK } from '../utils/heroImage';
import { withKorean } from '../utils/bilingual';

/**
 * 메인(히어로) 화면 — 스위스/에디토리얼 그리드 버전.
 *
 *  · 웜 라이트그레이 종이(#F2F2EF) + 차콜 잉크 + 1px 헤어라인
 *  · 화면 폭을 채우는 초대형 `portfolio` 타이포와 그 위를 가로지르는 레드 이탤릭 악센트
 *  · 하단 4칸 메타 바(이름 · 경력 · 분야 · 거주지) + 포트폴리오/연락 CTA
 *
 * [그대로 유지한 것]
 *  · 관리자 인라인 편집(EditableText/SiteText) · 블록 숨김/순서 변경 · 대표 이미지 위치 전환
 *  · 작업물 개수 KPI 는 렌더하지 않습니다 (면접용 기조).
 */

const COLUMN_KEYS = ['heroHeadline', 'heroSubheadline', 'capabilities'];

/** 역량 칩 영문 라벨에 붙일 한글 병기 (한글이 없는 칩에만 적용됩니다) */
const capabilityKo = (cap: string): string | undefined => {
  const upper = cap.toUpperCase();
  if (upper.includes('AI')) return 'AI 이미지·영상';
  if (upper.includes('DETAIL') || upper.includes('WEB')) return '상세페이지';
  if (upper.includes('BANNER')) return '이벤트 배너';
  if (upper.includes('VIDEO')) return '숏폼 영상';
  return undefined;
};

export const Hero: React.FC = () => {
  const {
    navigateTo,
    setActiveProjectDetail,
    projects,
    menuContent,
    updateHomeContent,
    isHomeInlineEditMode,
    hiddenHomeBlocks,
    homeBlockOrder,
    deleteHomeBlock,
    restoreHomeBlock,
    moveHomeBlock,
    setHomeBlockOrder,
    undoHomeEdit,
    canUndo,
  } = useStudio();

  const featuredProject = projects[0];
  const homeData = menuContent.home;
  const mediaPos: 'right' | 'bottom' = homeData.heroMediaPosition === 'bottom' ? 'bottom' : 'right';

  const isHidden = (key: string) => hiddenHomeBlocks.includes(key);

  // 히어로 블록들만 드래그 순서 변경 대상 (KPI 제외)
  const heroKeys = homeBlockOrder.filter((k) => k !== 'heroMedia' && k !== 'kpis');
  const getHeroIndex = (key: string) => heroKeys.indexOf(key);

  const handleHeroDrop = useCallback(
    (fromKey: string, toKey: string) => {
      const full = [...homeBlockOrder];
      const from = full.indexOf(fromKey);
      const to = full.indexOf(toKey);
      if (from < 0 || to < 0 || from === to) return;
      const next = [...full];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      setHomeBlockOrder(next);
    },
    [homeBlockOrder, setHomeBlockOrder]
  );

  const heroDrag = useBlockDrag(handleHeroDrop);

  // 편집 모드에서는 링크 이동을 막습니다 (문구 수정 클릭이 페이지 이동으로 이어지지 않도록)
  const guardNav = (fn: () => void) => () => {
    if (isHomeInlineEditMode) return;
    fn();
  };

  const shellPropsFor = (key: string) => {
    const idx = getHeroIndex(key);
    return {
      blockKey: key,
      group: 'hero',
      label: HOME_BLOCK_LABELS[key] || key,
      isFirst: idx === 0,
      isLast: idx === heroKeys.length - 1,
      isDragOver: heroDrag.overKey === key,
      isDragging: heroDrag.draggingKey === key,
      onDelete: () => deleteHomeBlock(key),
      onMoveUp: () => moveHomeBlock(key, 'up'),
      onMoveDown: () => moveHomeBlock(key, 'down'),
      onGripPointerDown: (e: React.PointerEvent<HTMLDivElement>) => heroDrag.start(e, key),
      onGripPointerMove: heroDrag.move,
      onGripPointerUp: heroDrag.end,
    };
  };

  // 블록 렌더러 (순서·표시 여부 적용)
  const renderHeroBlock = (key: string): React.ReactNode => {
    if (isHidden(key)) return null;

    switch (key) {
      case 'heroKicker':
        return (
          <HomeBlockShell key={key} {...shellPropsFor(key)}>
            <div className="flex items-center gap-2 ed-eyebrow text-[var(--ed-ink)]" style={{ wordBreak: 'keep-all' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--ed-accent)] shrink-0" />
              <EditableText
                value={
                  homeData.heroKickerCustom
                    ? homeData.heroKicker || HERO.kicker
                    : withKorean(homeData.heroKicker || HERO.kicker, '시각·영상 디자이너')
                }
                onSave={(v) => updateHomeContent({ heroKicker: v, heroKickerCustom: true })}
                label="상단 킥커"
                className="ed-mono"
              />
            </div>
          </HomeBlockShell>
        );

      case 'heroHeadline':
        return (
          <HomeBlockShell key={key} {...shellPropsFor(key)}>
            <h1
              className="font-display text-[1.35rem] sm:text-[2rem] md:text-[2.4rem] leading-[1.38] tracking-[-0.035em] font-bold text-[var(--ed-ink)] whitespace-pre-line"
              style={{ textWrap: 'balance', wordBreak: 'keep-all' }}
            >
              <EditableText
                value={homeData.heroHeadline || HERO.headline}
                onSave={(v) => updateHomeContent({ heroHeadline: v })}
                label="메인 헤드라인"
                multiline
              />
            </h1>
          </HomeBlockShell>
        );

      case 'heroSubheadline':
        return (
          <HomeBlockShell key={key} {...shellPropsFor(key)}>
            <p
              className="text-[13.5px] sm:text-[15px] text-[var(--ed-soft)] font-normal leading-[1.75] sm:leading-[1.85] max-w-xl whitespace-pre-line"
              style={{ wordBreak: 'keep-all' }}
            >
              <EditableText
                value={homeData.heroSubheadline || HERO.subheadline}
                onSave={(v) => updateHomeContent({ heroSubheadline: v })}
                label="서브 카피"
                multiline
              />
            </p>
          </HomeBlockShell>
        );

      case 'capabilities':
        return (
          <HomeBlockShell key={key} {...shellPropsFor(key)}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1">
              {(homeData.capabilities && homeData.capabilities.length > 0
                ? homeData.capabilities
                : HERO.capabilities
              ).map((cap, i, arr) => (
                <React.Fragment key={`cap-${i}`}>
                  <EditableText
                    value={homeData.capabilitiesCustom ? cap : withKorean(cap, capabilityKo(cap))}
                    onSave={(v) => {
                      const next = [...arr];
                      next[i] = v;
                      updateHomeContent({ capabilities: next, capabilitiesCustom: true });
                    }}
                    label={`역량 칩 ${i + 1}`}
                    className="ed-mono text-[12px] tracking-[0.14em] text-[var(--ed-ink)] border-b border-[var(--ed-hair)] pb-0.5"
                  />
                  {i < arr.length - 1 && <span className="text-[var(--ed-hair)] text-[12px]">/</span>}
                </React.Fragment>
              ))}
            </div>
          </HomeBlockShell>
        );

      case 'heroActions':
        return (
          <HomeBlockShell key={key} {...shellPropsFor(key)} compact className="block">
            <div className="flex flex-col items-start gap-2.5">
              <a
                href="#works"
                onClick={(e) => {
                  e.preventDefault();
                  guardNav(() => navigateTo('works'))();
                }}
                className="group inline-flex w-full items-center justify-between gap-3 bg-[var(--ed-ink)] px-4 py-3 text-[var(--ed-paper)] transition-colors hover:bg-[var(--ed-accent)] cursor-pointer"
              >
                <span className="ed-mono text-[12px] tracking-[0.16em] uppercase">
                  <SiteText tkey="hero.cta.primary" fallback={HERO.ctaPrimary} label="주요 CTA 문구" />
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  guardNav(() => navigateTo('contact'))();
                }}
                className="group inline-flex w-full items-center justify-between gap-3 border border-[var(--ed-hair)] px-4 py-3 text-[var(--ed-ink)] transition-colors hover:border-[var(--ed-ink)] cursor-pointer"
              >
                <span className="ed-mono text-[12px] tracking-[0.16em] uppercase">
                  <SiteText tkey="hero.cta.secondary" fallback="연락하기" label="보조 CTA 문구" />
                </span>
                <ArrowDown className="w-3.5 h-3.5 shrink-0 text-[var(--ed-muted)]" />
              </a>
            </div>
          </HomeBlockShell>
        );

      case 'heroTrust':
        return (
          <HomeBlockShell key={key} {...shellPropsFor(key)}>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 ed-mono text-[12px] tracking-[0.08em] text-[var(--ed-muted)]">
              {HERO.trust.map((t, i) => (
                <React.Fragment key={`trust-${i}`}>
                  <SiteText tkey={`hero.trust.${i}`} fallback={t} label={`신뢰 포인트 ${i + 1}`} />
                  {i < HERO.trust.length - 1 && <span className="text-[var(--ed-hair)]">/</span>}
                </React.Fragment>
              ))}
            </div>
          </HomeBlockShell>
        );

      default:
        return null;
    }
  };

  /* 대표 이미지 카드 (우측 / 하단 배치 공용) — 에디토리얼 프레임 */
  const mediaCard = !isHidden('heroMedia') ? (
    <HomeBlockShell
      blockKey="heroMedia"
      group="media"
      label={`${HOME_BLOCK_LABELS.heroMedia} · ${mediaPos === 'right' ? '우측' : '하단'}`}
      deletable
      movable={false}
      onDelete={() => deleteHomeBlock('heroMedia')}
      extraControls={
        <button
          type="button"
          data-ui="ctl"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            updateHomeContent({ heroMediaPosition: mediaPos === 'right' ? 'bottom' : 'right' });
          }}
          className="px-1.5 h-5 rounded bg-zinc-900 border border-blue-500/60 text-blue-300 hover:text-white text-[12px] font-bold cursor-pointer whitespace-nowrap"
          title="이미지 카드 위치를 우측 / 히어로 하단으로 전환"
        >
          {mediaPos === 'right' ? '하단으로' : '우측으로'}
        </button>
      }
      className="block h-full"
    >
      <figure className={`border border-[var(--ed-hair)] bg-[var(--ed-panel)] ${mediaPos === 'right' ? 'h-full flex flex-col' : ''}`}>
        <div
          className={`relative w-full overflow-hidden bg-[var(--ed-paper-2)] ${
            mediaPos === 'right' ? 'aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[240px]' : 'aspect-[16/10]'
          }`}
        >
          <SiteImage
            ikey={HERO_IMAGE_KEY}
            fallback={HERO_IMAGE_FALLBACK}
            label="이미지 넣기 / 교체"
            alt="Creative Design Studio Workspace"
            showControlsAlways
            className="w-full h-full object-cover grayscale-[0.15] group-hover:scale-[1.03] transition-transform duration-700 ease-out"
          />
          <span className="absolute top-3 left-3 bg-[var(--ed-paper)] px-2 py-1 ed-mono text-[12px] tracking-[0.16em] text-[var(--ed-ink)]">
            <SiteText tkey="hero.media.badge" fallback={HERO.mediaBadge} label="분야 배지" />
          </span>
        </div>

        <figcaption className="border-t border-[var(--ed-hair)] px-4 py-3.5">
          <div className="flex items-baseline justify-between gap-3">
            <span className="ed-mono text-[12px] tracking-[0.14em] text-[var(--ed-ink)]">
              <SiteText tkey="hero.media.title" fallback={HERO.mediaTitle} label="카드 제목" />
            </span>
            <span className="ed-mono text-[12px] text-[var(--ed-muted)]">
              <SiteText tkey="hero.media.est" fallback={HERO.mediaEst} label="카드 연도" />
            </span>
          </div>
          <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--ed-muted)] line-clamp-2">
            <SiteText tkey="hero.media.desc" fallback={HERO.mediaDesc} label="카드 설명" multiline />
          </p>

          {featuredProject && (
            <a
              href={`#works/${featuredProject.id}`}
              onClick={(e) => {
                e.preventDefault();
                guardNav(() => setActiveProjectDetail(featuredProject))();
              }}
              className="mt-3 w-full flex items-center justify-between gap-2 border-t border-[var(--ed-hair)] pt-3 ed-mono text-[12px] tracking-[0.14em] text-[var(--ed-accent)] hover:text-[var(--ed-ink)] transition-colors cursor-pointer"
            >
              <SiteText tkey="hero.media.cta" fallback={HERO.mediaCta} label="카드 버튼 문구" />
              <ArrowRight className="w-3 h-3" />
            </a>
          )}
        </figcaption>
      </figure>
    </HomeBlockShell>
  ) : null;

  /* 복원 바에 보여 줄 블록 — KPI 는 화면에서 쓰지 않으므로 제외 */
  const restorableBlocks = hiddenHomeBlocks.filter((k) => k !== 'kpis');

  const columnBlocks = homeBlockOrder
    .filter((k) => COLUMN_KEYS.includes(k))
    .map((key) => renderHeroBlock(key));

  const hasActions = !isHidden('heroActions');

  return (
    <section id="hero" className="relative pt-0 pb-0">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* 상단 메타 — 좌: 역할, 우: 2026 PORTFOLIO (좁은 화면에서는 한글 병기 길이에 맞춰 줄을 바꿉니다) */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[var(--ed-hair)] px-3 py-3 sm:px-0 sm:py-3.5">
          {renderHeroBlock('heroKicker')}
          <div className="ml-auto flex items-center gap-2 ed-mono text-[12px] tracking-[0.18em] text-[var(--ed-muted)] shrink-0">
            <SiteText tkey="hero.metaYear" fallback="2026 PORTFOLIO (포트폴리오)" label="상단 연도 라벨" />
            <span className="w-1 h-1 rounded-full bg-[var(--ed-accent)]" />
          </div>
        </div>

        {/* 초대형 워드마크 + 레드 이탤릭 악센트 */}
        <div className="relative select-none pt-6 sm:pt-9 md:pt-12 pb-2 md:pb-4 overflow-hidden">
          <div
            aria-label="portfolio"
            className="ed-display text-[var(--ed-ink)] whitespace-nowrap leading-[0.78] text-[clamp(44px,16.5vw,352px)] sm:text-[clamp(60px,23vw,352px)]"
          >
            <SiteText tkey="hero.wordmark" fallback="portfolio" label="히어로 대형 타이포" />
            <span className="text-[var(--ed-accent)]">.</span>
          </div>

          <span
            aria-hidden
            className="ed-script absolute left-[36%] sm:left-[38%] top-[22%] sm:top-[20%] -rotate-[5deg] text-[var(--ed-accent)] text-[clamp(22px,5.8vw,108px)] sm:text-[clamp(26px,7.4vw,108px)] leading-none"
          >
            <SiteText tkey="hero.script" fallback="Kim Soa" label="레드 이텔릭 이름" />
          </span>
        </div>

        {/* 소개 + 대표 이미지 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 border-t border-[var(--ed-hair)] pt-8 md:pt-10">
          <div className={`${mediaPos === 'right' ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-5`}>
            {columnBlocks}

            {/* 신뢰 포인트 — 텍스트 흐름 끝에 모노 라벨로 */}
            {!isHidden('heroTrust') && (
              <div className="pt-2">{renderHeroBlock('heroTrust')}</div>
            )}
          </div>

          {mediaPos === 'right' && <div className="lg:col-span-5 relative">{mediaCard}</div>}
        </div>

        {/* 하단 배치일 때 대표 이미지 */}
        {mediaPos === 'bottom' && mediaCard && <div className="mt-10 max-w-3xl">{mediaCard}</div>}

        {/* 4칸 메타 바 + CTA */}
        <div className="mt-6 border-y border-[var(--ed-hair)]">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
            {HERO_FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className={`px-3 py-3 sm:px-5 sm:py-4 border-[var(--ed-hair)] ${
                  idx % 2 === 1 ? 'border-l' : ''
                } ${idx >= 2 ? 'border-t md:border-t-0' : ''} ${idx > 0 ? 'md:border-l' : ''}`}
              >
                <div className="ed-mono text-[12px] tracking-[0.18em] text-[var(--ed-muted)]">
                  <SiteText
                    tkey={`hero.fact.${idx}.label`}
                    fallback={fact.label}
                    label={`메타 ${idx + 1} 라벨`}
                  />
                </div>
                <div className="mt-1.5 text-[13px] sm:text-[14px] font-semibold leading-snug text-[var(--ed-ink)]">
                  <SiteText
                    tkey={`hero.fact.${idx}.value`}
                    fallback={fact.value}
                    label={`메타 ${idx + 1} 값`}
                    multiline
                  />
                </div>
                <div className="mt-0.5 ed-mono text-[12px] tracking-[0.08em] text-[var(--ed-muted)] truncate">
                  <SiteText
                    tkey={`hero.fact.${idx}.sub`}
                    fallback={fact.sub}
                    label={`메타 ${idx + 1} 영문`}
                  />
                </div>
              </div>
            ))}
            <div className="col-span-2 md:col-span-4 lg:col-span-1 border-t md:border-t-0 border-[var(--ed-hair)] md:border-l px-3 py-3 sm:px-5 sm:py-4">
              {hasActions ? (
                renderHeroBlock('heroActions')
              ) : (
                <a
                  href="#works"
                  onClick={(e) => {
                    e.preventDefault();
                    guardNav(() => navigateTo('works'))();
                  }}
                  className="w-full flex items-center justify-between bg-[var(--ed-ink)] text-[var(--ed-paper)] px-4 py-3 ed-mono text-[12px] tracking-[0.16em]"
                >
                  <SiteText tkey="hero.cta.primary" fallback={HERO.ctaPrimary} label="주요 CTA 문구" />
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* 삭제된 블록 복원 바 (편집 모드에서만) */}
        {isHomeInlineEditMode && restorableBlocks.length > 0 && (
          <div className="mt-8 p-3 rounded-xl border border-amber-500/40 bg-amber-950/30 flex flex-wrap items-center gap-2">
            <span className="text-[12px] font-bold text-amber-300">
              삭제된 블록 {restorableBlocks.length}개
            </span>
            {restorableBlocks.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => restoreHomeBlock(key)}
                className="px-2 py-1 rounded-lg bg-amber-900/60 hover:bg-amber-800/80 border border-amber-700/70 text-[12px] text-amber-200 cursor-pointer"
                title="이 블록을 다시 표시합니다"
              >
                + {HOME_BLOCK_LABELS[key] || key} 복원
              </button>
            ))}
            <button
              type="button"
              onClick={undoHomeEdit}
              disabled={!canUndo}
              className="ml-auto px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-700 text-[12px] text-zinc-300 hover:text-white disabled:opacity-40 cursor-pointer"
              title="Ctrl/Cmd+Z"
            >
              Ctrl+Z 되돌리기
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
