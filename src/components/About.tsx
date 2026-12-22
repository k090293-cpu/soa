import React from 'react';
import { useStudio } from '../context/StudioContext';
import { ArrowRight } from 'lucide-react';
import { SiteText } from './editable/SiteText';
import { SiteImage } from './editable/SiteImage';
import { EditableText } from './editable/EditableText';
import { ABOUT_COPY } from '../data/interviewContent';
import { CAREER_PRIMARY, CAREER_EARLIER, EDUCATION, TOOLS } from '../data/profileFacts';

/**
 * 홈 화면의 ABOUT 요약 — 에디토리얼 2단 헤어라인 그리드.
 *
 *  · 인용구 + 경력 / 학력 / 사용 툴 배지 + AI 제작 방식
 *  · 프로필 사진은 SiteImage 로 연결해 편집 모드에서 교체할 수 있습니다.
 *  · 문구는 모두 관리자 인라인 편집 대상입니다.
 *    · 데이터 필드가 있는 값(제목·소개문)은 그 필드를 직접 고칩니다.
 *    · 코드 기본값만 있는 값(경력 행·학력·툴·라벨)은 SiteText 로 저장합니다.
 *  · ABOUT 페이지와 같은 저장 키를 쓰기 때문에 한 번 고치면 두 화면에 함께 반영됩니다.
 */
export const About: React.FC = () => {
  const { menuContent, navigateTo, isHomeInlineEditMode, updateAboutContent } = useStudio();
  const aboutData = menuContent.about;

  return (
    <section id="about" className="border-t border-[var(--ed-hair)] py-9 md:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* 왼쪽 — 섹션 라벨 · 이름 · 모노그램 카드 */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2">
              <span className="ed-mono text-[12px] tracking-[0.18em] text-[var(--ed-accent)]">
                <SiteText tkey="about.number" fallback="02" label="ABOUT 섹션 번호" />
              </span>
              <span className="ed-eyebrow">
                <SiteText tkey="about.kicker" fallback="ABOUT ME" label="ABOUT 킥커" />
              </span>
            </div>

            <h2
              className="mt-4 font-display text-[22px] sm:text-4xl font-bold leading-[1.25] tracking-[-0.035em] text-[var(--ed-ink)] whitespace-pre-line"
              style={{ textWrap: 'balance' }}
            >
              <EditableText
                value={aboutData.headerTitle || ABOUT_COPY.headerTitle}
                onSave={(v) => updateAboutContent({ headerTitle: v })}
                label="ABOUT 제목"
                multiline
              />
            </h2>

            <p className="mt-2 text-[14px] leading-relaxed text-[var(--ed-muted)] whitespace-pre-line">
              <EditableText
                value={aboutData.headerSubtitle || ABOUT_COPY.headerSubtitle}
                onSave={(v) => updateAboutContent({ headerSubtitle: v })}
                label="ABOUT 부제목"
                multiline
              />
            </p>

            {/* 프로필 사진 — object-top 으로 얼굴·어깨가 잘리지 않게 */}
            <figure className="mt-5 md:mt-7 border border-[var(--ed-hair)] bg-[var(--ed-panel)] max-w-[240px] sm:max-w-[320px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--ed-paper-2)]">
                <SiteImage
                  ikey="about.photo"
                  fallback="/profile-soa.jpg"
                  label="프로필 사진 교체"
                  alt="디자이너 김소아 프로필 사진"
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute top-3 left-3 bg-[var(--ed-paper)] px-2 py-1 ed-mono text-[12px] tracking-[0.16em] text-[var(--ed-ink)]">
                  <SiteText tkey="about.photo.badge" fallback="KIM SOA" label="사진 배지" />
                </span>
              </div>
              <figcaption className="border-t border-[var(--ed-hair)] px-4 py-3 flex items-end justify-between gap-2 ed-mono text-[12px] leading-[1.6] tracking-[0.12em] text-[var(--ed-muted)]">
                <span>
                  <SiteText
                    tkey="about.photo.captionLeft"
                    fallback={'VISUAL & VIDEO\nDESIGNER'}
                    label="사진 캡션 왼쪽"
                    multiline
                  />
                </span>
                <span className="text-right">
                  <SiteText
                    tkey="about.photo.captionRight"
                    fallback={'JEJU, KR\n2018 — 2026'}
                    label="사진 캡션 오른쪽"
                    multiline
                  />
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
                  fallback="제품의 가치를 시각적으로 설계하고, 읽는 순서까지 세심하게 챙기는 디자이너 김소아입니다."
                  label="ABOUT 인용구"
                  multiline
                />
              </blockquote>
              <p
                className="mt-3 text-[14px] leading-[1.85] text-[var(--ed-soft)] max-w-2xl whitespace-pre-line"
                style={{ wordBreak: 'keep-all' }}
              >
                <EditableText
                  value={
                    aboutData.introNarrative ||
                    '가구 브랜드 (주)더캐슬에서 3년 4개월, 아동복 브랜드 MOAMO에서 1년 2개월, 최근 제주 브랜드·마케팅 기업에서 웹·앱 프로모션과 홍보 영상을 만들며 — 실무 7년 0개월 동안 상세페이지, 이벤트 배너·팝업, 시즌 프로모션, 숏폼·홍보 영상을 직접 만들었습니다.'
                  }
                  onSave={(v) => updateAboutContent({ introNarrative: v })}
                  label="ABOUT 소개문"
                  multiline
                />
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 border-t border-[var(--ed-hair)]">
              {/* 경력 */}
              <div className="py-6 md:pr-8 md:border-r border-[var(--ed-hair)] border-b md:border-b-0">
                <div className="flex items-center justify-between">
                  <span className="ed-eyebrow">
                    <SiteText tkey="about.label.career" fallback="CAREER" label="경력 라벨" />
                  </span>
                  <span className="ed-mono text-[12px] tracking-[0.1em] text-[var(--ed-muted)]">
                    <SiteText
                      tkey="about.career.total"
                      fallback="총 7년 0개월"
                      label="총 경력"
                    />
                  </span>
                </div>

                <ul className="mt-4 space-y-4">
                  {CAREER_PRIMARY.map((job, jobIdx) => (
                    <li
                      key={job.company}
                      className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1"
                    >
                      <span className="text-[14px] font-semibold text-[var(--ed-ink)]">
                        <SiteText
                          tkey={`about.career.${jobIdx}.company`}
                          fallback={job.company}
                          label={`경력 ${jobIdx + 1} 회사`}
                        />
                      </span>
                      <span className="ed-mono text-[12px] text-[var(--ed-muted)] text-right pt-0.5">
                        <SiteText
                          tkey={`about.career.${jobIdx}.duration`}
                          fallback={job.duration}
                          label={`경력 ${jobIdx + 1} 기간`}
                        />
                      </span>
                      <span className="text-[12px] text-[var(--ed-soft)]">
                        <SiteText
                          tkey={`about.career.${jobIdx}.role`}
                          fallback={job.role}
                          label={`경력 ${jobIdx + 1} 역할`}
                        />
                      </span>
                      <span className="ed-mono text-[12px] text-[var(--ed-muted)] text-right">
                        <SiteText
                          tkey={`about.career.${jobIdx}.period`}
                          fallback={job.period}
                          label={`경력 ${jobIdx + 1} 재직기간`}
                        />
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-3 border-t border-[var(--ed-hair)]">
                  <div className="ed-mono text-[12px] tracking-[0.14em] text-[var(--ed-muted)]">
                    <SiteText tkey="about.label.earlier" fallback="EARLIER" label="이전 경력 라벨" />
                  </div>
                  <ul className="mt-2 space-y-1">
                    {CAREER_EARLIER.map((job, jobIdx) => (
                      <li
                        key={job.company}
                        className="flex items-baseline justify-between gap-3 text-[12px] text-[var(--ed-soft)]"
                      >
                        <SiteText
                          tkey={`about.earlier.${jobIdx}.company`}
                          fallback={job.company}
                          label={`이전 경력 ${jobIdx + 1} 회사`}
                        />
                        <span className="ed-mono text-[12px] text-[var(--ed-muted)] whitespace-nowrap">
                          <SiteText
                            tkey={`about.earlier.${jobIdx}.period`}
                            fallback={job.period}
                            label={`이전 경력 ${jobIdx + 1} 기간`}
                          />{' '}
                          ·{' '}
                          <SiteText
                            tkey={`about.earlier.${jobIdx}.duration`}
                            fallback={job.duration}
                            label={`이전 경력 ${jobIdx + 1} 개월`}
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 학력 + 툴 */}
              <div className="py-6 md:pl-8">
                <span className="ed-eyebrow">
                  <SiteText tkey="about.label.education" fallback="EDUCATION" label="학력 라벨" />
                </span>
                <ul className="mt-4 space-y-3">
                  {EDUCATION.map((edu, eduIdx) => (
                    <li key={edu.school}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[14px] font-semibold text-[var(--ed-ink)]">
                          <SiteText
                            tkey={`about.edu.${eduIdx}.school`}
                            fallback={edu.school}
                            label={`학력 ${eduIdx + 1} 학교`}
                          />
                        </span>
                        <span className="ed-mono text-[12px] text-[var(--ed-muted)] shrink-0">
                          <SiteText
                            tkey={`about.edu.${eduIdx}.period`}
                            fallback={edu.period}
                            label={`학력 ${eduIdx + 1} 기간`}
                          />
                        </span>
                      </div>
                      <div className="text-[12px] text-[var(--ed-soft)]">
                        <SiteText
                          tkey={`about.edu.${eduIdx}.major`}
                          fallback={edu.major}
                          label={`학력 ${eduIdx + 1} 전공`}
                        />
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-[var(--ed-hair)]">
                  <span className="ed-eyebrow">
                    <SiteText tkey="about.label.tools" fallback="TOOLS" label="툴 라벨" />
                  </span>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {TOOLS.map((tool, idx) => (
                      <span
                        key={tool.name}
                        className="inline-flex items-center gap-1.5 border border-[var(--ed-hair)] px-2.5 py-1.5 text-[12px] text-[var(--ed-ink)]"
                      >
                        <span className="w-1 h-1 rounded-full bg-[var(--ed-accent)]" />
                        <SiteText
                          tkey={`about.tool.${idx}.name`}
                          fallback={tool.name}
                          label={`툴 ${idx + 1} 이름`}
                          className="ed-mono text-[12px] tracking-[0.02em]"
                        />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* AI 제작 방식 — 툴 나열이 아니라 일하는 방식으로 보여 줍니다 */}
            <div className="mt-5 border border-[var(--ed-hair)] bg-[var(--ed-panel)] p-4 md:p-5">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[var(--ed-accent)] shrink-0" />
                <span className="ed-mono text-[12px] tracking-[0.16em] text-[var(--ed-accent)]">
                  <SiteText
                    tkey="about.ai.title"
                    fallback="AI TOOLS (필요 시)"
                    label="ABOUT AI 라벨"
                  />
                </span>
              </div>
              <p className="mt-2 text-[12px] leading-[1.9] text-[var(--ed-soft)]">
                <SiteText
                  tkey="about.ai.desc"
                  fallback="기본 작업은 직접 기획·디자인·편집하고, 필요할 때 생성형 AI로 이미지·영상 시안을 보탭니다."
                  label="ABOUT AI 설명"
                  multiline
                />
              </p>
            </div>

            <div className="mt-4 flex justify-end">
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  if (isHomeInlineEditMode) return;
                  navigateTo('about');
                }}
                className="group inline-flex items-center gap-2 ed-mono text-[12px] tracking-[0.14em] uppercase text-[var(--ed-ink)] border-b border-[var(--ed-ink)] pb-1 hover:text-[var(--ed-accent)] hover:border-[var(--ed-accent)] transition-colors cursor-pointer"
              >
                <SiteText
                  tkey="about.cta"
                  fallback="경력 · 학력 자세히 보기"
                  label="ABOUT 상세 버튼"
                />
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
