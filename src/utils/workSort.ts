import type { Project } from '../types';

/**
 * 작업물 화면 정렬 (2026-12-22 · 움직이는 목업 상단 고정)
 *
 *  · 포트폴리오 맨 상단은 표지가 움직이는 작업물(목업 GIF · 애니메이션 썸네일)을 고정합니다.
 *    소아 님이 2026-12-04~05에 "움직이게" 만들어 둔 목업 카드들입니다.
 *  · 그 아래로는 나머지 작업물을 최신 날짜순(연도 → 등록 시각)으로 보여 줍니다.
 *  · 데이터(/api/content)는 건드리지 않고, 화면에 보여 줄 때만 이 순서를 씁니다.
 *
 * 날짜 기준
 *  1) project.createdAt (데이터에 있으면 이 값을 먼저 씁니다)
 *  2) id 가 `proj-<등록시각 ms>` 형식이면 그 숫자 (관리자 폼에서 새로 등록한 작업물)
 *  3) 둘 다 없으면 0 → 같은 연도 안에서는 원래 배열 순서를 유지합니다.
 *
 * 움직이는 표지 판별 (2026-12-22 라이브 /api/content 91건 실측 기준)
 *  · 표지(`image`)가 GIF 인 카드 9건 — WEB 3(cl-detail-01·03·08), PROMOTION 3(cl-event-06·25·02),
 *    VIDEO 3(proj-deodeuk-magamdalin-1·proj-aitamla-promo·proj-njd-dombe-hansang-2)
 *  · 라이브 91건의 표지 중 애니메이션 WebP 는 없었습니다(AI 캐릭터 디자인 표지는 정지 WebP).
 *    나중에 애니메이션 WebP 표지를 올리더라도 아래 ANIMATED_WEBP_URL 규칙으로 잡히게 둡니다.
 */

/** 표지 주소가 GIF 인지 (확장자 · data URL) */
const GIF_URL = /\.gif(?:[?#]|$)/i;
const GIF_DATA_URL = /^data:image\/gif(?:;|,)/i;
/** 파일 이름에 anim/animated 가 들어간 WebP (애니메이션 WebP 표지용 예비 규칙) */
const ANIMATED_WEBP_URL = /(?:^|[/_\-.])anim(?:ated)?[^/]*\.webp(?:[?#]|$)/i;

type ProjectWithDates = Project & { createdAt?: string | number; uploadedAt?: string | number };

/**
 * 표지(썸네일)가 움직이는 작업물인지 판별합니다.
 *  · 표지(`image`)가 `.gif` 이거나 GIF data URL
 *  · 표지가 애니메이션 WebP (파일 이름에 anim/animated + `.webp`)
 */
export const isAnimatedThumb = (project: Project): boolean => {
  if (!project) return false;
  const cover = (project.image || '').trim();
  if (!cover) return false;
  if (GIF_DATA_URL.test(cover)) return true;
  if (GIF_URL.test(cover)) return true;
  if (ANIMATED_WEBP_URL.test(cover)) return true;
  return false;
};

const parseDateMs = (value: string | number | undefined): number => {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) return value;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return 0;
    if (/^\d{10,}$/.test(trimmed)) {
      const numeric = Number(trimmed);
      if (Number.isFinite(numeric)) return numeric;
    }
    const parsed = Date.parse(trimmed);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return 0;
};

/** 작업물 등록 시각(ms) — 없으면 0 */
export const getProjectRegisteredMs = (project: Project): number => {
  const dated = project as ProjectWithDates;
  const explicit = parseDateMs(dated.createdAt ?? dated.uploadedAt);
  if (explicit > 0) return explicit;

  const match = /^proj-(\d{10,})$/.exec(project.id || '');
  if (match) {
    const ms = Number(match[1]);
    if (Number.isFinite(ms)) return ms;
  }
  return 0;
};

/** 작업물 제작 연도 (없으면 0) */
export const getProjectYear = (project: Project): number => {
  const digits = String(project.year ?? '').replace(/[^0-9]/g, '');
  if (digits.length < 4) return 0;
  const year = Number(digits.slice(0, 4));
  return Number.isFinite(year) ? year : 0;
};

/** 최신 날짜순: 연도 내림차순 → 등록 시각 내림차순 → 원래 순서 유지 */
export const sortProjectsByRecent = (projects: Project[]): Project[] =>
  projects
    .map((project, index) => ({ project, index }))
    .sort((a, b) => {
      const yearDiff = getProjectYear(b.project) - getProjectYear(a.project);
      if (yearDiff !== 0) return yearDiff;
      const timeDiff = getProjectRegisteredMs(b.project) - getProjectRegisteredMs(a.project);
      if (timeDiff !== 0) return timeDiff;
      return a.index - b.index;
    })
    .map(({ project }) => project);

/**
 * 움직이는 목업 표지 카드를 맨 위에 고정하고 그 아래에 나머지를 최신 날짜순으로 잇습니다.
 *  · 움직이는 카드끼리는 원래 데이터 배치(메뉴당 3개씩 만들어 둔 순서)를 그대로 유지합니다.
 */
const sortAnimatedFirst = (projects: Project[]): Project[] => {
  const animated = projects.filter(isAnimatedThumb);
  const rest = projects.filter((p) => !isAnimatedThumb(p));
  return [...animated, ...sortProjectsByRecent(rest)];
};

/**
 * 화면에 보여 줄 작업물 순서를 돌려줍니다.
 *  · 전체(ALL): 움직이는 목업 표지 카드를 맨 위에 고정 → 그 아래로 나머지 작업물을 최신 날짜순
 *  · 카테고리 필터: 해당 카테고리 안에서도 움직이는 목업 카드가 먼저 → 그 아래 최신 날짜순
 */
export const sortProjectsForDisplay = (projects: Project[], activeFilter = 'all'): Project[] => {
  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeFilter);
  return sortAnimatedFirst(filtered);
};
