/**
 * 포트폴리오에 쓰는 실제 경력·학력·툴 정보.
 *
 * 홈의 About 요약과 ABOUT 페이지가 같은 값을 쓰도록 한곳에 모았습니다.
 * (크리에이터링크 소개 페이지의 경력표 기준 · 총 6년 5개월)
 */

export interface CareerItem {
  period: string;
  duration: string;
  company: string;
  role: string;
  desc: string;
}

export const CAREER_PRIMARY: CareerItem[] = [
  {
    period: '2022.05 — 2025.11',
    duration: '3년 7개월',
    company: '(주)더캐슬',
    role: '디자인 · 웹/콘텐츠',
    desc: '가구 브랜드 유캐슬·유씨엠에서 상세페이지, 이벤트 배너·팝업, 시즌 프로모션 페이지, 쇼츠 영상을 만들었습니다. 포트폴리오의 가구 상세페이지 13건과 프로모션 배너 대부분이 이 시기 작업입니다.',
  },
  {
    period: '2020.09 — 2021.10',
    duration: '1년 2개월',
    company: 'MOAMO',
    role: '디자인 · 콘텐츠 제작',
    desc: '아동복 브랜드 MOAMO에서 시즌 프로모션 배너, 룩북, 앱 이벤트 이미지를 제작했습니다. 데님 룩북과 하트 플리스·아이스크림 트랙수트 프로모션이 이때 작업입니다.',
  },
];

export const CAREER_EARLIER = [
  { period: '2019.05 — 2019.12', duration: '8개월', company: 'B.H.TEX' },
  { period: '2018.08 — 2019.04', duration: '9개월', company: '이안워크스컴퍼니' },
  { period: '2018.04 — 2018.06', duration: '3개월', company: '원일' },
];

export const EDUCATION = [
  {
    period: '2012.03 — 2014.02',
    school: '용인송담대학교',
    major: '시각디자인과 졸업',
  },
  {
    period: '2012',
    school: '경인여자고등학교',
    major: '시각디자인 전공 졸업',
  },
];

/** 실제로 쓰는 툴만 — 3D(Cinema 4D)는 사용하지 않아 제외 */
export const TOOLS = [
  { name: 'Photoshop', level: 'IMAGE', role: '제품 컷 보정·합성 & 상세페이지 이미지', desc: '제품 컷 보정·합성, 상세페이지 이미지 제작' },
  { name: 'Illustrator', level: 'VECTOR', role: '배너·팝업 벡터 그래픽 & 타이포그래피', desc: '배너·팝업 벡터 그래픽, 로고·타이포그래피' },
  { name: 'Premiere Pro', level: 'VIDEO', role: '쇼츠·릴스 세로형 컷편집', desc: '쇼츠·릴스 세로형 컷편집, 자막과 사운드 정리' },
  { name: 'After Effects', level: 'MOTION', role: '모션 그래픽 & 키네틱 타이포', desc: '모션 그래픽, 키네틱 타이포그래피, GIF 배너' },
  { name: 'Figma', level: 'LAYOUT', role: '상세페이지 레이아웃 & 시안 공유', desc: '상세페이지 레이아웃 설계, 시안 공유와 피드백' },
  { name: 'ChatGPT', level: 'AI', role: '프롬프트·AI 이미지·카피 초안', desc: '프롬프트 작성, AI 이미지·카피 초안 작업' },
  {
    name: 'Generative AI',
    level: 'AI',
    role: '생성형 AI 이미지·영상 시안 제작',
    desc: '생성형 AI로 이미지·영상 시안과 모션 에셋 제작',
  },
];

/** 홈 히어로 하단 메타 바 — 이름 · 경력 · 주요 분야 · 거주지 */
export const HERO_FACTS = [
  { label: 'NAME', value: '김소아', sub: 'KIM SOA' },
  { label: 'EXPERIENCE', value: '6년 5개월', sub: 'SINCE 2018' },
  { label: 'FIELDS', value: '상세페이지 · 배너 · 숏폼 · AI', sub: 'DETAIL / PROMOTION / VIDEO / AI' },
  { label: 'BASE', value: '제주시', sub: 'JEJU, KR' },
];
