import React from 'react';
import { useStudio } from '../context/StudioContext';
import { AI_PRODUCTION } from '../data/interviewContent';
import { SiteText } from './editable/SiteText';

/**
 * AI PRODUCTION 섹션 — 생성형 AI를 실무 제작 흐름에 붙이는 방식을 보여 줍니다.
 *
 * 에디토리얼 톤 유지:
 *  · 웜그레이 종이 위 1px 헤어라인, 모노 라벨, 레드 포인트만 사용
 *  · 큰 숫자(01—04)는 장식이 아니라 "단계"를 나타냅니다
 *  · 모든 글자는 SiteText 로 연결해 관리자 편집 모드에서 클릭해 고칠 수 있습니다
 */
export const AiProduction: React.FC = () => {
  return (
    <section id="ai" className="border-t border-[var(--ed-hair)] py-9 md:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <span className="ed-mono text-[12px] tracking-[0.18em] text-[var(--ed-accent)]">
                <SiteText tkey="ai.number" fallback={AI_PRODUCTION.number} label="AI 섹션 번호" />
              </span>
              <span className="ed-eyebrow">
                <SiteText tkey="ai.eyebrow" fallback={AI_PRODUCTION.eyebrow} label="AI 킥커" />
              </span>
            </div>

            <h2 className="mt-3 font-display text-[22px] sm:text-4xl md:text-[2.8rem] font-bold leading-[1.2] tracking-[-0.035em] text-[var(--ed-ink)]" style={{ wordBreak: 'keep-all' }}>
              <SiteText
                tkey="ai.title"
                fallback={AI_PRODUCTION.title}
                label="AI 섹션 제목"
                multiline
              />
            </h2>

            <p className="mt-3 text-[14px] leading-[1.85] text-[var(--ed-muted)]" style={{ wordBreak: 'keep-all' }}>
              <SiteText
                tkey="ai.desc"
                fallback={AI_PRODUCTION.desc}
                label="AI 섹션 설명"
                multiline
              />
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-10 lg:border-l border-[var(--ed-hair)]">
            <div className="flex items-baseline justify-between gap-3 border-b border-[var(--ed-ink)] pb-2">
              <span className="ed-mono text-[12px] tracking-[0.16em] text-[var(--ed-ink)]">
                <SiteText tkey="ai.label" fallback={AI_PRODUCTION.label} label="AI 영문 라벨" />
              </span>
              <span className="ed-mono text-[12px] tracking-[0.12em] text-[var(--ed-muted)] whitespace-nowrap">
                01 — 04
              </span>
            </div>

            {/* 4단계 — 2×2 헤어라인 그리드 */}
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {AI_PRODUCTION.steps.map((step, idx) => (
                <div
                  key={step.no}
                  className={`py-5 border-t border-[var(--ed-hair)] ${
                    idx % 2 === 1 ? 'sm:border-l sm:pl-5' : 'sm:pr-5'
                  } ${idx < 2 ? 'sm:border-t-0 sm:border-b' : ''}`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="ed-mono text-[12px] tracking-[0.14em] text-[var(--ed-accent)]">
                      <SiteText
                        tkey={`ai.step.${idx}.no`}
                        fallback={step.no}
                        label={`AI 단계 ${idx + 1} 번호`}
                      />
                    </span>
                    <span className="ed-mono text-[12px] tracking-[0.14em] text-[var(--ed-muted)] text-right">
                      <SiteText
                        tkey={`ai.step.${idx}.en`}
                        fallback={step.en}
                        label={`AI 단계 ${idx + 1} 영문`}
                      />
                    </span>
                  </div>

                  <h3 className="mt-2 text-[15px] font-bold tracking-[-0.01em] text-[var(--ed-ink)]">
                    <SiteText
                      tkey={`ai.step.${idx}.title`}
                      fallback={step.title}
                      label={`AI 단계 ${idx + 1} 제목`}
                    />
                  </h3>

                  <p className="mt-1.5 text-[12px] leading-[1.8] text-[var(--ed-muted)]" style={{ wordBreak: 'keep-all' }}>
                    <SiteText
                      tkey={`ai.step.${idx}.desc`}
                      fallback={step.desc}
                      label={`AI 단계 ${idx + 1} 설명`}
                      multiline
                    />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 하단 한 줄 요약 — 레드 포인트 */}
        <div className="mt-8 border-t border-[var(--ed-hair)] pt-4 flex items-start gap-2.5">
          <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-[var(--ed-accent)] shrink-0" />
          <p className="ed-mono text-[12px] leading-[1.9] tracking-[0.04em] text-[var(--ed-soft)]">
            <SiteText tkey="ai.note" fallback={AI_PRODUCTION.note} label="AI 요약 문구" multiline />
          </p>
        </div>
      </div>
    </section>
  );
};
