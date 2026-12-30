import React from 'react';
import { useStudio } from '../context/StudioContext';
import { EXPERTISE } from '../data/interviewContent';
import { ArrowRight } from 'lucide-react';
import { SiteText } from './editable/SiteText';

/** 역량 카드 영문 라벨 한글 병기 (관리자 저장본에 영문만 남아 있어도 함께 보입니다) */
const EXPERTISE_EN_KO: Record<string, string> = {
  'DETAIL PAGE': '상세페이지',
  'EVENT BANNER & POPUP': '이벤트 배너·팝업',
  'SHORT-FORM VIDEO': '숏폼 영상',
  'BRAND VIDEO & PROMOTION': '브랜드 영상·프로모션',
  'WEB & DETAIL PAGE': '웹·상세페이지',
  'PROMOTION & MARKETING': '프로모션·마케팅',
  'VIDEO & CONTENT': '영상·콘텐츠',
};
const expertiseEnKo = (value: string) => EXPERTISE_EN_KO[value.trim().toUpperCase()];

/**
 * 핵심 실무 역량 섹션 — 에디토리얼 4열 헤어라인 그리드.
 *
 * [변경 배경] 예전에는 "제공 서비스 & 작업 범위"(견적·소요 기간) 카드였습니다.
 *  회사 면접용 포트폴리오이므로 무엇을 얼마에 해 주는지 대신
 *  실제 작업 경험 중심으로 다시 썼습니다.
 *
 * [AI 역량] 생성형 AI를 실무 파이프라인에 붙이는 역량을 4번째 항목으로 넣었습니다.
 *  단순 툴 나열이 아니라 기획 → 시안 → 제작 → 최종 편집까지 이어지는 흐름으로 설명합니다.
 *
 * 모든 글자는 SiteText 로 연결되어 관리자 편집 모드에서 화면 그대로 고칠 수 있습니다.
 */
export const Expertise: React.FC = () => {
  const { navigateTo, isHomeInlineEditMode } = useStudio();

  return (
    <section id="expertise" className="border-t border-[var(--ed-hair)] py-9 md:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6 md:mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="ed-mono text-[12px] tracking-[0.18em] text-[var(--ed-accent)]">
                <SiteText tkey="expertise.number" fallback="04" label="역량 섹션 번호" />
              </span>
              <span className="ed-eyebrow">
                <SiteText tkey="expertise.eyebrow" fallback="CORE EXPERTISE (전문 분야)" label="역량 킥커" />
              </span>
            </div>

            <h2 className="mt-3 font-display text-[22px] sm:text-4xl md:text-[2.8rem] font-bold leading-[1.2] tracking-[-0.035em] text-[var(--ed-ink)]">
              <SiteText tkey="expertise.title" fallback="실무에서 해 온 일" label="역량 제목" />
            </h2>

            <p className="mt-4 text-[15px] font-semibold text-[var(--ed-ink)]">
              <SiteText
                tkey="expertise.subtitle"
                fallback="다양한 디자인 실무 경험"
                label="역량 부제목"
                multiline
              />
            </p>

            <p className="mt-2 text-[14px] leading-[1.85] text-[var(--ed-muted)]" style={{ wordBreak: 'keep-all' }}>
              <SiteText
                tkey="expertise.desc"
                fallback="상세페이지, 이벤트 배너·팝업, 시즌 프로모션, 숏폼·홍보 영상 — 브랜드 사내 디자이너로 기획부터 디자인·편집까지 직접 맡아 온 분야입니다."
                label="역량 설명"
                multiline
              />
            </p>
          </div>

          <a
            href="#works"
            onClick={(e) => {
              e.preventDefault();
              if (isHomeInlineEditMode) return;
              navigateTo('works');
            }}
            className="group inline-flex items-center gap-2 ed-mono text-[12px] tracking-[0.14em] uppercase text-[var(--ed-ink)] border-b border-[var(--ed-ink)] pb-1 hover:text-[var(--ed-accent)] hover:border-[var(--ed-accent)] transition-colors cursor-pointer self-start lg:self-end"
          >
            <SiteText tkey="expertise.cta" fallback="이 분야 작업물 보기" label="역량 CTA" />
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-t border-[var(--ed-hair)]">
          {EXPERTISE.map((item, idx) => (
            <div
              key={item.number}
              className="py-7 md:py-9 px-5 md:px-6 flex flex-col border-r border-b border-[var(--ed-hair)]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="ed-mono text-[12px] tracking-[0.14em] text-[var(--ed-accent)]">
                  <SiteText
                    tkey={`expertise.item.${idx}.number`}
                    fallback={item.number}
                    label={`역량 ${idx + 1} 번호`}
                  />
                </span>
                <span className="ed-mono text-[12px] tracking-[0.16em] text-[var(--ed-muted)] text-right">
                  <SiteText
                    tkey={`expertise.item.${idx}.en`}
                    fallback={item.englishTitle}
                    ko={expertiseEnKo}
                    label={`역량 ${idx + 1} 영문`}
                  />
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl md:text-[1.4rem] font-bold tracking-[-0.025em] text-[var(--ed-ink)]">
                <SiteText
                  tkey={`expertise.item.${idx}.title`}
                  fallback={item.title}
                  label={`역량 ${idx + 1} 제목`}
                />
              </h3>
              <p className="mt-2 text-[13px] leading-[1.8] text-[var(--ed-soft)]" style={{ wordBreak: 'keep-all' }}>
                <SiteText
                  tkey={`expertise.item.${idx}.tagline`}
                  fallback={item.tagline}
                  label={`역량 ${idx + 1} 설명`}
                  multiline
                />
              </p>

              <ul className="mt-5 pt-4 border-t border-[var(--ed-hair)] space-y-2">
                {item.points.map((point, pIdx) => (
                  <li
                    key={pIdx}
                    className="flex items-start gap-2 text-[12px] leading-relaxed text-[var(--ed-muted)]"
                    style={{ wordBreak: 'keep-all' }}
                  >
                    <span className="ed-mono text-[12px] text-[var(--ed-accent)] pt-0.5 shrink-0">
                      {String(pIdx + 1).padStart(2, '0')}
                    </span>
                    <SiteText
                      tkey={`expertise.item.${idx}.point.${pIdx}`}
                      fallback={point}
                      label={`역량 ${idx + 1} 항목 ${pIdx + 1}`}
                      multiline
                    />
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
