/**
 * 포트폴리오에 쓰는 실제 경력·학력·툴 정보.
 *
 * 홈의 About 요약과 ABOUT 페이지가 같은 값을 쓰도록 한곳에 모았습니다.
 * (경력표 기준 · 총 7년 0개월 — 2026년 12월 기준)
 *  · 2026.12.22 이력서 갱신: 최근 재직 2건을 더했습니다. 회사명을 포함해 표기하며 연봉·인성검사·성별/나이 등은 넣지 않습니다.
 */

export interface CareerItem {
  period: string;
  duration: string;
  company: string;
  role: string;
  desc: string;
}

export interface CareerEarlierItem {
  period: string;
  duration: string;
  company: string;
  role: string;
  desc?: string;
}

export const CAREER_PRIMARY: CareerItem[] = [
  {
    period: '2026.07 — 재직중',
    duration: '재직중',
    company: '나는제주다(주)',
    role: '디자인팀 대리 · 시각디자이너',
    desc: 'AI 기반 영상 콘텐츠 기획 및 제작과 AI 이미지 생성, 영상 촬영·편집을 맡고 있습니다. 브랜드·서비스 홍보 영상과 웹 디자인(제품 상세페이지·배너·팝업), 웹·앱 프로모션 및 이벤트 디자인, 온라인 마케팅 콘텐츠, SNS 콘텐츠·쇼츠 영상을 제작합니다.',
  },
  {
    period: '2026.04 — 2026.07',
    duration: '4개월',
    company: '(주) 인트로제주',
    role: '사원 · 시각디자이너',
    desc: '웹 디자인(배너·팝업)과 웹·앱 프로모션 및 이벤트 디자인, 온라인 마케팅 콘텐츠 제작을 맡았습니다. 브랜드·서비스 홍보 영상과 SNS 콘텐츠·쇼츠 영상 제작, AI 기반 영상·이미지 제작에도 참여했습니다.',
  },
  {
    period: '2022.08 — 2025.11',
    duration: '3년 4개월',
    company: '(주)더캐슬',
    role: '디자인팀 사원',
    desc: '자사 쇼핑몰 및 브랜드 사이트 웹디자인을 총괄했습니다. 메인·이벤트·상세페이지·배너·팝업 등 다양한 프로모션 디자인을 기획·제작하고, 브랜드 톤앤매너에 맞춘 디자인 가이드라인 수립과 운영 효율성을 고려한 웹디자인 관리·유지보수를 맡았습니다. 광고용 영상과 SNS용 쇼츠 콘텐츠 기획·촬영·편집도 직접 했습니다.',
  },
  {
    period: '2020.09 — 2021.10',
    duration: '1년 2개월',
    company: 'MOAMO',
    role: '웹디자인팀 사원',
    desc: '상품 상세페이지·배너·홍보팝업 디자인과 기초적인 웹 퍼블리싱을 맡았습니다. 오픈마켓·키디키디·네이버 스토어 작업과 엑셀 정리, 담당 사이트 업로드, 사진 촬영 보조를 함께 했습니다.',
  },
];

export const CAREER_EARLIER: CareerEarlierItem[] = [
  {
    period: '2019.05 — 2019.12',
    duration: '8개월',
    company: 'B.H.TEX',
    role: '웹디자이너 사원',
    desc: '상품 촬영·상세페이지·배너·홍보팝업·간단한 영상 디자인을 맡고, 오픈마켓·블로그·SNS·엑셀 정리, 담당 사이트 업로드, 간단한 HTML 수정과 기본 MD 업무를 함께 했습니다.',
  },
  {
    period: '2018.08 — 2019.04',
    duration: '9개월',
    company: '이안워크스컴퍼니',
    role: '웹디자인팀 사원',
    desc: '상품 촬영·상세페이지·배너·홍보팝업 디자인과 오픈마켓 엑셀 정리, 담당 사이트 업로드를 맡았습니다.',
  },
  {
    period: '2018.04 — 2018.06',
    duration: '3개월',
    company: '원일',
    role: '웹디자이너',
  },
];

export const EDUCATION = [
  {
    period: '2015.03 — 2016.02',
    school: '동아방송예술대학교',
    major: '방송연예계열 예능 전공 중퇴',
  },
  {
    period: '2012.03 — 2014.02',
    school: '용인송담대학교',
    major: '시각디자인과 졸업',
  },
  {
    period: '2012',
    school: '경인여자고등학교',
    major: '졸업',
  },
];

/** 자격증 */
export const CERTIFICATES = [
  { period: '2018.04', name: '2종보통운전면허', issuer: '경찰청' },
];

/** 수상 · 교육 */
export const AWARDS_TRAINING = [
  {
    period: '2018',
    title: '그래픽디자인 실무 양성과정',
    detail: '대성직업전문학교 · 취업성공패키지',
  },
  {
    period: '2012',
    title: '용인송담대학교 석담제 사진전',
    detail: '사진 및 비디오 입선',
  },
];

/** 실제로 쓰는 툴 — 3D(Cinema 4D)는 사용하지 않아 제외 */
export const TOOLS = [
  { name: 'Photoshop', level: 'IMAGE (이미지)', role: '제품 컷 보정·합성 & 상세페이지 이미지', desc: '제품 컷 보정·합성, 상세페이지 이미지 제작' },
  { name: 'Illustrator', level: 'VECTOR (벡터)', role: '배너·팝업 벡터 그래픽 & 타이포그래피', desc: '배너·팝업 벡터 그래픽, 로고·타이포그래피' },
  { name: 'Premiere Pro', level: 'VIDEO (영상)', role: '쇼츠·릴스 세로형 컷편집', desc: '쇼츠·릴스 세로형 컷편집, 자막과 사운드 정리' },
  { name: 'After Effects', level: 'MOTION (모션)', role: '모션 그래픽 & 키네틱 타이포', desc: '모션 그래픽, 키네틱 타이포그래피, GIF 배너' },
  { name: 'Figma', level: 'LAYOUT (레이아웃)', role: '상세페이지 레이아웃 & 시안 공유', desc: '상세페이지 레이아웃 설계, 시안 공유와 피드백' },
  { name: 'Cafe24', level: 'PLATFORM (플랫폼)', role: '쇼핑몰 운영·관리', desc: '쇼핑몰 상품 등록·관리와 배너·상세페이지 반영' },
  { name: '스마트스토어', level: 'PLATFORM (플랫폼)', role: '스토어 상품 등록·운영', desc: '스마트스토어 상품 등록·관리와 프로모션 운영' },
  { name: 'AI 이미지 생성', level: 'AI', role: '생성형 AI 기반 이미지·비주얼 시안 제작', desc: '생성형 AI 기반 이미지·비주얼 시안 제작, 제품·배경 컷 보완' },
  { name: 'AI 영상 제작', level: 'AI', role: '생성형 AI 기반 홍보·숏폼 영상 제작', desc: '생성형 AI 기반 홍보·숏폼 영상 제작, 장면·컷 보충' },
  { name: 'ChatGPT · 프롬프트', level: 'AI', role: '프롬프트 기획 및 카피·아이디어 초안', desc: '프롬프트 기획 및 카피·아이디어 초안, 콘텐츠 구성 정리' },
];

/** 총 실무 경력 (경력표 합계) */
export const TOTAL_CAREER = '7년 0개월';

/** 홈 히어로 하단 메타 바 — 이름 · 경력 · 주요 분야 · 거주지 */
export const HERO_FACTS = [
  { label: 'NAME (이름)', value: '김소아', sub: 'KIM SOA' },
  { label: 'EXPERIENCE (경력)', value: TOTAL_CAREER, sub: 'SINCE 2018' },
  { label: 'FIELDS (분야)', value: '상세페이지 · 배너 · 숏폼 · AI', sub: 'DETAIL / PROMOTION / VIDEO / AI' },
  { label: 'BASE (거주지)', value: '제주시', sub: 'JEJU, KR' },
];
