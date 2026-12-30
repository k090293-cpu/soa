/**
 * 영문 UI 라벨에 (한글) 병기를 붙일 때 쓰는 도우미.
 *
 *  · 이미 한글이 들어 있는 값(관리자가 고친 문구 포함)은 그대로 둡니다.
 *  · 브랜드·툴 이름·이메일·날짜처럼 번역하지 않는 값은 호출하는 쪽에서 한글을 넘기지 않으면 그대로 나갑니다.
 */

export const hasHangul = (text: string): boolean => /[\uAC00-\uD7A3]/.test(text);

/** 값에 한글이 없으면 끝에 ' (한글)'을 붙입니다. */
export const withKorean = (text: string, ko?: string | null): string => {
  if (!text) return text;
  if (hasHangul(text)) return text;
  if (!ko) return text;
  return `${text.replace(/\s+$/, '')} (${ko})`;
};

/** 상단 메뉴 라벨 한글 병기 */
export const NAV_KO: Record<string, string> = {
  HOME: '홈',
  ABOUT: '소개',
  'ABOUT ME': '소개',
  WORKS: '작업물',
  WORK: '작업물',
  PERFORMANCE: '성과',
  CONTACT: '연락처',
};

/** 작업물 카테고리(필터·카드 라벨) 한글 병기 */
export const CATEGORY_KO: Record<string, string> = {
  'WEB DESIGN': '웹·상세페이지',
  'PROMOTION DESIGN': '프로모션·마케팅',
  'VIDEO DESIGN': '영상·콘텐츠',
  'AI DESIGN': 'AI 디자인',
  DETAIL: '상세페이지',
  PROMOTION: '프로모션',
  VIDEO: '영상',
  AI: 'AI 디자인',
  ALL: '전체',
};

/**
 * 카테고리 라벨('01. WEB DESIGN', 'WEB DESIGN', 'DETAIL' …)에 한글 병기를 붙입니다.
 * 번호 접두사('01. ')는 그대로 두고 영문 이름 뒤에만 ' (한글)'을 붙입니다.
 */
export const categoryWithKo = (label: string): string => {
  if (!label) return label;
  const match = label.match(/^(\s*\d+\.\s*)?(.+?)\s*$/);
  if (!match) return label;
  const prefix = match[1] || '';
  const name = match[2].trim();
  if (hasHangul(name)) return label;
  const ko = CATEGORY_KO[name.toUpperCase()];
  return ko ? `${prefix}${name} (${ko})` : label;
};
