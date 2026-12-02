import React from 'react';
import { WORK_PROCESS } from '../data/interviewContent';

/**
 * 업무 프로세스 섹션.
 *
 * [변경 배경]
 *  예전에는 "문의 접수 → 견적·계약 → 제작 → 납품" 이라는 외주 계약 흐름과
 *  "외주 의뢰 전 자주 묻는 질문"이 함께 있었습니다. 면접용 포트폴리오에서는
 *  계약·견적 대신 "어떻게 일을 진행하는지"(기획 → 디자인 → 제작 → 피드백)를 보여 줍니다.
 */
export const Process: React.FC = () => {
  return (
    <section id="process" className="py-20 md:py-28 border-t border-zinc-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span>05. WORK PROCESS</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            일을 진행하는 방식
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            시작 전에 일정과 산출물을 정하고, 중간중간 진행 상황을 공유합니다.
            기획부터 마감까지 한 사람이 이어서 맡기 때문에 방향이 중간에 흔들리지 않습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {WORK_PROCESS.map((phase) => (
            <div
              key={phase.step}
              className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-black text-blue-400 tracking-tight">
                    {phase.step}
                  </span>
                  <span className="text-[11px] font-medium text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                    {phase.duration}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-mono font-medium text-zinc-500">
                    {phase.englishTitle}
                  </div>
                  <h3 className="text-base font-bold text-white">{phase.title}</h3>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">{phase.desc}</p>
              </div>

              <div className="pt-3 border-t border-zinc-850 space-y-1.5">
                {phase.details.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-[11px] text-zinc-400">
                    <span className="text-blue-500 mt-0.5">·</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
