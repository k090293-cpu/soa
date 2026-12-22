import React, { useMemo } from 'react';
import {
  Bookmark,
  ChevronLeft,
  Clapperboard,
  Heart,
  Home,
  MessageCircle,
  MoreHorizontal,
  Play,
  PlusSquare,
  Search,
  Send,
  User,
} from 'lucide-react';
import type { MediaItem, Project } from '../types';
import { parseVideoUrl } from '../utils/videoEmbed';
import { resolveMediaOrientation } from '../utils/mediaLayout';
import './ProjectMockupShowcase.css';

/**
 * 작업물 상세 페이지 — 디바이스 목업 쇼케이스.
 *
 * 소아 님이 보낸 레퍼런스 4장(3-Phone Cascade · Design Components · Promotional SNS ·
 * Brand Tone & Banner)의 레이아웃을 순수 React/CSS 기기 프레임으로 구현합니다.
 *  · 프로젝트의 실제 gallery 이미지·영상 썸네일만 사용합니다. (데이터는 읽기만 함)
 *  · 카테고리(web / promotion / video / ai)에 맞춰 목업 구성을 자동으로 고릅니다.
 *  · width 390px 모바일에서도 가로 넘침이 없도록 모든 좌표를 % / clamp 로 둡니다.
 */

interface ProjectMockupShowcaseProps {
  project: Project;
}

/** 레퍼런스의 "01 Collaboration" 같은 카테고리 영문 이름 */
const CATEGORY_WORD: Record<string, string> = {
  web: 'Web Design',
  promotion: 'Promotion Design',
  video: 'Video Design',
  ai: 'AI Design',
};

/** 주소 중복을 빼고 처음 나온 순서를 지킵니다. */
function unique(list: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    if (!item || seen.has(item)) continue;
    seen.add(item);
    out.push(item);
  }
  return out;
}

/** 목록 전체에서 고르게 count 장을 뽑습니다. (앞·중간·끝 구간을 고루 보여 주기 위해) */
function pickSpread(list: string[], count: number): string[] {
  if (count <= 1) return list.slice(0, Math.max(count, 0));
  if (list.length <= count) return list;
  const out: string[] = [];
  for (let i = 0; i < count; i += 1) {
    out.push(list[Math.round((i * (list.length - 1)) / (count - 1))]);
  }
  return unique(out);
}

/** 상세페이지에서 n번째 이미지 — 장수가 부족하면 반복해서 채웁니다. */
function at(list: string[], index: number): string {
  if (list.length === 0) return '';
  return list[index % list.length];
}

/* ── 공용 기기 프레임 ────────────────────────────────────────────────────── */

interface PhoneProps {
  src: string;
  alt: string;
  className?: string;
  /** 이미지 초점 (object-position). 세로로 긴 상세페이지 컷의 보여 줄 구간을 정합니다. */
  position?: string;
  /** 영상 커버 위에 재생 아이콘을 얹습니다. */
  play?: boolean;
}

const Phone: React.FC<PhoneProps> = ({ src, alt, className = '', position, play }) => (
  <div className={`mk-phone ${className}`}>
    <div className="mk-phone-screen">
      <img
        src={src}
        alt={alt}
        className="mk-phone-img"
        style={position ? { objectPosition: position } : undefined}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        draggable={false}
      />
      <span className="mk-island" aria-hidden="true" />
      {play && (
        <span className="mk-play" aria-hidden="true">
          <Play />
        </span>
      )}
    </div>
  </div>
);

export const ProjectMockupShowcase: React.FC<ProjectMockupShowcaseProps> = ({ project }) => {
  const gallery = project.gallery;

  const model = useMemo(() => {
    const items: MediaItem[] = gallery ?? [];

    const galleryImages = unique(items.filter((m) => m.type === 'image').map((m) => m.url));
    const mainVideo = items.find((m) => m.type === 'video');
    const videoThumb = mainVideo
      ? mainVideo.thumbnail || parseVideoUrl(mainVideo.url)?.thumbnail || null
      : null;

    const fallback = unique([project.image, ...(project.secondaryImages ?? [])]);
    // 영상 작업물은 갤러리에 포스터 이미지가 있으면 그것을, 없으면 영상 썸네일을 커버로 씁니다.
    // (영상 작업물의 표지 GIF 는 이미 폰 목업이 들어 있어 프레임 안에 넣으면 이중 프레임이 되므로 쓰지 않습니다)
    const images = galleryImages.length > 0
      ? galleryImages
      : project.category === 'video'
        ? unique([videoThumb ?? '', ...(videoThumb ? [] : fallback)])
        : fallback;

    const orientation = mainVideo ? resolveMediaOrientation(mainVideo) : 'portrait';

    return { images, mainVideo, videoThumb, orientation };
  }, [gallery, project]);

  const { images, mainVideo, orientation } = model;
  const tags = (project.tags ?? []).filter(Boolean);
  const category = project.category;
  const categoryNum = project.categoryLabel?.match(/^\s*(\d+)/)?.[1] ?? '';
  const categoryWord = CATEGORY_WORD[category] ?? (project.categoryLabel ?? '').replace(/^\s*\d+\.\s*/, '');

  if (images.length === 0) return null;

  /* ── 7761 · 3-Phone Angled Cascade ─────────────────────────────────────── */
  const renderCascade = () => {
    const three = pickSpread(images, 3);
    const repeated = unique(three).length === 1;
    // 이미지가 1장뿐이면 세 폰이 똑같아 보이지 않도록 초점을 서로 다르게 잡습니다.
    // (세로로 긴 컷은 위·중간·아래, 정사각 컷은 왼쪽·가운데·오른쪽 구간이 드러납니다)
    const spots = repeated ? ['50% 8%', '25% 45%', '75% 80%'] : [undefined, undefined, undefined];

    return (
      <section className="mk-mod mk-cascade" key="cascade" aria-label={`${project.title} 히어로 목업`}>
        <div className="mk-inner mk-cascade-grid">
          <div className="mk-cascade-copy">
            <div className="mk-cascade-kicker">
              <span className="mk-cascade-num">{categoryNum || '01'}</span>
              <span className="mk-cascade-word">{categoryWord}</span>
            </div>

            <h2 className="mk-cascade-title">{project.title}</h2>

            {tags.length > 0 && (
              <div className="mk-cascade-block">
                <div className="mk-mini-label">Design Keywords</div>
                <div className="mk-chips">
                  {tags.slice(0, 3).map((tag, i) => (
                    <span className="mk-chip" key={`${tag}-${i}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.overview && (
              <div className="mk-cascade-block">
                <div className="mk-mini-label">Overview</div>
                <p className="mk-cascade-overview">{project.overview}</p>
              </div>
            )}
          </div>

          <div className="mk-cascade-stage">
            <Phone
              src={at(three, 0)}
              alt={`${project.title} 목업 화면 1`}
              className="mk-cascade-phone mk-cascade-p1"
              position={spots[0]}
            />
            <Phone
              src={at(three, 1)}
              alt={`${project.title} 목업 화면 2`}
              className="mk-cascade-phone mk-cascade-p2"
              position={spots[1]}
            />
            <Phone
              src={at(three, 2)}
              alt={`${project.title} 목업 화면 3`}
              className="mk-cascade-phone mk-cascade-p3"
              position={spots[2]}
            />
          </div>
        </div>
      </section>
    );
  };

  /* ── 7764 · Brand Tone & Banner (iMac + iPhone) ───────────────────────── */
  const renderStudio = (variant: 'web' | 'promotion') => {
    const isWeb = variant === 'web';
    return (
      <section className="mk-mod mk-studio" key={`studio-${variant}`} aria-label={`${project.title} 데스크톱·모바일 목업`}>
        <div className="mk-inner">
          <div className="mk-studio-stage">
            <div className="mk-studio-head">
              <span className="mk-kicker">Device Mockup · Desktop &amp; Mobile</span>
              <h2 className="mk-h3">{isWeb ? 'Responsive Web & Mobile' : 'Brand Tone & Banner'}</h2>
              <p className="mk-desc">
                {isWeb
                  ? '같은 작업물을 데스크톱과 모바일 화면에 함께 배치해, 화면 폭에 따라 어떻게 보이는지 한눈에 확인할 수 있습니다.'
                  : '배너와 브랜드 화면을 데스크톱·모바일 기기에 함께 배치해, 채널마다 이어지는 톤앤매너를 확인할 수 있습니다.'}
              </p>
            </div>

            <div className="mk-imac">
              <div className="mk-imac-frame">
                <div className="mk-imac-bezel">
                  <div className="mk-imac-screen">
                    <img
                      src={at(images, 0)}
                      alt={`${project.title} 데스크톱 화면 목업`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      draggable={false}
                    />
                  </div>
                </div>
                <div className="mk-imac-chin" aria-hidden="true" />
              </div>
              <div className="mk-imac-neck" aria-hidden="true" />
              <div className="mk-imac-base" aria-hidden="true" />
            </div>

            <Phone
              src={at(images, 1)}
              alt={`${project.title} 모바일 화면 목업`}
              className="mk-studio-phone"
              position={images.length > 1 ? undefined : '50% 30%'}
            />
          </div>
        </div>
      </section>
    );
  };

  /* ── 7762 · Design Components (멀티 슬라이스 스트립) ────────────────────── */
  const renderStrip = (opts: { kicker: string; heading: string; desc: string; count: number }) => {
    const items = pickSpread(images, Math.min(opts.count, images.length));
    if (items.length === 0) return null;

    return (
      <section className="mk-mod mk-strip" key={`strip-${opts.heading}`} aria-label={`${project.title} 구성 컷 목업`}>
        <div className="mk-inner">
          <div className="mk-sechead">
            <div>
              <span className="mk-kicker">{opts.kicker}</span>
              <h2 className="mk-h3">{opts.heading}</h2>
            </div>
            <p className="mk-desc">{opts.desc}</p>
          </div>
        </div>

        <div className="mk-strip-scroll">
          <div className="mk-strip-row">
            {items.map((src, i) => (
              <figure className="mk-slice" key={`${src}-${i}`}>
                <img
                  src={src}
                  alt={`${project.title} 구성 컷 ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  draggable={false}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  };

  /* ── 7763 · Promotional SNS (피드 + 양옆 배너 띠) ──────────────────────── */
  const renderSns = () => {
    const feed = at(images, 0);
    const tileSources = images.length >= 4
      ? pickSpread(images.slice(1), 4)
      : [at(images, 0), at(images, 1), at(images, 2), at(images, 3)];
    const repeated = images.length < 4;
    // 같은 이미지를 양옆 타일에 다시 쓰는 경우, 서로 다른 구간이 보이게 초점을 나눕니다.
    const tileSpots = ['50% 20%', '22% 48%', '80% 42%', '50% 76%'];
    const caption = [project.title, ...tags.slice(0, 3).map((t) => `#${t.replace(/\s+/g, '')}`)].join(' ');
    const client = project.client || project.title;
    const avatarChar = (project.client || project.title || 'P').trim().slice(0, 1);

    return (
      <section className="mk-mod mk-sns" key="sns" aria-label={`${project.title} SNS 피드 목업`}>
        <div className="mk-inner">
          <div className="mk-sechead">
            <div>
              <span className="mk-kicker">Social · Feed Mockup</span>
              <h2 className="mk-h3">Promotional SNS</h2>
            </div>
            <p className="mk-desc">
              작업물을 아이폰 인스타그램 피드 화면에 담아, 실제 피드에서 어떤 느낌으로 보이는지 확인할 수 있습니다.
            </p>
          </div>
        </div>

        <div className="mk-sns-stage">
          <div className="mk-phone mk-sns-phone">
            <div className="mk-phone-screen mk-ig">
              <span className="mk-island" aria-hidden="true" />

              <div className="mk-ig-top">
                <ChevronLeft aria-hidden="true" />
                <span>게시물</span>
                <span className="mk-ig-follow">팔로우</span>
              </div>

              <div className="mk-ig-profile">
                <span className="mk-ig-avatar" aria-hidden="true">
                  {avatarChar}
                </span>
                <span className="mk-ig-name">{client}</span>
                <MoreHorizontal className="mk-ig-more" aria-hidden="true" />
              </div>

              <div className="mk-ig-media">
                <img
                  src={feed}
                  alt={`${project.title} 피드 목업`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  draggable={false}
                />
              </div>

              <div className="mk-ig-actions" aria-hidden="true">
                <Heart />
                <MessageCircle />
                <Send />
                <span className="mk-ig-spacer" />
                <Bookmark />
              </div>

              <div className="mk-ig-caption">
                <b>{client}</b> {caption}
              </div>

              <div className="mk-ig-nav" aria-hidden="true">
                <Home />
                <Search />
                <PlusSquare />
                <Clapperboard />
                <User />
              </div>
            </div>
          </div>

          <div className="mk-sns-band" aria-hidden="true">
            {tileSources.slice(0, 2).map((src, i) => (
              <div className="mk-sns-tile" key={`l-${i}`}>
                <img
                  src={src}
                  alt=""
                  style={repeated ? { objectPosition: tileSpots[i] } : undefined}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  draggable={false}
                />
              </div>
            ))}
            <span className="mk-sns-gap" />
            {tileSources.slice(2, 4).map((src, i) => (
              <div className="mk-sns-tile" key={`r-${i}`}>
                <img
                  src={src}
                  alt=""
                  style={repeated ? { objectPosition: tileSpots[i + 2] } : undefined}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  /* ── 영상: 9:16 슬림 아이폰 프레임 / 16:9 미니멀 모니터 프레임 ──────────── */
  const renderVideo = () => {
    if (!mainVideo) return null;
    const provider = parseVideoUrl(mainVideo.url)?.provider;
    const cover = at(images, 0);
    const second = at(images, 1);
    const isPortrait = orientation === 'portrait';

    if (isPortrait) {
      return (
        <section className="mk-mod mk-video mk-video-portrait" key="video-portrait" aria-label={`${project.title} 세로 영상 목업`}>
          <div className="mk-inner mk-video-grid">
            <div className="mk-video-copy">
              <span className="mk-kicker">Shortform · 9:16</span>
              <h2 className="mk-h3">Vertical Video</h2>
              <p className="mk-desc">
                쇼츠·릴스 세로 비율(9:16) 커버를 슬림 아이폰 프레임에 담았습니다. 영상은 아래 플레이어에서 바로 재생됩니다.
              </p>
              <div className="mk-chips mk-video-chips">
                <span className="mk-chip">9:16 세로</span>
                {provider === 'youtube' && <span className="mk-chip">YouTube Shorts</span>}
              </div>
            </div>

            <div className="mk-video-stage mk-video-stage-portrait">
              <Phone
                src={second}
                alt=""
                className="mk-video-phone-back"
                position={images.length > 1 ? '50% 30%' : '50% 70%'}
              />
              <Phone
                src={cover}
                alt={`${project.title} 영상 커버 목업`}
                className="mk-video-phone-main"
                play
              />
            </div>
          </div>
        </section>
      );
    }

    return (
      <section className="mk-mod mk-video mk-video-landscape" key="video-landscape" aria-label={`${project.title} 가로 영상 목업`}>
        <div className="mk-inner">
          <div className="mk-sechead">
            <div>
              <span className="mk-kicker">Brand Film · 16:9</span>
              <h2 className="mk-h3">Landscape Video</h2>
            </div>
            <p className="mk-desc">
              가로 비율(16:9) 영상의 커버를 미니멀 모니터 프레임에 담았습니다. 영상은 아래 플레이어에서 바로 재생됩니다.
            </p>
          </div>

          <div className="mk-video-stage mk-video-stage-landscape">
            <div className="mk-monitor">
              <div className="mk-monitor-bezel">
                <img
                  src={cover}
                  alt={`${project.title} 영상 커버 목업`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  draggable={false}
                />
                <span className="mk-play mk-play-monitor" aria-hidden="true">
                  <Play />
                </span>
              </div>
              <div className="mk-monitor-chin" aria-hidden="true" />
              <div className="mk-monitor-stand" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>
    );
  };

  /* ── 카테고리별 구성 ─────────────────────────────────────────────────────
     · web       : (이미지 6장 이상 → 3-Phone Cascade / 그 외 → iMac+iPhone)
                   + 이미지 2장 이상이면 Design Components 스트립
     · promotion : 이미지 2장 이상 → Cascade + Promotional SNS
                   이미지 1장     → Promotional SNS + iMac+iPhone
     · video     : 세로 9:16 → 슬림 아이폰 / 가로 16:9 → 미니멀 모니터
     · ai        : Design Components 스트립 (최대 5장)
     ──────────────────────────────────────────────────────────────────────── */
  const modules: React.ReactNode[] = [];

  if (category === 'web') {
    if (images.length >= 6) {
      modules.push(renderCascade());
    } else {
      modules.push(renderStudio('web'));
    }
    if (images.length >= 2) {
      modules.push(
        renderStrip({
          kicker: 'Detail Page · Key Sections',
          heading: 'Design Components',
          desc: '상세페이지의 주요 구성 컷을 엇갈린 카드로 이어 배치해, 페이지 전체의 흐름을 한눈에 볼 수 있습니다.',
          count: 5,
        })
      );
    }
  } else if (category === 'promotion') {
    if (images.length >= 2) {
      modules.push(renderCascade());
      modules.push(renderSns());
    } else {
      modules.push(renderSns());
      modules.push(renderStudio('promotion'));
    }
  } else if (category === 'video') {
    const videoModule = renderVideo();
    if (videoModule) modules.push(videoModule);
  } else if (category === 'ai') {
    modules.push(
      renderStrip({
        kicker: 'AI Design · Character',
        heading: 'Design Components',
        desc: '생성형 AI로 만든 캐릭터 컷을 엇갈린 카드로 배치해, 작업물의 분위기를 한눈에 볼 수 있습니다.',
        count: 5,
      })
    );
  } else if (images.length > 0) {
    modules.push(renderStudio('promotion'));
    if (images.length >= 2) {
      modules.push(
        renderStrip({
          kicker: 'Project · Key Sections',
          heading: 'Design Components',
          desc: '작업물의 주요 컷을 엇갈린 카드로 이어 배치했습니다.',
          count: 5,
        })
      );
    }
  }

  if (modules.length === 0) return null;

  return (
    <div className="mk-showcase" aria-label={`${project.title} 디바이스 목업 쇼케이스`}>
      {modules}
    </div>
  );
};
