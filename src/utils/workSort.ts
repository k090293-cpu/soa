import { Project } from '../types';

/**
 * 작업물 화면 정렬 (2026-12-22)
 *
 *  · 포트폴리오 맨 상단은 AI 로 제작한 작업물을 고정합니다.
 *  · 그 아래로는 나머지 작업물을 최신 날짜순(연도 → 등록 시각)으로 보여 줍니다.
 *  · 데이터(/api/content)는 건드리지 않고, 화면에 보여 줄 때만 이 순서를 씁니다.
 *
 * 날짜 기준
 *  1) project.createdAt (데이터에 있으면 이 값을 먼저 씁니다)
 *  2) id 가 `proj-<등록시각 ms>` 형식이면 그 숫자 (관리자 폼에서 새로 등록한 작업물)
 *  3) 둘 다 없으면 0 → 같은 연도 안에서는 원래 배열 순서를 유지합니다.
 */

/** 낱말 경계 기준 AI (DETAIL 같은 단어 안의 'AI' 는 걸리지 않게) */
const AI_WORD = /(^|[^A-Za-z])AI([^A-Za-z]|$)/i;
/** 태그에 쓰는 AI 표현 (예: 'AI 영상', 'AI 캐릭터', 'AI 드라마', '생성형 AI') */
const AI_TAG = /(^|[^A-Za-z])AI([^A-Za-z]|$)|생성형\s*AI/i;

type ProjectWithDates = Project & { createdAt?: string | number; uploadedAt?: string | number };

/**
 * AI 로 제작한 작업물인지 판별합니다.
 *  · `04. AI DESIGN` 카테고리 (category === 'ai')
 *  · 태그에 AI 가 들어간 작업물 (예: 'AI 영상', 'AI 캐릭터', '생성형 AI')
 *  · 제목에 AI 가 들어간 작업물 (예: 'AI 캐릭터 디자인', 'AI 드라마 …')
 */
export const isAiMadeProject = (project: Project): boolean => {
  if (!project) return false;
  if (project.category === 'ai') return true;
  if (project.tags?.some((tag) => AI_TAG.test(tag))) return true;
  if (project.title && AI_WORD.test(project.title)) return true;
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
 * AI 제작물 묶음 안의 순서 — `04. AI DESIGN` 카테고리 작업물을 먼저 두고,
 * 그 밖의 AI 작업물은 최신 날짜순으로 보여 줍니다.
 */
const sortAiWorks = (projects: Project[]): Project[] => {
  const categoryAi = sortProjectsByRecent(projects.filter((p) => p.category === 'ai'));
  const otherAi = sortProjectsByRecent(projects.filter((p) => p.category !== 'ai'));
  return [...categoryAi, ...otherAi];
};

/**
 * 화면에 보여 줄 작업물 순서를 돌려줍니다.
 *  · 전체(ALL): AI 제작물을 맨 위에 고정 → 그 아래로 나머지 작업물을 최신 날짜순
 *  · 카테고리 필터: 해당 카테고리 작업물만 최신 날짜순 (ALL 에서만 AI 를 따로 고정)
 */
export const sortProjectsForDisplay = (projects: Project[], activeFilter = 'all'): Project[] => {
  if (activeFilter !== 'all') {
    return sortProjectsByRecent(projects.filter((p) => p.category === activeFilter));
  }

  const aiWorks = projects.filter(isAiMadeProject);
  const restWorks = projects.filter((p) => !isAiMadeProject(p));
  return [...sortAiWorks(aiWorks), ...sortProjectsByRecent(restWorks)];
};
