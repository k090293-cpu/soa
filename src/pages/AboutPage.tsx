import React from 'react';
import { useStudio } from '../context/StudioContext';
import { ArrowUpRight } from 'lucide-react';
import {
  CAREER_PRIMARY as careerMilestones,
  CAREER_EARLIER as earlierCareer,
  EDUCATION as education,
  TOOLS as toolMatrix,
} from '../data/profileFacts';

export const AboutPage: React.FC = () => {
  const { navigateTo, menuContent } = useStudio();
  const aboutData = menuContent.about;

  const coreStrengths = (aboutData.strengths && aboutData.strengths.length > 0)
    ? aboutData.strengths
    : [];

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
                <div className="font-bold text-white text-base font-display">5개사</div>
                <div className="text-zinc-400 text-xs mt-0.5">거쳐온 브랜드 사내 디자인</div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="font-bold text-white text-base font-display">3개 분야</div>
                <div className="text-zinc-400 text-xs mt-0.5">상세페이지 · 배너 · 숏폼 영상</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 p-2 shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-zinc-900">
                <img
                  src="/profile-soa.jpg"
                  alt="디자이너 김소아 프로필 사진"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-4 space-y-1">
                <div className="text-xs font-bold text-white">KIM SOA — VISUAL &amp; VIDEO DESIGNER</div>
                <div className="text-[11px] text-zinc-500">기획 · 디자인 · 영상 편집을 직접 진행하는 디자이너</div>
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
            <h2 className="text-2xl sm:text-3xl font-bold text-white">실무에서 다뤄 온 6가지</h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              브랜드 사내 디자이너로 상세페이지·배너·프로모션·숏폼을 만들며 쌓은 역량입니다.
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
            <h3 className="text-2xl font-bold text-white">작업물과 경력을 함께 보실 수 있습니다</h3>
            <p className="text-xs sm:text-sm text-zinc-400">
              채용·면접 관련 연락은 CONTACT에 있는 이메일이나 전화로 주시면 확인 후 회신드립니다.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigateTo('works')}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-blue-600/30 whitespace-nowrap"
            >
              <span>포트폴리오 보기</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className="px-5 py-3.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>연락처 보기</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
