import React from 'react';
import { useStudio } from '../context/StudioContext';
import { EXPERTISE } from '../data/interviewContent';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

/**
 * 핵심 실무 역량 섹션.
 *
 * [변경 배경] 예전에는 "제공 서비스 & 작업 범위"(견적·소요 기간·추천 대상) 카드였습니다.
 *  회사 면접용 포트폴리오에서는 무엇을 얼마에 해 주는지보다, 실무에서 어떤 일을 해 왔는지가
 *  중요하므로 실제 작업 경험 중심으로 다시 썼습니다.
 */
export const Expertise: React.FC = () => {
  const { navigateTo, isHomeInlineEditMode } = useStudio();

  return (
    <section id="expertise" className="py-20 md:py-28 border-t border-zinc-850 bg-zinc-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span>04. CORE EXPERTISE</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            실무에서 해 온 일
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            상세페이지, 이벤트 배너·팝업, 시즌 프로모션, 숏폼 영상 — 브랜드 사내 디자이너로
            기획부터 디자인·편집까지 직접 맡아 온 분야입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXPERTISE.map((item) => (
            <div
              key={item.number}
              className="rounded-2xl p-7 md:p-8 flex flex-col bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 transition-colors space-y-5"
            >
              <div className="space-y-2">
                <div className="text-xs font-mono font-bold text-blue-400">
                  {item.number}. <span className="tracking-wider">{item.englishTitle}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white">{item.title}</h3>
                <p className="text-xs text-zinc-300 leading-relaxed font-medium pt-1">{item.tagline}</p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-zinc-800/70">
                {item.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-zinc-400">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-10 flex justify-end">
          <button
            onClick={() => {
              if (isHomeInlineEditMode) return;
              navigateTo('works');
            }}
            className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition-colors cursor-pointer group"
          >
            <span>이 분야 작업물 보기</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
