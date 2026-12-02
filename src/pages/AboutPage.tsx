import React from 'react';
import { useStudio } from '../context/StudioContext';
import { ArrowUpRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigateTo, menuContent } = useStudio();
  const aboutData = menuContent.about;

  /* 실제 경력 — 크리에이터링크 소개 페이지의 경력표 그대로 (총 6년 5개월) */
  const careerMilestones = [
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

  const earlierCareer = [
    { period: '2019.05 — 2019.12', duration: '8개월', company: 'B.H.TEX' },
    { period: '2018.08 — 2019.04', duration: '9개월', company: '이안워크스컴퍼니' },
    { period: '2018.04 — 2018.06', duration: '3개월', company: '원일' },
  ];

  const education = [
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

  const coreStrengths = (aboutData.strengths && aboutData.strengths.length > 0)
    ? aboutData.strengths
    : [];

  /* 실제로 쓰는 툴만 — 3D(Cinema 4D)는 사용하지 않아 제외 */
  const toolMatrix = [
    { name: 'Photoshop', level: 'IMAGE', desc: '제품 컷 보정·합성, 상세페이지 이미지 제작' },
    { name: 'Illustrator', level: 'VECTOR', desc: '배너·팝업 벡터 그래픽, 로고·타이포그래피' },
    { name: 'Premiere Pro', level: 'VIDEO', desc: '쇼츠·릴스 세로형 컷편집, 자막과 사운드 정리' },
    { name: 'After Effects', level: 'MOTION', desc: '모션 그래픽, 키네틱 타이포그래피, GIF 배너' },
    { name: 'Figma', level: 'LAYOUT', desc: '상세페이지 레이아웃 설계, 시안 공유와 피드백' },
    { name: 'ChatGPT', level: 'AI', desc: '프롬프트 작성, AI 이미지·카피 초안 작업' },
  ];

  return (
    <div className="py-12 md:py-20 animate-in fade-in duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Breadcrumb & Page Header */}
        <div className="space-y-4 max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400">
            <button onClick={() => navigateTo('home')} className="hover:text-white transition-colors cursor-pointer">
              HOME
            </button>
            <span className="text-zinc-600">/</span>
            <span className="text-blue-400">ABOUT ME</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1] whitespace-pre-line">
            {aboutData.headerTitle}
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal pt-2 whitespace-pre-line">
            {aboutData.introNarrative}
          </p>
        </div>

        {/* Narrative & Studio Philosophy Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-t border-zinc-850 pt-16">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>PHILOSOPHY & VISION</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight whitespace-pre-line">
              {aboutData.philosophyTitle}
            </h2>

            <div className="space-y-4 text-sm text-zinc-400 leading-relaxed whitespace-pre-line">
              <p>{aboutData.philosophyText1}</p>
              <p>{aboutData.philosophyText2}</p>
              <p>{aboutData.philosophyText3}</p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="font-bold text-white text-base font-display">6년 5개월</div>
                <div className="text-zinc-400 text-xs mt-0.5">브랜드 사내 디자인 실무</div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="font-bold text-blue-400 text-base font-display">45건</div>
                <div className="text-zinc-400 text-xs mt-0.5">상세페이지·배너 포트폴리오</div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="font-bold text-white text-base font-display">5개사</div>
                <div className="text-zinc-400 text-xs mt-0.5">거쳐온 브랜드 사내 디자인</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 p-2 shadow-2xl">
              <img
                src="/images/hero_design_showcase_1794358690838.jpg"
                alt="SO.A Design Studio"
                className="w-full h-auto rounded-xl object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-4 space-y-1">
                <div className="text-xs font-bold text-white">SO.A CREATIVE WORKSPACE</div>
                <div className="text-[11px] text-zinc-500">기획과 디자인, 모션 영상이 유기적으로 완성되는 크리에이티브 랩</div>
              </div>
            </div>
          </div>
        </div>

        {/* Career & Experience Timeline */}
        <div className="space-y-8 border-t border-zinc-850 pt-16">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>EXPERIENCE ROADMAP</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">실무 경력 6년 5개월</h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              가구와 아동복 브랜드의 사내 디자이너로 일하며 상세페이지·프로모션 배너·숏폼 영상을 직접 만들어 왔습니다.
            </p>
          </div>

          <div className="space-y-4">
            {careerMilestones.map((item, idx) => (
              <div
                key={idx}
                className="p-6 md:p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-6"
              >
                <div className="md:w-1/4 space-y-1 shrink-0">
                  <span className="font-mono text-xs font-bold text-blue-400 block">{item.period}</span>
                  <strong className="text-sm font-bold text-white block">{item.company}</strong>
                  <span className="text-xs text-zinc-400 block">{item.role}</span>
                  <span className="inline-block mt-1 text-[11px] font-mono text-zinc-500 border border-zinc-800 rounded px-1.5 py-0.5">
                    {item.duration}
                  </span>
                </div>
                <div className="md:w-3/4">
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 이전 경력 — 기간·회사만 간단히 */}
          <div className="rounded-2xl bg-zinc-950 border border-zinc-800/80 overflow-hidden">
            <div className="px-5 md:px-6 py-3 border-b border-zinc-800/80 text-[11px] font-bold text-zinc-400 tracking-wider">
              이전 경력
            </div>
            <ul className="divide-y divide-zinc-800/60">
              {earlierCareer.map((item) => (
                <li
                  key={item.company}
                  className="px-5 md:px-6 py-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
                >
                  <span className="font-mono text-zinc-400 w-[150px] shrink-0">{item.period}</span>
                  <span className="font-semibold text-zinc-200 flex-1 min-w-[120px]">{item.company}</span>
                  <span className="font-mono text-[11px] text-zinc-500">{item.duration}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 학력 */}
          <div className="rounded-2xl bg-zinc-950 border border-zinc-800/80 overflow-hidden">
            <div className="px-5 md:px-6 py-3 border-b border-zinc-800/80 text-[11px] font-bold text-zinc-400 tracking-wider">
              학력
            </div>
            <ul className="divide-y divide-zinc-800/60">
              {education.map((item) => (
                <li
                  key={item.school}
                  className="px-5 md:px-6 py-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
                >
                  <span className="font-mono text-zinc-400 w-[150px] shrink-0">{item.period}</span>
                  <span className="font-semibold text-zinc-200 flex-1 min-w-[120px]">{item.school}</span>
                  <span className="text-[11px] text-zinc-500">{item.major}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 6 Core Strengths Grid */}
        <div className="space-y-8 border-t border-zinc-850 pt-16">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">SO.A만의 6가지 실무 경쟁력</h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              클라이언트가 믿고 맡길 수 있는 확실한 이유를 제공합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreStrengths.map((item, idx) => (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-3"
              >
                <span className="font-mono text-xs font-bold text-blue-400 block">
                  {item.number}.
                </span>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Specialized Software Matrix */}
        <div className="space-y-8 border-t border-zinc-850 pt-16">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>TOOL STACK & EXPERTISE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">작업에 쓰는 소프트웨어</h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              상세페이지·배너는 포토샵과 일러스트, 영상은 프리미어 프로와 애프터 이펙트로 작업합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {toolMatrix.map((tool, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white">{tool.name}</h4>
                  <span className="text-[11px] font-mono font-semibold text-blue-400 bg-blue-950/60 px-2 py-0.5 rounded border border-blue-900/50">
                    {tool.level}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{tool.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-blue-950/60 via-zinc-900 to-zinc-950 border border-blue-900/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">SO.A와 함께 귀사의 브랜드를 성장시키세요</h3>
            <p className="text-xs sm:text-sm text-zinc-400">
              상세페이지, 배너, 숏폼 영상까지 영업일 기준 1일 이내에 1:1 맞춤 견적과 일정을 안내해 드립니다.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigateTo('contact')}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-blue-600/30 whitespace-nowrap"
            >
              <span>프로젝트 의뢰하기</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigateTo('works')}
              className="px-5 py-3.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>포트폴리오 보러가기</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
