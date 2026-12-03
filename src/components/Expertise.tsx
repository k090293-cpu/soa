import React from 'react';
import { useStudio } from '../context/StudioContext';
import { EXPERTISE } from '../data/interviewContent';
import { ArrowRight } from 'lucide-react';

/**
 * 핵심 실무 역량 섹션 — 에디토리얼 3열 헤어라인 그리드.
 *
 * [변경 배경] 예전에는 "제공 서비스 & 작업 범위"(견적·소요 기간) 카드였습니다.
 *  회사 면접용 포트폴리오이므로 무엇을 얼마에 해 주는지 대신
 *  실제 작업 경험 중심으로 다시 썼습니다.
 */
export const Expertise: React.FC = () => {
  const { navigateTo, isHomeInlineEditMode } = useStudio();

  return (
    <section id="expertise" className="border-t border-[var(--ed-hair)] py-14 md:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="ed-mono text-[10px] tracking-[0.18em] text-[var(--ed-accent)]">04</span>
              <span className="ed-eyebrow">CORE EXPERTISE</span>
            </div>

            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-[2.8rem] font-bold leading-[1.2] tracking-[-0.035em] text-[var(--ed-ink)]">
              실무에서 해 온 일
            </h2>

            <p className="mt-3 text-[13px] leading-[1.85] text-[var(--ed-muted)]">
              상세페이지, 이벤트 배너·팝업, 시즌 프로모션, 숏폼 영상 — 브랜드 사내 디자이너로
              기획부터 디자인·편집까지 직접 맡아 온 분야입니다.
            </p>
          </div>

          <button
            onClick={() => {
              if (isHomeInlineEditMode) return;
              navigateTo('works');
            }}
            className="group inline-flex items-center gap-2 ed-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ed-ink)] border-b border-[var(--ed-ink)] pb-1 hover:text-[var(--ed-accent)] hover:border-[var(--ed-accent)] transition-colors cursor-pointer self-start lg:self-end"
          >
            <span>이 분야 작업물 보기</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[var(--ed-hair)]">
          {EXPERTISE.map((item, idx) => (
            <div
              key={item.number}
              className={`py-7 md:py-9 flex flex-col ${
                idx > 0 ? 'border-t md:border-t-0 md:border-l border-[var(--ed-hair)]' : ''
              } ${idx > 0 ? 'md:pl-8' : ''} ${idx < EXPERTISE.length - 1 ? 'md:pr-8' : ''}`}
            >
              <div className="flex items-baseline justify-between">
                <span className="ed-mono text-[11px] tracking-[0.14em] text-[var(--ed-accent)]">{item.number}</span>
                <span className="ed-mono text-[9px] tracking-[0.16em] text-[var(--ed-muted)]">{item.englishTitle}</span>
              </div>

              <h3 className="mt-3 font-display text-xl md:text-[1.5rem] font-bold tracking-[-0.025em] text-[var(--ed-ink)]">
                {item.title}
              </h3>
              <p className="mt-2 text-[12px] leading-[1.8] text-[var(--ed-soft)]">{item.tagline}</p>

              <ul className="mt-5 pt-4 border-t border-[var(--ed-hair)] space-y-2">
                {item.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2 text-[11px] leading-relaxed text-[var(--ed-muted)]">
                    <span className="ed-mono text-[9px] text-[var(--ed-accent)] pt-0.5 shrink-0">
                      {String(pIdx + 1).padStart(2, '0')}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
