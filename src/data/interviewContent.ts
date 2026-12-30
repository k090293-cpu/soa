import { SiteMenuContent, AboutStrengthItem } from '../types';

/**
 * 회사 면접·채용용 포트폴리오 문구.
 *
 * [왜 코드에 두는가]
 *  사이트 본문 일부는 /api/content(관리자 저장본)에서 내려옵니다. 그 저장본에는
 *  외주·견적 시절의 문구가 남아 있어, 코드 기본값만 바꾸면 예전 문구가 그대로 덮어씁니다.
 *  그래서 면접용 문구를 여기에 한곳에 모아 두고,
 *   · 저장본이 예전 문구이면 이 값으로 바꿔서 보여 주고(=migrateLegacyMenuContent)
 *   · 이후 관리자가 고친 내용은 그대로 존중합니다.
 */

/**
 * 문구 마이그레이션 버전.
 *  · 저장본의 migrationVersion 이 이 값과 같거나 크면 아래 자동 치환을 아예 건너뜁니다.
 *  · 즉, 관리자가 화면에서 고쳐 저장한 문구는 다시 기본값으로 덮어쓰지 않습니다.
 *  · 기본 문구 자체를 바꿔서 모든 방문자에게 새로 보여야 할 때만 이 숫자를 올립니다.
 *  · 2026-12-22: 총경력 '7년 0개월'·최근 경력 2건 반영, 지나치게 강조된 AI 문구 정리 (2 → 3)
 *  · 2026-12-22(2): 메인 소개·About 소개문·툴에 AI 이미지·영상 제작 역량 다시 반영 (3 → 4)
 */
export const CONTENT_MIGRATION_VERSION = 4;

/** 외주·견적 사이트에서 쓰던 표현인지 판별 (이런 값은 면접용 문구로 교체합니다) */
export const isLegacyAgencyText = (value?: string): boolean =>
  !!value && /견적|외주|세금계산서|착수금|계약서|의뢰|프로젝트 문의|문의 접수/.test(value);

/** 상단 안내 배너 (외주 문구가 저장본에 남아 있으면 이 문구로 보여 줍니다) */
export const CAREER_BANNER = '채용·면접 포트폴리오 · 실무 7년 0개월 · 상세페이지 · 배너 · 숏폼';

/** 히어로(메인 첫 화면) 문구 */
export const HERO = {
  kicker: 'KIM SOA · VISUAL & VIDEO DESIGNER (시각·영상 디자이너)',
  headline: '상세페이지와 배너,\n숏폼까지 한 흐름으로 만드는 디자이너',
  subheadline:
    '가구 브랜드 (주)더캐슬에서 3년 4개월, 아동복 브랜드 MOAMO에서 1년 2개월, 최근 (주) 인트로제주와 나는제주다(주)에서 웹·앱 프로모션과 홍보 영상, AI 이미지·영상 제작까지 하며 — 실무 7년 0개월 동안 상세페이지, 이벤트 배너·팝업, 시즌 프로모션, 숏폼·홍보 영상을 직접 만들었습니다.\n상품의 소구점을 먼저 정리하고, 읽는 순서대로 정보를 배치합니다.',
  capabilities: [
    '01. DETAIL PAGE (상세페이지)',
    '02. EVENT BANNER (이벤트 배너)',
    '03. SHORT-FORM VIDEO (숏폼 영상)',
    '04. AI IMAGE & VIDEO (AI 이미지·영상)',
  ],
  trust: ['상세페이지·배너 실무 7년 0개월', '기획부터 디자인·영상 편집·AI 제작까지', '제주 기반 · 일정 먼저 확정'],
  ctaPrimary: '포트폴리오 보기',
  ctaSecondary: '경력·소개 보기',
  mediaTitle: 'DESIGNER SO.A PORTFOLIO',
  mediaEst: '2018 — 2026',
  mediaDesc:
    '가구·아동복 브랜드와 (주) 인트로제주, 나는제주다(주)의 사내 디자이너로 상세페이지, 이벤트 배너, 시즌 프로모션, 홍보·숏폼 영상과 AI 이미지·영상을 만들어 왔습니다.',
  mediaBadge: '상세페이지 · 배너 · 숏폼 · AI',
  mediaCta: '대표 작업물 보기',
};

/** 핵심 실무 역량 (기존 SERVICE 섹션을 대신합니다) */
export interface ExpertiseItem {
  number: string;
  englishTitle: string;
  title: string;
  tagline: string;
  points: string[];
}

export const EXPERTISE: ExpertiseItem[] = [
  {
    number: '01',
    englishTitle: 'DETAIL PAGE (상세페이지)',
    title: '상품 상세페이지',
    tagline: '상품의 소구점을 먼저 정리하고, 읽는 순서대로 정보를 배치합니다.',
    points: [
      '가구·아동복 브랜드 상세페이지 14건 직접 제작',
      '시즌 기획전·이벤트 랜딩 페이지 구성',
      '모바일에서도 끊기지 않는 세로형 레이아웃',
    ],
  },
  {
    number: '02',
    englishTitle: 'EVENT BANNER & POPUP (이벤트 배너·팝업)',
    title: '이벤트 배너 · 팝업',
    tagline: '행사 일정과 혜택이 한눈에 읽히도록 배너와 팝업을 세트로 만듭니다.',
    points: [
      '이벤트 배너·팝업 31건 제작',
      '시즌 세일·프로모션 키비주얼',
      '채널 규격별 이미지 사이즈 대응',
    ],
  },
  {
    number: '03',
    englishTitle: 'SHORT-FORM VIDEO (숏폼 영상)',
    title: '숏폼 영상',
    tagline: '기획과 편집을 직접 하며, 짧은 시간 안에 메시지가 남도록 만듭니다.',
    points: [
      '쇼츠·릴스 세로형 영상 21편 편집',
      '자막·컷편집·사운드 정리',
      '제품·매장 홍보 영상',
    ],
  },
  {
    number: '04',
    englishTitle: 'BRAND VIDEO & PROMOTION (브랜드 영상·프로모션)',
    title: '브랜드 홍보 영상 · 프로모션',
    tagline: '브랜드와 서비스를 알리는 홍보 영상과 웹·앱 프로모션을 기획·제작합니다. 필요할 때 AI 이미지·영상 작업을 병행합니다.',
    points: [
      '브랜드·서비스 홍보 영상 제작',
      '웹·앱 프로모션 및 이벤트 디자인',
      '필요 시 AI 이미지·영상 작업 병행',
    ],
  },
];

/**
 * AI 이미지·영상 작업 — 메인 화면의 참고 블록.
 *  · 기본은 직접 기획·디자인·편집하고, "필요할 때 병행하는 작업" 수준으로만 담담하게 적습니다.
 *  · 외주·견적·과장된 수치 없이 "어떻게 쓰는지"만 보여 줍니다.
 */
export const AI_PRODUCTION = {
  number: '05',
  eyebrow: 'TOOLS · WHEN NEEDED (필요 시 활용)',
  label: 'AI IMAGE & VIDEO (AI 이미지·영상, 필요 시)',
  title: '필요할 때 AI 이미지·영상 작업을 병행합니다',
  desc: '기본 작업은 직접 기획·디자인·편집합니다. 일정이나 콘셉트에 따라 필요할 때만 생성형 AI로 이미지·영상 시안을 만들어 보고, 최종 편집과 품질 확인은 직접 합니다.',
  steps: [
    {
      no: '01',
      en: 'REFERENCE & PROMPT (레퍼런스·프롬프트)',
      title: '레퍼런스 정리',
      desc: '콘셉트와 톤에 맞는 레퍼런스와 프롬프트를 정리해 방향을 잡습니다.',
    },
    {
      no: '02',
      en: 'IMAGE CANDIDATES (이미지 시안)',
      title: '이미지 시안',
      desc: '필요한 컷과 배경 이미지를 AI로 만들어 보고, 채택한 안은 직접 보정합니다.',
    },
    {
      no: '03',
      en: 'VIDEO CUTS (영상 컷)',
      title: '영상 컷 보충',
      desc: '촬영이 어렵거나 시간이 촉박한 컷을 AI 영상으로 보태고, 브랜드 톤에 맞게 다시 엮습니다.',
    },
    {
      no: '04',
      en: 'FINAL CRAFT (최종 편집·검수)',
      title: '최종 편집 · 검수',
      desc: '색보정과 디테일은 직접 마무리하고, 상세페이지·배너·숏폼 규격에 맞춰 최종 파일을 정리합니다.',
    },
  ],
  note: 'AI 이미지·영상 작업은 필요 시 병행하는 방식입니다. 최종 편집·검수는 직접 진행합니다.',
};

/** 업무 프로세스 (기획 → 디자인 → 제작 → 피드백) */
export interface ProcessPhase {
  step: string;
  englishTitle: string;
  title: string;
  duration: string;
  desc: string;
  details: string[];
}

export const WORK_PROCESS: ProcessPhase[] = [
  {
    step: '01',
    englishTitle: 'BRIEF & PLANNING (기획 정리)',
    title: '기획 정리',
    duration: '시작 전',
    desc: '상품의 소구점과 타깃, 채널, 일정을 먼저 확인하고 작업 범위를 정리합니다.',
    details: ['상품·행사 정보와 참고 자료 확인', '채널별 규격과 마감일 정리', '필요한 산출물 목록 확정'],
  },
  {
    step: '02',
    englishTitle: 'DESIGN (디자인 시안)',
    title: '디자인 시안',
    duration: '1차 시안',
    desc: '브랜드의 톤에 맞춰 레이아웃과 카피 초안을 잡고 먼저 공유드립니다.',
    details: [
      '레이아웃·카피 초안 작성',
      '컬러·타이포 기준 정리',
      '1차 시안 공유와 방향 확인',
      '1차 시안 수정·보완',
    ],
  },
  {
    step: '03',
    englishTitle: 'PRODUCTION (제작·편집)',
    title: '제작 · 편집',
    duration: '본 작업',
    desc: '확정된 방향으로 상세페이지, 배너 세트, 영상을 끝까지 만듭니다.',
    details: [
      '세로형 상세페이지 이미지 제작',
      '채널 규격별 배너·팝업 세트',
      '영상 컷편집·자막·사운드',
      '디테일과 마감 품질 점검',
    ],
  },
  {
    step: '04',
    englishTitle: 'FEEDBACK & DELIVERY (피드백·마감)',
    title: '피드백 · 마감',
    duration: '마감일',
    desc: '수정 사항을 반영하고 최종 파일을 정리해 약속한 일정 안에 마무리합니다.',
    details: ['수정 사항 반영', '최종 파일 정리와 전달', '마감 후 문구·이미지 수정 대응'],
  },
];

/** CONTACT(연락처) 문구 */
export const CONTACT_COPY = {
  kicker: 'CONTACT (연락처)',
  title: 'CONTACT.',
  subtitle: '채용·면접 연락처',
  intro:
    '채용·면접 관련 연락은 아래 이메일이나 전화로 주시면 확인 후 회신드립니다. 포트폴리오 파일이나 추가 작업물이 필요하시면 함께 말씀해 주세요.',
  pledgeTitle: '확인 후 회신드립니다',
  pledgeText: '평일 기준 1일 이내에 회신드립니다. 면접 일정은 서로 협의해 조정할 수 있습니다.',
  locationLabel: '거주지',
  locationValue: '제주특별자치도 제주시',
};

/** ABOUT(소개) 문구 */
export const ABOUT_COPY = {
  headerTitle: '디자이너 김소아',
  headerSubtitle: '상세페이지 · 이벤트 배너 · 숏폼 · AI 콘텐츠를 만드는 디자이너',
};

/** ABOUT 소개문 기본값 — 홈 ABOUT 과 ABOUT 페이지가 함께 씁니다 */
export const ABOUT_INTRO =
  '제주에서 활동하는 디자이너 김소아입니다. 가구 브랜드 (주)더캐슬에서 3년 4개월, 아동복 브랜드 MOAMO에서 1년 2개월, 최근 (주) 인트로제주와 나는제주다(주)에서 웹·앱 프로모션과 홍보 영상을 만들며 — 모두 7년 0개월 동안 상세페이지, 이벤트 배너, 시즌 프로모션, 숏폼·홍보 영상을 실무에서 만들었습니다. AI 이미지 생성과 AI 영상 제작도 실무에서 함께하고 있습니다.';

/** ABOUT 페이지의 6가지 실무 역량 */
export const CAREER_STRENGTHS: AboutStrengthItem[] = [
  {
    id: 'str-1',
    number: '01',
    title: '상세페이지 기획·디자인',
    desc: '상품의 소구점을 정리하고 읽는 순서대로 정보를 배치하는 상세페이지를 만듭니다. 가구·아동복 브랜드에서 14건을 직접 제작했습니다.',
  },
  {
    id: 'str-2',
    number: '02',
    title: '이벤트 배너·팝업',
    desc: '시즌 세일과 기획전에 맞춰 배너와 팝업을 세트로 만들었습니다. 31건의 이벤트 이미지를 제작하며 채널별 규격을 맞춰 왔습니다.',
  },
  {
    id: 'str-3',
    number: '03',
    title: '시즌 프로모션',
    desc: '브랜드의 시즌 컨셉에 맞춰 키비주얼과 프로모션 페이지를 구성했습니다. 행사 일정과 혜택이 한눈에 읽히도록 정리합니다.',
  },
  {
    id: 'str-4',
    number: '04',
    title: '숏폼 영상 편집',
    desc: '쇼츠·릴스용 세로형 영상을 기획하고 컷편집·자막·사운드까지 직접 마무리했습니다. 채널에 올린 영상은 21편입니다.',
  },
  {
    id: 'str-5',
    number: '05',
    title: '톤앤매너 유지',
    desc: '배너·상세페이지·영상의 컬러와 타이포, 사진 톤을 같은 기준으로 맞춰 채널이 달라도 같은 브랜드로 읽히게 합니다.',
  },
  {
    id: 'str-6',
    number: '06',
    title: '일정과 협업',
    desc: '시작 전에 마감일을 확정하고 진행 상황을 중간중간 공유합니다. 마케팅·영업 담당자와 일정을 조율하며 작업을 마무리해 왔습니다.',
  },
];

/** 예전(외주용) 기본 역량 제목 — 저장본에 이 제목이 남아 있으면 면접용 역량으로 교체합니다 */
const LEGACY_STRENGTH_TITLES = [
  '고전환 웹디자인 & 상세페이지',
  '숏폼 영상 & 감각적 모션 그래픽',
  '웹 + 영상 비주얼 일체화 (Synergy)',
  '기획부터 제작까지 원스톱 디렉팅',
];

/**
 * 2026-12-22 경력·AI 문구 동기화.
 *  · 총경력이 '6년 2개월' → '7년 0개월' 로 바뀌었습니다. 저장본(textOverrides)에 남아 있던
 *    옛 경력 표기만 새 값으로 바꿉니다.
 *  · 지나치게 강조하던 옛 AI 문구(hero.trust.1 · ai.* · expertise.item.3.* · 프로세스 AI 항목)는
 *    덮어쓴 값을 걷어내 새 기본 문구('필요 시 AI 이미지·영상 작업' 수준)가 보이게 합니다.
 *  · 규칙에 정확히 걸리는 값만 바꾸고, 관리자가 다르게 쓴 문구는 그대로 둡니다.
 */
const LEGACY_CAREER_PATTERN = /6년\s*2개월/g;
const AI_EMPHASIS_PATTERN = /생성형\s*AI|\bAI\b/;

const syncCareerAndAiOverrides = (
  overrides: Record<string, string> | undefined
): Record<string, string> | undefined => {
  if (!overrides) return overrides;

  const next: Record<string, string> = {};
  let changed = false;

  for (const [key, raw] of Object.entries(overrides)) {
    if (typeof raw !== 'string') continue;

    // 예전 "AI 제작 역량" 블록의 덮어쓴 값은 새 기본 문구(필요 시 병행 수준)로 돌립니다.
    if (key.startsWith('ai.') || key.startsWith('expertise.item.3.')) {
      changed = true;
      continue;
    }

    const isAiToneKey = key === 'hero.trust.1' || /^process\.item\.\d+\.detail\.\d+$/.test(key);
    if (isAiToneKey && AI_EMPHASIS_PATTERN.test(raw)) {
      changed = true;
      continue;
    }

    let value = raw.replace(LEGACY_CAREER_PATTERN, '7년 0개월');
    if (key === 'aboutPage.stat.1.value' && value === '5개사') value = '7개사';

    if (value !== raw) changed = true;
    next[key] = value;
  }

  return changed ? next : overrides;
};

/**
 * 관리자 저장본(/api/content)에 남아 있는 외주용 문구를 면접용 문구로 바꿔 줍니다.
 *  · 알려진 예전 문구만 교체하고, 그 밖의 값(관리자가 쓴 실제 경력 글 등)은 건드리지 않습니다.
 *  · KPI(작업물 개수)는 메인 화면에서 쓰지 않으므로 항상 비웁니다.
 */
export const migrateLegacyMenuContent = (content: SiteMenuContent): SiteMenuContent => {
  /*
   * 이미 한 번 정리된 저장본이면 아무것도 건드리지 않습니다.
   * 관리자가 화면에서 고친 문구(빈 값으로 지운 문구 포함)를 기본값으로 되돌리지 않기 위한 장치입니다.
   */
  if ((content.migrationVersion ?? 0) >= CONTENT_MIGRATION_VERSION) return content;

  const home = content.home || ({} as SiteMenuContent['home']);
  const about = content.about || ({} as SiteMenuContent['about']);
  const contact = content.contact || ({} as SiteMenuContent['contact']);

  const nextHome = {
    ...home,
    // 작업물 개수 KPI 는 더 이상 홈에 올리지 않습니다.
    kpis: [],
    heroKicker:
      !home.heroKicker ||
      /STUDIO|AGENCY/i.test(home.heroKicker) ||
      /DESIGNER KIM SOA \/ PORTFOLIO/i.test(home.heroKicker)
        ? HERO.kicker
        : home.heroKicker,
    heroHeadline:
      !home.heroHeadline || /DESIGN THAT MAKES AN IMPACT/i.test(home.heroHeadline)
        ? HERO.headline
        : home.heroHeadline,
    heroSubheadline:
      !home.heroSubheadline ||
      isLegacyAgencyText(home.heroSubheadline) ||
      /올인원 디자인 솔루션|브랜드의 가치를 시각적으로|브랜드가 전달하고자 하는 메시지를 이해하고|목적에 맞는 시각적 결과물로 구현하는/.test(home.heroSubheadline)
        ? HERO.subheadline
        : home.heroSubheadline,
    capabilities:
      home.capabilities && home.capabilities.length > 0
        ? home.capabilities.some((cap) => /(^|[^A-Za-z])AI([^A-Za-z]|$)/i.test(cap))
          ? home.capabilities
          : [...home.capabilities, HERO.capabilities[HERO.capabilities.length - 1]]
        : HERO.capabilities,
  };

  const legacyStrengths =
    !about.strengths ||
    about.strengths.length === 0 ||
    about.strengths.some((s) => LEGACY_STRENGTH_TITLES.includes(s.title));

  const nextAbout = {
    ...about,
    headerTitle:
      !about.headerTitle || /DESIGN THAT MAKES AN IMPACT/i.test(about.headerTitle)
        ? ABOUT_COPY.headerTitle
        : about.headerTitle,
    headerSubtitle:
      !about.headerSubtitle ||
      /디자이너 S?O\.?A 소개|브랜드의 가치를 시각화하는 디자이너/.test(about.headerSubtitle)
        ? ABOUT_COPY.headerSubtitle
        : about.headerSubtitle,
    introNarrative:
      !about.introNarrative ||
      isLegacyAgencyText(about.introNarrative) ||
      /브랜드가 전달하고자 하는 메시지를 이해하고|생성형 AI를 실무에 접목해|AI 영상 콘텐츠 등 다양한 디자인 업무를 경험/.test(about.introNarrative)
        ? ABOUT_INTRO
        : about.introNarrative,
    strengths: legacyStrengths ? CAREER_STRENGTHS : about.strengths,
  };

  const nextContact = {
    ...contact,
    headerTitle:
      !contact.headerTitle ||
      /INQUIRY|CONSULTATION/i.test(contact.headerTitle) ||
      isLegacyAgencyText(contact.headerTitle)
        ? CONTACT_COPY.title
        : contact.headerTitle,
    headerSubtitle:
      !contact.headerSubtitle ||
      /맞춤|견적/.test(contact.headerSubtitle) ||
      isLegacyAgencyText(contact.headerSubtitle)
        ? CONTACT_COPY.subtitle
        : contact.headerSubtitle,
    introDescription:
      !contact.introDescription ||
      /2시간|맞춤 견적|영업일 기준/.test(contact.introDescription) ||
      isLegacyAgencyText(contact.introDescription)
        ? CONTACT_COPY.intro
        : contact.introDescription,
    responsePledge:
      !contact.responsePledge ||
      /급한 일정|문의 내용에|첨수 일정/.test(contact.responsePledge) ||
      isLegacyAgencyText(contact.responsePledge)
        ? CONTACT_COPY.pledgeText
        : contact.responsePledge,
  };

  return {
    ...content,
    home: nextHome,
    about: nextAbout,
    contact: nextContact,
    textOverrides: syncCareerAndAiOverrides(content.textOverrides),
    migrationVersion: CONTENT_MIGRATION_VERSION,
  };
};
