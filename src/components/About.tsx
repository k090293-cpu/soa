import React from 'react';
import { useStudio } from '../context/StudioContext';
import { ArrowRight } from 'lucide-react';
import { SiteText } from './editable/SiteText';
import { ABOUT_COPY } from '../data/interviewContent';
import { CAREER_PRIMARY, CAREER_EARLIER, EDUCATION, TOOLS } from '../data/profileFacts';

/**
 * 홈 화면의 ABOUT 요약 — 에디토리얼 2단 헤어라인 그리드.
 *
 *  · 인용구 + 경력 / 학력 / 사용 툴 배지
 *  · 프로필 사진이 없으므로 가짜 인물 사진 대신 타이포그래피 모노그램 카드를 씁니다.
 *  · 문구는 기존처럼 관리자 인라인 편집 대상입니다.
 */
export const About: React.FC = () => {
  const { menuContent, navigateTo, isHomeInlineEditMode } = useStudio();
  const aboutData = menuContent.about;

  return (
    <section id="about" className="border-t border-[var(--ed-hair)] py-14 md:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* 왼쪽 — 섹션 라벨 · 이름 · 모노그램 카드 */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2">
              <span className="ed-mono text-[10px] tracking-[0.18em] text-[var(--ed-accent)]">02</span>
              <span className="ed-eyebrow">
                <SiteText tkey="about.kicker" fallback="ABOUT ME" label="ABOUT 킥커" />
              </span>
            </div>

            <h2
              className="mt-4 font-display text-3xl sm:text-4xl font-bold leading-[1.25] tracking-[-0.035em] text-[var(--ed-ink)] whitespace-pre-line"
              style={{ textWrap: 'balance' }}
            >
              <SiteText
                tkey="about.headerTitle"
                fallback={aboutData.headerTitle || ABOUT_COPY.headerTitle}
                label="ABOUT 제목"
                multiline
              />
            </h2>

            <p className="mt-2 text-[13px] leading-relaxed text-[var(--ed-muted)] whitespace-pre-line">
              <SiteText
                tkey="about.headerSubtitle"
                fallback={aboutData.headerSubtitle || ABOUT_COPY.headerSubtitle}
                label="ABOUT 부제목"
                multiline
              />
            </p>

            {/* 프로필 사진 — object-top 으로 얼굴·어깨가 잘리지 않게 */}
            <figure className="mt-7 border border-[var(--ed-hair)] bg-[var(--ed-panel)] max-w-[320px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--ed-paper-2)]">
                <img
                  src="/profile-soa.jpg"
                  alt="디자이너 김소아 프로필 사진"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-[var(--ed-paper)] px-2 py-1 ed-mono text-[9px] tracking-[0.16em] text-[var(--ed-ink)]">
                  KIM SOA
                </span>
              </div>
              <figcaption className="border-t border-[var(--ed-hair)] px-4 py-3 flex items-end justify-between gap-2 ed-mono text-[9px] leading-[1.6] tracking-[0.12em] text-[var(--ed-muted)]">
                <span>
                  VISUAL &amp; VIDEO
                  <br />
                  DESIGNER
                </span>
                <span className="text-right">
                  JEJU, KR
                  <br />
                  2018 — 2026
                </span>
              </figcaption>
            </figure>
          </div>

          {/* 오른쪽 — 인용구 + 경력 / 학력 / 툴 */}
          <div className="lg:col-span-8">
            <div className="border-t-2 border-[var(--ed-ink)] pt-5">
              <span className="ed-script block text-[34px] leading-none text-[var(--ed-accent)]">“</span>
              <blockquote className="-mt-3 font-display text-lg sm:text-[1.45rem] leading-[1.65] tracking-[-0.02em] text-[var(--ed-ink)] whitespace-pre-line">
                <SiteText
                  tkey="about.quote"
                  fallback="제품의 가치를 시각적으로 설계하는 디자이너 김소아입니다."
                  label="ABOUT 인용구"
                  multiline
                />
              </blockquote>
              <p className="mt-3 text-[13px] leading-[1.85] text-[var(--ed-soft)] max-w-2xl">
                {aboutData.introNarrative ||
                  '가구 브랜드 (주)더캐슬에서 3년 7개월, 아동복 브랜드 MOAMO에서 1년 2개월 — 실무 6년 5개월 동안 상세페이지, 이벤트 배너·팝업, 시즌 프로모션, 숏폼 영상을 직접 만들었습니다.'}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 border-t border-[var(--ed-hair)]">
              {/* 경력 */}
              <div className="py-6 md:pr-8 md:border-r border-[var(--ed-hair)] border-b md:border-b-0">
                <div className="flex items-center justify-between">
                  <span className="ed-eyebrow">CAREER</span>
                  <span className="ed-mono text-[9px] tracking-[0.1em] text-[var(--ed-muted)]">총 6년 5개월</span>
                </div>

                <ul className="mt-4 space-y-4">
                  {CAREER_PRIMARY.map((job) => (
                    <li key={job.company} className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1">
                      <span className="text-[13px] font-semibold text-[var(--ed-ink)]">{job.company}</span>
                      <span className="ed-mono text-[9px] text-[var(--ed-muted)] text-right pt-0.5">{job.duration}</span>
                      <span className="text-[11px] text-[var(--ed-soft)]">{job.role}</span>
                      <span className="ed-mono text-[9px] text-[var(--ed-muted)] text-right">{job.period}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-3 border-t border-[var(--ed-hair)]">
                  <div className="ed-mono text-[9px] tracking-[0.14em] text-[var(--ed-muted)]">EARLIER</div>
                  <ul className="mt-2 space-y-1">
                    {CAREER_EARLIER.map((job) => (
                      <li key={job.company} className="flex items-baseline justify-between gap-3 text-[11px] text-[var(--ed-soft)]">
                        <span>{job.company}</span>
                        <span className="ed-mono text-[9px] text-[var(--ed-muted)]">
                          {job.period} · {job.duration}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 학력 + 툴 */}
              <div className="py-6 md:pl-8">
                <span className="ed-eyebrow">EDUCATION</span>
                <ul className="mt-4 space-y-3">
                  {EDUCATION.map((edu) => (
                    <li key={edu.school}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[13px] font-semibold text-[var(--ed-ink)]">{edu.school}</span>
                        <span className="ed-mono text-[9px] text-[var(--ed-muted)] shrink-0">{edu.period}</span>
                      </div>
                      <div className="text-[11px] text-[var(--ed-soft)]">{edu.major}</div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-[var(--ed-hair)]">
                  <span className="ed-eyebrow">TOOLS</span>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {TOOLS.map((tool, idx) => (
                      <span
                        key={tool.name}
                        className="inline-flex items-center gap-1.5 border border-[var(--ed-hair)] px-2.5 py-1.5 text-[10px] text-[var(--ed-ink)]"
                      >
                        <span className="w-1 h-1 rounded-full bg-[var(--ed-accent)]" />
                        <SiteText
                          tkey={`about.tool.${idx}.name`}
                          fallback={tool.name}
                          label={`툴 ${idx + 1} 이름`}
                          className="ed-mono text-[10px] tracking-[0.02em]"
                        />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                onClick={() => {
                  if (isHomeInlineEditMode) return;
                  navigateTo('about');
                }}
                className="group inline-flex items-center gap-2 ed-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ed-ink)] border-b border-[var(--ed-ink)] pb-1 hover:text-[var(--ed-accent)] hover:border-[var(--ed-accent)] transition-colors cursor-pointer"
              >
                <span>경력 · 학력 자세히 보기</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
