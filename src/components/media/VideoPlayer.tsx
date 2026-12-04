import React, { useEffect, useState } from 'react';
import { Play, Film } from 'lucide-react';
import {
  parseVideoUrl,
  fetchVimeoThumbnail,
  VIDEO_PROVIDER_LABEL,
  type VideoInfo,
} from '../../utils/videoEmbed';

interface VideoPlayerProps {
  /** YouTube / Vimeo 링크, 영상 ID, 또는 영상 파일 주소 */
  url: string;
  /** 재생 전에 보여줄 썸네일 (없으면 자동 생성/대체 UI) */
  thumbnail?: string;
  /** 접근성 라벨 · 대체 UI 에 쓰는 제목 */
  title: string;
  /** 영상 영역 비율 클래스 (기본 16:9) */
  aspectClassName?: string;
  /** 재생 시작 상태를 부모가 제어하고 싶을 때 (라이트박스에서 사용) */
  autoPlay?: boolean;
  /**
   * 썸네일 덮개 없이 플레이어를 처음부터 띄웁니다.
   *
   * 상세 페이지는 이 값을 켭니다. 썸네일을 한 번 누른 뒤 유튜브 플레이어의
   * 재생 버튼을 또 눌러야 했던 두 번 탭 문제를 없애기 위해서입니다.
   * (모바일에서는 두 번째 탭이 유튜브 자체 버튼이라 자동 재생이 막혀도 한 번이면 됩니다)
   */
  immediate?: boolean;
  className?: string;
}

/**
 * 영상 재생 컴포넌트.
 *
 *  · immediate (상세 페이지) : 썸네일 덮개 없이 플레이어를 바로 띄웁니다.
 *    → 폰에서 재생 버튼을 **한 번만** 누르면 재생됩니다.
 *  · immediate 없음 (기본)    : 썸네일을 먼저 보여주고, 눌렀을 때만 재생합니다.
 *    → 영상이 여러 개인 목록처럼 첫 화면을 가볍게 유지해야 할 때 씁니다.
 *
 * 자동 재생(autoplay=1)은 사용자가 이미 눌러 연 경우(라이트박스)에만 붙입니다.
 * 모바일 브라우저는 누르지 않은 자동 재생을 막아, 그때는 유튜브 플레이어가
 * 자기 썸네일과 재생 버튼을 대신 보여 주기 때문입니다.
 */
export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  url,
  thumbnail,
  title,
  aspectClassName = 'aspect-video',
  autoPlay = false,
  immediate = false,
  className = '',
}) => {
  const info: VideoInfo | null = React.useMemo(() => parseVideoUrl(url), [url]);

  const [isPlaying, setIsPlaying] = useState(autoPlay || immediate);
  const [vimeoThumb, setVimeoThumb] = useState<string | null>(null);

  // URL 이 바뀌면 재생 상태를 초기화합니다. (같은 컴포넌트가 다른 영상을 받을 수 있음)
  useEffect(() => {
    setIsPlaying(autoPlay || immediate);
  }, [url, autoPlay, immediate]);

  // Vimeo 는 썸네일 주소를 규칙으로 알 수 없어 oEmbed 로 한 번 조회합니다.
  useEffect(() => {
    if (!info || info.provider !== 'vimeo' || !info.videoId) return;
    if (thumbnail || info.thumbnail) return;

    let cancelled = false;
    void fetchVimeoThumbnail(info.videoId).then((thumb) => {
      if (!cancelled && thumb) setVimeoThumb(thumb);
    });
    return () => {
      cancelled = true;
    };
  }, [info, thumbnail]);

  /* ── 해석할 수 없는 링크: 링크를 그대로 열어 주는 대체 UI ───────────── */
  if (!info) {
    return (
      <div
        data-theme="dark"
        className={`${aspectClassName} w-full rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col items-center justify-center gap-3 p-6 text-center ${className}`}
      >
        <Film className="w-8 h-8 text-zinc-600" />
        <p className="text-[13px] text-zinc-400">영상 링크를 재생할 수 없습니다.</p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[13px] text-blue-400 hover:text-blue-300 underline underline-offset-2"
        >
          원본 링크 열기
        </a>
      </div>
    );
  }

  /* ── 재생 중 ──────────────────────────────────────────────────────── */
  if (isPlaying) {
    return (
      <div
        data-theme="dark"
        className={`${aspectClassName} w-full rounded-2xl overflow-hidden border border-zinc-800 bg-black ${className}`}
      >
        {info.provider === 'file' ? (
          <video
            key={info.embedUrl}
            src={info.embedUrl}
            controls
            autoPlay={autoPlay}
            playsInline
            preload="metadata"
            poster={thumbnail}
            className="w-full h-full object-contain bg-black"
          >
            <track kind="captions" />
          </video>
        ) : (
          <iframe
            key={info.embedUrlNoAutoplay}
            src={autoPlay ? info.embedUrl : info.embedUrlNoAutoplay}
            title={title}
            className="w-full h-full"
            // YouTube/Vimeo 재생에 필요한 최소 권한만 허용합니다.
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
      </div>
    );
  }

  /* ── 재생 전: 썸네일 + 재생 버튼 ──────────────────────────────────── */
  const poster = thumbnail || info.thumbnail || vimeoThumb;

  return (
    <button
      type="button"
      data-theme="dark"
      onClick={() => setIsPlaying(true)}
      aria-label={`${title} 재생`}
      className={`${aspectClassName} group relative w-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 cursor-pointer ${className}`}
    >
      {poster ? (
        <img
          src={poster}
          alt={`${title} 썸네일`}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      ) : (
        /* 썸네일을 못 구한 경우 (예: Vimeo 조회 실패) — 깔끔한 대체 배경 */
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black flex items-center justify-center">
          <Film className="w-12 h-12 text-zinc-700" />
        </div>
      )}

      {/* 가독성을 위한 어두운 그라디언트 */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />

      {/* 중앙 재생 버튼 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-zinc-900 shadow-2xl transition-transform duration-300 group-hover:scale-110">
          <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
        </span>
      </div>

      {/* 하단: 재생 안내 + 제공자 표시 */}
      <div className="absolute bottom-0 inset-x-0 flex items-end justify-between gap-3 p-4 text-left">
        <span className="text-[13px] font-semibold text-white drop-shadow">
          영상 재생하기
        </span>
        <span className="text-[12px] font-mono text-zinc-300 bg-black/70 backdrop-blur-md px-2 py-1 rounded border border-zinc-700">
          {VIDEO_PROVIDER_LABEL[info.provider]}
        </span>
      </div>
    </button>
  );
};
