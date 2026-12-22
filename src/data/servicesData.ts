import { NavMenuItem, WorksCategoryItem, AboutStrengthItem, SiteMenuContent, FaqItem } from '../types';
import { ABOUT_COPY, CAREER_STRENGTHS, CONTACT_COPY, HERO } from './interviewContent';

/**
 * 사이트 기본값(관리자 저장본이 없을 때 쓰는 값) — 회사 면접용 포트폴리오 기준.
 *  · 서비스(견적·작업 범위) / 외주 FAQ / 고객 후기 데이터는 더 이상 화면에 쓰지 않아 삭제했습니다.
 *  · 작업물 개수(KPI)는 홈에 올리지 않습니다.
 */

export const INITIAL_NAV_MENUS: NavMenuItem[] = [
  { id: 'nav-home', label: 'HOME', page: 'home', enabled: true },
  { id: 'nav-about', label: 'ABOUT', page: 'about', enabled: true },
  { id: 'nav-works', label: 'WORKS', page: 'works', enabled: true },
  { id: 'nav-contact', label: 'CONTACT', page: 'contact', enabled: true },
];

export const INITIAL_WORKS_CATEGORIES: WorksCategoryItem[] = [
  { id: 'cat-web', key: 'web', label: '01. WEB DESIGN', desc: '상세페이지 · 배너 · UI/UX' },
  { id: 'cat-promotion', key: 'promotion', label: '02. PROMOTION DESIGN', desc: '이벤트 · 광고 소재 · 프로모션' },
  { id: 'cat-video', key: 'video', label: '03. VIDEO DESIGN', desc: '숏폼 · 릴스 · 모션 그래픽' },
];

export const INITIAL_ABOUT_STRENGTHS: AboutStrengthItem[] = CAREER_STRENGTHS;

/** Q&A 섹션은 면접용 사이트에서 쓰지 않습니다. (관리자 화면 호환용 빈 목록) */
export const INITIAL_FAQS: FaqItem[] = [];

export const INITIAL_MENU_CONTENT: SiteMenuContent = {
  navMenus: INITIAL_NAV_MENUS,
  worksCategories: INITIAL_WORKS_CATEGORIES,
  home: {
    heroKicker: HERO.kicker,
    heroHeadline: HERO.headline,
    heroSubheadline: HERO.subheadline,
    capabilities: HERO.capabilities,
    /* 작업물 개수 KPI 는 홈에 올리지 않습니다. ( 면접용 포트폴리오 ) */
    kpis: [],
  },
  about: {
    headerTitle: ABOUT_COPY.headerTitle,
    headerSubtitle: ABOUT_COPY.headerSubtitle,
    introNarrative:
      '제주에서 활동하는 디자이너 김소아입니다. 가구 브랜드 (주)더캐슬에서 3년 4개월, 아동복 브랜드 MOAMO에서 1년 2개월, 최근 (주) 인트로제주와 나는제주다(주)에서 웹·앱 프로모션과 홍보 영상을 만들며 — 모두 7년 0개월 동안 상세페이지, 이벤트 배너, 시즌 프로모션, 숏폼·홍보 영상을 실무에서 만들었습니다.',
    philosophyTitle: '보기 좋은 화면보다, 끝까지 읽히는 흐름을 먼저 봅니다.',
    philosophyText1:
      '상세페이지와 배너, 영상을 따로 만들면 톤이 어긋나기 쉽습니다. 광고에서 본 색과 상세페이지의 색이 다르면 고객은 그 사이에서 한 번 머물게 됩니다.',
    philosophyText2:
      '그래서 기획 단계에서 상품의 핵심 소구점과 시선이 머무는 지점을 먼저 정리하고, 배너·상세페이지·숏폼을 같은 톤으로 이어서 만듭니다.',
    philosophyText3:
      '일정은 시작 전에 확정하고, 그 안에서 마무리하는 것을 원칙으로 합니다. 진행 상황은 중간중간 공유해, 완성본을 처음 보는 일이 없게 합니다.',
    strengths: CAREER_STRENGTHS,
  },
  /* 서비스(견적) 섹션은 면접용 사이트에서 쓰지 않습니다. */
  services: [],
  contact: {
    headerTitle: CONTACT_COPY.title,
    headerSubtitle: CONTACT_COPY.subtitle,
    introDescription: CONTACT_COPY.intro,
    responsePledge: CONTACT_COPY.pledgeText,
  },
  faqs: INITIAL_FAQS,
};
