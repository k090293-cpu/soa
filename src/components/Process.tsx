import React from 'react';
import { WORK_PROCESS } from '../data/interviewContent';
import { SiteText } from './editable/SiteText';

/** 업무 프로세스 영문 라벨 한글 병기 */
const PROCESS_EN_KO: Record<string, string> = {
  'BRIEF & PLANNING': '기획 정리',
  DESIGN: '디자인 시안',
  PRODUCTION: '제작·편집',
  'FEEDBACK & DELIVERY': '피드백·마감',
  'PLANNING & ANALYSIS': '기획·분석',
  'RESEARCH & DIRECTION': '자료 조사·방향 설정',
  'DESIGN & PRODUCTION': '디자인·제작',
  'REVIEW & REFINE': '검토·개선',
};
const processEnKo = (value: string) => PROCESS_EN_KO[value.trim().toUpperCase()];

/**
 * 업무 프로세스 섹션 — 에디토리얼 4열.
 *
 * [변경 배경] 예전에는 "문의 접수 → 견적·계약 → 제작 → 납품" 외주 흐름과
 *  "외주 의뢰 전 자주 묻는 질문"이 있었습니다. 면접용 포트폴리오에서는
 *  계약·견적 대신 실제로 일을 진행하는 방식(기획 → 디자인 → 제작 → 피드백)을 보여 줍니다.
 *
 * [AI 반영] 시안·제작 단계에 생성형 AI를 붙인 부분을 단계 설명과 세부 항목에 넣었습니다.
 *  모든 글자는 SiteText 로 연결되어 관리자 편집 모드에서 화면 그대로 고칠 수 있습니다.
 */
export const Process: React.FC = () => {
  return (
    <section id="process" className="border-t border-[var(--ed-hair)] py-9 md:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-6 md:mb-14">
          <div className="flex items-center gap-2">
            <span className="ed-mono text-[12px] tracking-[0.18em] text-[var(--ed-accent)]">
              <SiteText tkey="process.number" fallback="06" label="프로세스 섹션 번호" />
            </span>
            <span className="ed-eyebrow">
              <SiteText tkey="process.eyebrow" fallback="WORK PROCESS (작업 과정)" label="프로세스 킥커" />
            </span>
          </div>

          <h2 className="mt-3 font-display text-[22px] sm:text-4xl md:text-[2.8rem] font-bold leading-[1.2] tracking-[-0.035em] text-[var(--ed-ink)]" style={{ wordBreak: 'keep-all' }}>
            <SiteText tkey="process.title" fallback="일을 진행하는 방식" label="프로세스 제목" />
          </h2>

          <p className="mt-4 text-[15px] font-semibold text-[var(--ed-ink)]" style={{ wordBreak: 'keep-all' }}>
            <SiteText
              tkey="process.subtitle"
              fallback="완성도 높은 결과물을 위한 디자인 프로세스"
              label="프로세스 부제목"
              multiline
            />
          </p>

          <p className="mt-2 text-[14px] leading-[1.85] text-[var(--ed-muted)]" style={{ wordBreak: 'keep-all' }}>
            <SiteText
              tkey="process.desc"
              fallback="시작 전에 일정과 산출물을 정하고, 중간중간 진행 상황을 공유합니다. 기획부터 마감까지 한 사람이 이어서 맡기 때문에 방향이 중간에 흔들리지 않습니다."
              label="프로세스 설명"
              multiline
            />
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
                    <SiteText
                      tkey={`process.item.${idx}.step`}
                      fallback={phase.step}
                      label={`프로세스 ${idx + 1} 번호`}
                    />
                  </span>
                  <span className="ed-mono text-[12px] tracking-[0.12em] text-[var(--ed-muted)] border border-[var(--ed-hair)] px-1.5 py-0.5">
                    <SiteText
                      tkey={`process.item.${idx}.duration`}
                      fallback={phase.duration}
                      label={`프로세스 ${idx + 1} 기간`}
                    />
                  </span>
                </div>

                <div className="mt-4">
                  <div className="ed-mono text-[12px] tracking-[0.16em] text-[var(--ed-muted)]">
                    <SiteText
                      tkey={`process.item.${idx}.en`}
                      fallback={phase.englishTitle}
                      ko={processEnKo}
                      label={`프로세스 ${idx + 1} 영문`}
                    />
                  </div>
                  <h3 className="mt-1 text-[15px] font-bold text-[var(--ed-ink)]">
                    <SiteText
                      tkey={`process.item.${idx}.title`}
                      fallback={phase.title}
                      label={`프로세스 ${idx + 1} 제목`}
                    />
                  </h3>
                </div>

                <p className="mt-2 text-[12px] leading-[1.8] text-[var(--ed-muted)]" style={{ wordBreak: 'keep-all' }}>
                  <SiteText
                    tkey={`process.item.${idx}.desc`}
                    fallback={phase.desc}
                    label={`프로세스 ${idx + 1} 설명`}
                    multiline
                  />
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[var(--ed-hair)] space-y-1.5">
                {phase.details.map((item, dIdx) => (
                  <div
                    key={dIdx}
                    className="flex items-start gap-1.5 text-[12px] leading-relaxed text-[var(--ed-soft)]"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    <span className="text-[var(--ed-accent)] leading-none pt-0.5 shrink-0">·</span>
                    <SiteText
                      tkey={`process.item.${idx}.detail.${dIdx}`}
                      fallback={item}
                      label={`프로세스 ${idx + 1} 항목 ${dIdx + 1}`}
                      multiline
                    />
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
