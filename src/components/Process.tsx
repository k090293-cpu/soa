import React from 'react';
import { WORK_PROCESS } from '../data/interviewContent';

/**
 * 업무 프로세스 섹션 — 에디토리얼 4열.
 *
 * [변경 배경] 예전에는 "문의 접수 → 견적·계약 → 제작 → 납품" 외주 흐름과
 *  "외주 의뢰 전 자주 묻는 질문"이 있었습니다. 면접용 포트폴리오에서는
 *  계약·견적 대신 실제로 일을 진행하는 방식(기획 → 디자인 → 제작 → 피드백)을 보여 줍니다.
 */
export const Process: React.FC = () => {
  return (
    <section id="process" className="border-t border-[var(--ed-hair)] py-14 md:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 md:mb-14">
          <div className="flex items-center gap-2">
            <span className="ed-mono text-[10px] tracking-[0.18em] text-[var(--ed-accent)]">05</span>
            <span className="ed-eyebrow">WORK PROCESS</span>
          </div>

          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-[2.8rem] font-bold leading-[1.2] tracking-[-0.035em] text-[var(--ed-ink)]">
            일을 진행하는 방식
          </h2>

          <p className="mt-3 text-[13px] leading-[1.85] text-[var(--ed-muted)]">
            시작 전에 일정과 산출물을 정하고, 중간중간 진행 상황을 공유합니다.
            기획부터 마감까지 한 사람이 이어서 맡기 때문에 방향이 중간에 흔들리지 않습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[var(--ed-hair)]">
          {WORK_PROCESS.map((phase, idx) => (
            <div
              key={phase.step}
              className={`py-6 md:py-8 flex flex-col justify-between ${
                idx > 0 ? 'border-t sm:border-t-0 sm:border-l border-[var(--ed-hair)]' : ''
              } ${idx > 0 ? 'sm:pl-6 lg:pl-7' : ''} ${idx < WORK_PROCESS.length - 1 ? 'lg:pr-7' : ''}`}
            >
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="ed-display text-[34px] md:text-[42px] leading-none text-[var(--ed-hair)]">
                    {phase.step}
                  </span>
                  <span className="ed-mono text-[9px] tracking-[0.12em] text-[var(--ed-muted)] border border-[var(--ed-hair)] px-1.5 py-0.5">
                    {phase.duration}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="ed-mono text-[9px] tracking-[0.16em] text-[var(--ed-muted)]">{phase.englishTitle}</div>
                  <h3 className="mt-1 text-[15px] font-bold text-[var(--ed-ink)]">{phase.title}</h3>
                </div>

                <p className="mt-2 text-[11px] leading-[1.8] text-[var(--ed-muted)]">{phase.desc}</p>
              </div>

              <div className="mt-5 pt-3 border-t border-[var(--ed-hair)] space-y-1.5">
                {phase.details.map((item, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-1.5 text-[10px] leading-relaxed text-[var(--ed-soft)]">
                    <span className="text-[var(--ed-accent)] leading-none pt-0.5">·</span>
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
