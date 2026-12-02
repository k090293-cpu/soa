/**
 * 미디어(영상·이미지) 표시 방향 · 크기 규칙.
 *
 * ── 왜 필요한가 ──────────────────────────────────────────────────────────
 *  쇼츠(9:16)와 일반 영상(16:9)은 가로·세로 차이가 너무 커서
 *  둘을 같은 16:9 틀에 넣으면 쇼츠가 잘리거나 작게 축소됩니다.
 *  그래서 방향별로 플레이어의 비율과 최대 너비를 따로 정합니다.
 *
 *  · 세로(portrait) : 9:16 프레임, 좁은 최대 너비(약 380~420px)로 가운데 정렬
 *  · 가로(landscape): 16:9 프레임, 넓은 컨테이너 전체 사용
 */

import type { MediaItem, MediaOrientation } from '../types';

/** 주소에 세로 영상임을 알려 주는 경로 (YouTube Shorts, Instagram Reels) */
const PORTRAIT_PATH = /\/(shorts|reel|reels)\//i;

/**
 * 영상 주소만 보고 세로 영상인지 판별합니다.
 *  · https://youtube.com/shorts/XXXXXXXXXXX → 세로
 *  · https://youtu.be/XXXXXXXXXXX            → 가로
 *  · https://www.youtube.com/watch?v=...      → 가로
 */
export function isPortraitVideoUrl(url: string): boolean {
  const raw = (url || '').trim();
  if (!raw) return false;

  // 파일(mp4 등)은 주소만으로 알 수 없으므로 쿼리·해시를 뗀 경로로만 판단합니다.
  return PORTRAIT_PATH.test(raw);
}

/**
 * 미디어 한 개의 표시 방향.
 * 관리자가 직접 지정한 값(orientation)이 있으면 그것을 우선합니다.
 */
export function resolveMediaOrientation(media: MediaItem): MediaOrientation {
  if (media.orientation === 'portrait' || media.orientation === 'landscape') {
    return media.orientation;
  }
  if (media.type === 'video' && isPortraitVideoUrl(media.url)) return 'portrait';
  return 'landscape';
}

/** 영상 프레임 비율 클래스 */
export const VIDEO_ASPECT_CLASS: Record<MediaOrientation, string> = {
  portrait: 'aspect-[9/16]',
  landscape: 'aspect-video',
};

/** 상세 페이지에서 플레이어를 감싸는 최대 너비 (세로 영상은 가운데 정렬) */
export const MEDIA_STAGE_MAX_WIDTH: Record<MediaOrientation, string> = {
  portrait: 'w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] mx-auto',
  landscape: 'w-full max-w-5xl mx-auto',
};

/** 사람이 읽는 비율 이름 */
export const ORIENTATION_LABEL: Record<MediaOrientation, string> = {
  portrait: '세로 9:16',
  landscape: '가로 16:9',
};

/**
 * 썸네일 버튼 크기 — 방향이 다르면 썸네일도 모양이 달라야
 * 방문자가 "이건 세로 영상" 임을 목록에서부터 알 수 있습니다.
 */
export const THUMB_SIZE_CLASS: Record<MediaOrientation, string> = {
  portrait: 'w-12 h-[86px]',
  landscape: 'w-[104px] h-[60px]',
};

/**
 * 이미지가 세로로 아주 긴지(상세페이지형) 판단합니다.
 * 긴 이미지는 너무 넓게 두면 스크롤만 길어지므로 폭을 조금 줄입니다.
 */
export const isTallImage = (media: MediaItem, naturalRatio?: number | null): boolean => {
  if (media.type !== 'image') return false;
  if (naturalRatio && Number.isFinite(naturalRatio) && naturalRatio > 0) {
    return naturalRatio < 0.9; // 세로가 더 긴 이미지
  }
  return false;
};
