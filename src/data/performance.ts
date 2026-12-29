/**
 * 채널 운영 성과 데이터 — 포트폴리오 PERFORMANCE 섹션.
 *  · 모든 수치는 소아 님이 전달한 원문 그대로이며 임의 추정·과장 없이 옮겼습니다.
 *  · 기준일: 유튜브 2026.12.26 / 인스타그램 2026.12.29
 *  · 유튜브 3개 채널(나는제주다 · 아이탐라TV · 더득TV)은 모두 광고 없이 운영했습니다.
 */

export interface PerformanceStat {
  label: string;
  prefix?: string;
  value: string;
  unit?: string;
  sub?: string;
}

export interface PerformanceRow {
  label: string;
  value: string;
  delta?: string;
}

export interface PerformanceRowGroup {
  label: string;
  rows: PerformanceRow[];
}

export interface PerformanceHighlight {
  title: string;
  value: string;
}

export interface PerformanceSummary {
  period: string;
  periodNotes: string[];
  content: string;
  contentNotes: string[];
  scale: string;
  scaleNotes?: string[];
  views: string;
  viewsNotes: string[];
  metrics: string[];
}

export interface PerformanceChannel {
  id: string;
  no: string;
  /** 대표 이름 (나는제주다 · 아이탐라 · 더득 · 인트로제주) */
  name: string;
  /** 실제 채널명 (나는제주다 · 아이탐라TV · 더득TV · @introjeju) */
  channelName: string;
  platform: 'YouTube' | 'Instagram';
  kind: string;
  periodLine: string;
  adFree: boolean;
  summary: PerformanceSummary;
  stats: PerformanceStat[];
  rowGroups: PerformanceRowGroup[];
  highlightLabel?: string;
  highlights?: PerformanceHighlight[];
  footnote?: string;
}

export const PERFORMANCE_BASIS = {
  youtube: '2026.12.26',
  instagram: '2026.12.29',
  adFreeLabel: '광고 없이 운영',
  adFreeNote: '유튜브 3개 채널 모두 광고 없이 운영',
};

export const PERFORMANCE_CHANNELS: PerformanceChannel[] = [
  {
    id: 'nanejejuda',
    no: '01',
    name: '나는제주다',
    channelName: '나는제주다',
    platform: 'YouTube',
    kind: '유튜브 채널 운영',
    periodLine: '2026.07.20부터 업로드 담당',
    adFree: true,
    summary: {
      period: '2026.07.20 ~',
      periodNotes: ['업로드 담당', '광고 없이 운영'],
      content: '공개 영상 133편',
      contentNotes: ['일반 17 · Shorts 116', '담당 기간 64편'],
      scale: '구독자 554명',
      views: '누적 조회수 76,133회',
      viewsNotes: ['스튜디오 기준 115,218회', '담당 기간 29,950회'],
      metrics: [
        '평균 조회율 61.45%',
        '평균 시청 지속 6분 7초',
        '좋아요 1,407 · 시청 시간 4,085.6시간',
      ],
    },
    stats: [
      { label: '공개 영상', value: '133', unit: '편', sub: '일반 17 · Shorts 116' },
      { label: '구독자', value: '554', unit: '명' },
      { label: '누적 조회수', value: '76,133', unit: '회' },
    ],
    rowGroups: [
      {
        label: '담당 기간',
        rows: [
          { label: '담당 기간 공개 영상', value: '64편' },
          { label: '담당 기간 조회수', value: '29,950회' },
        ],
      },
      {
        label: 'YouTube 스튜디오 분석',
        rows: [
          { label: '스튜디오 기준 누적 조회수', value: '115,218회' },
          { label: '시청 시간', value: '4,085.6시간' },
          { label: '좋아요', value: '1,407개' },
          { label: '평균 조회율', value: '61.45%' },
          { label: '평균 시청 지속 시간', value: '6분 7초' },
        ],
      },
    ],
  },
  {
    id: 'aitamla',
    no: '02',
    name: '아이탐라',
    channelName: '아이탐라TV',
    platform: 'YouTube',
    kind: '유튜브 아이탐라TV 운영',
    periodLine: '2026.10 개설',
    adFree: true,
    summary: {
      period: '2026.10 개설',
      periodNotes: ['광고 없이 운영'],
      content: '공개 영상 23편',
      contentNotes: [],
      scale: '구독자 9명',
      views: '누적 조회수 3,584회',
      viewsNotes: ['최고 조회 954회'],
      metrics: ['노출 3,723회 · 클릭률 3.44%', '월평균 조회수 11월 129회 → 12월 206회 (+60%)'],
    },
    stats: [
      { label: '공개 영상', value: '23', unit: '편' },
      { label: '구독자', value: '9', unit: '명' },
      { label: '누적 조회수', value: '3,584', unit: '회' },
    ],
    rowGroups: [
      {
        label: 'YouTube 스튜디오 분석',
        rows: [
          { label: '노출', value: '3,723회' },
          { label: '클릭률', value: '3.44%' },
          { label: '월평균 조회수', value: '11월 129회 → 12월 206회', delta: '+60%' },
        ],
      },
    ],
    highlightLabel: '최고 조회 영상',
    highlights: [{ title: '“알바가 갑자기 그만뒀다… 사장님은 또 혼자입니다”', value: '954회' }],
  },
  {
    id: 'deodeuk',
    no: '03',
    name: '더득',
    channelName: '더득TV',
    platform: 'YouTube',
    kind: '유튜브 더득TV 운영',
    periodLine: '2026.10 개설',
    adFree: true,
    summary: {
      period: '2026.10 개설',
      periodNotes: ['광고 없이 운영'],
      content: '공개 영상 27편',
      contentNotes: [],
      scale: '구독자 11명',
      views: '누적 조회수 3,418회',
      viewsNotes: ['최고 조회 732회'],
      metrics: ['노출 5,928회 · 클릭률 2.33%', '월평균 조회수 11월 123회 → 12월 153회'],
    },
    stats: [
      { label: '공개 영상', value: '27', unit: '편' },
      { label: '구독자', value: '11', unit: '명' },
      { label: '누적 조회수', value: '3,418', unit: '회' },
    ],
    rowGroups: [
      {
        label: 'YouTube 스튜디오 분석',
        rows: [
          { label: '노출', value: '5,928회' },
          { label: '클릭률', value: '2.33%' },
          { label: '월평균 조회수', value: '11월 123회 → 12월 153회' },
        ],
      },
    ],
    highlightLabel: '최고 조회 영상',
    highlights: [{ title: '“손님 없는 식당 사장님에게 무료광고를 알려줬더니?!”', value: '732회' }],
  },
  {
    id: 'introjeju',
    no: '04',
    name: '인트로제주',
    channelName: '@introjeju',
    platform: 'Instagram',
    kind: '인스타그램(@introjeju) 릴스 운영',
    periodLine: '2026.04 — 07.06 · 3개월',
    adFree: false,
    summary: {
      period: '2026.04 — 07.06',
      periodNotes: ['3개월', '@introjeju 릴스'],
      content: '릴스 61편',
      contentNotes: ['제작·업로드'],
      scale: '팔로워 4.7만',
      views: '3개월 누적 약 627만 회',
      viewsNotes: ['편당 평균 10.3만 회', '최고 65.2만 회'],
      metrics: ['10만 회 이상 조회된 릴스 22편', '업체·장소 광고·홍보 효과 동반'],
    },
    stats: [
      { label: '릴스', value: '61', unit: '편', sub: '제작·업로드' },
      { label: '팔로워', value: '4.7만' },
      { label: '누적 조회수', value: '627만', unit: '회', prefix: '약', sub: '3개월간' },
    ],
    rowGroups: [
      {
        label: '릴스 성과',
        rows: [
          { label: '편당 평균 조회수', value: '10.3만 회' },
          { label: '최고 조회수', value: '65.2만 회' },
          { label: '10만 회 이상 조회된 릴스', value: '22편' },
        ],
      },
    ],
    highlightLabel: '대표 릴스',
    highlights: [
      { title: '이춘옥원조고등어쌈밥', value: '65.2만 회' },
      { title: '함덕 바다뷰 맛집', value: '40.3만 회' },
    ],
    footnote: '조회수뿐 아니라 업체·장소의 광고·홍보 효과도 함께 있었습니다.',
  },
];
