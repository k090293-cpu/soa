import React from 'react';
import { useStudio } from '../context/StudioContext';
import { ArrowUpRight } from 'lucide-react';
import {
  CAREER_PRIMARY as careerMilestones,
  CAREER_EARLIER as earlierCareer,
  EDUCATION as education,
  CERTIFICATES as certificates,
  AWARDS_TRAINING as awardsTraining,
  TOOLS as toolMatrix,
} from '../data/profileFacts';
import { EditableText } from '../components/editable/EditableText';
import { SiteText } from '../components/editable/SiteText';
import { SiteImage } from '../components/editable/SiteImage';

/**
 * ABOUT 페이지 — 경력·학력·역량·툴을 한 번에 보는 상세 화면.
 *
 * 편집 규칙(관리자 "화면에서 편집" 모드):
 *  · 데이터 필드가 있는 값(제목·소개문·철학·역량 카드) → EditableText 로 그 필드를 직접 수정
 *  · 코드 기본값만 있는 값(라벨·경력 행·학력·툴) → SiteText
 *  · 홈 ABOUT 섹션과 같은 저장 키를 쓰므로 한쪽에서 고치면 양쪽에 함께 반영됩니다.
 */
export const AboutPage: React.FC = () => {
  const { navigateTo, menuContent, updateAboutContent, updateAboutStrength } = useStudio();
  const aboutData = menuContent.about;

  const coreStrengths = aboutData.strengths && aboutData.strengths.length > 0
    ? aboutData.strengths
    : [];

  return (
    <div className="py-9 md:py-20 animate-in fade-in duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Breadcrumb & Page Header */}
        <div className="space-y-4 max-w-4xl">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-zinc-400">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
              className="inline-flex items-center min-h-[44px] px-3 -ml-3 rounded-full border border-zinc-800 bg-zinc-900/70 text-[13px] font-semibold text-zinc-200 hover:text-white hover:border-zinc-600 transition-colors cursor-pointer sm:min-h-0 sm:px-0 sm:-ml-0 sm:rounded-none sm:border-0 sm:bg-transparent"
            >
              <SiteText tkey="breadcrumb.home" fallback="HOME (홈)" label="브레드크럼 홈" />
            </a>
            <span className="text-zinc-600">/</span>
            <span className="text-blue-400">
              <SiteText tkey="breadcrumb.about" fallback="ABOUT ME (소개)" label="브레드크럼 소개" />
            </span>
          </div>

          <h1 className="font-display text-[28px] sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1] whitespace-pre-line">
            <EditableText
              value={aboutData.headerTitle || '디자이너 김소아'}
              onSave={(v) => updateAboutContent({ headerTitle: v })}
              label="ABOUT 페이지 제목"
              multiline
            />
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal pt-2 whitespace-pre-line">
            <EditableText
              value={aboutData.introNarrative || ''}
              onSave={(v) => updateAboutContent({ introNarrative: v })}
              label="ABOUT 페이지 소개문"
              multiline
            />
          </p>
        </div>

        {/* Narrative & Studio Philosophy Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-t border-zinc-850 pt-16">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-[13px] font-bold text-blue-400 tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>
                <SiteText
                  tkey="aboutPage.philosophy.eyebrow"
                  fallback="PHILOSOPHY & VISION (철학 & 비전)"
                  label="철학 영문 라벨"
                />
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight whitespace-pre-line">
              <EditableText
                value={aboutData.philosophyTitle || ''}
                onSave={(v) => updateAboutContent({ philosophyTitle: v })}
                label="철학 제목"
                multiline
              />
            </h2>

            <div className="space-y-4 text-[15px] text-zinc-400 leading-relaxed whitespace-pre-line">
              <p>
                <EditableText
                  value={aboutData.philosophyText1 || ''}
                  onSave={(v) => updateAboutContent({ philosophyText1: v })}
                  label="철학 문단 1"
                  multiline
                />
              </p>
              <p>
                <EditableText
                  value={aboutData.philosophyText2 || ''}
                  onSave={(v) => updateAboutContent({ philosophyText2: v })}
                  label="철학 문단 2"
                  multiline
                />
              </p>
              <p>
                <EditableText
                  value={aboutData.philosophyText3 || ''}
                  onSave={(v) => updateAboutContent({ philosophyText3: v })}
                  label="철학 문단 3"
                  multiline
                />
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4 text-[13px]">
              <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="font-bold text-white text-base font-display">
                  <SiteText tkey="aboutPage.stat.0.value" fallback="7년 0개월" label="통계 1 값" />
                </div>
                <div className="text-zinc-400 text-[13px] mt-0.5">
                  <SiteText
                    tkey="aboutPage.stat.0.label"
                    fallback="브랜드 사내 디자인 실무"
                    label="통계 1 설명"
                  />
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="font-bold text-white text-base font-display">
                  <SiteText tkey="aboutPage.stat.1.value" fallback="7개사" label="통계 2 값" />
                </div>
                <div className="text-zinc-400 text-[13px] mt-0.5">
                  <SiteText
                    tkey="aboutPage.stat.1.label"
                    fallback="거쳐온 브랜드 사내 디자인"
                    label="통계 2 설명"
                  />
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <div className="font-bold text-white text-base font-display">
                  <SiteText tkey="aboutPage.stat.2.value" fallback="4개 분야" label="통계 3 값" />
                </div>
                <div className="text-zinc-400 text-[13px] mt-0.5">
                  <SiteText
                    tkey="aboutPage.stat.2.label"
                    fallback="상세페이지 · 배너 · 숏폼 · AI 이미지·영상"
                    label="통계 3 설명"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 p-2 shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-zinc-900">
                <SiteImage
                  ikey="about.photo"
                  fallback="/profile-soa.jpg"
                  label="프로필 사진 교체"
                  alt="디자이너 김소아 프로필 사진"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-4 space-y-1">
                <div className="text-[13px] font-bold text-white">
                  <SiteText
                    tkey="aboutPage.photo.name"
                    fallback="KIM SOA — VISUAL & VIDEO DESIGNER (시각·영상 디자이너)"
                    label="사진 이름 라벨"
                  />
                </div>
                <div className="text-[12px] text-zinc-500">
                  <SiteText
                    tkey="aboutPage.photo.desc"
                    fallback="기획 · 디자인 · 영상 편집 · AI 제작을 직접 진행하는 디자이너"
                    label="사진 설명"
                    multiline
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Career & Experience Timeline */}
        <div className="space-y-8 border-t border-zinc-850 pt-16">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-[13px] font-bold text-blue-400 tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>
                <SiteText
                  tkey="aboutPage.career.eyebrow"
                  fallback="EXPERIENCE ROADMAP (경력 로드맵)"
                  label="경력 영문 라벨"
                />
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              <SiteText
                tkey="aboutPage.career.title"
                fallback="실무 경력 7년 0개월"
                label="경력 제목"
              />
            </h2>
            <p className="text-[13px] sm:text-[15px] text-zinc-400">
              <SiteText
                tkey="aboutPage.career.desc"
                fallback="가구·아동복 브랜드와 (주) 인트로제주, 나는제주다(주)의 사내 디자이너로 일하며 상세페이지·프로모션 배너·숏폼·홍보 영상을 직접 만들어 왔습니다."
                label="경력 설명"
                multiline
              />
            </p>
          </div>

          <div className="space-y-4">
            {careerMilestones.map((item, idx) => (
              <div
                key={idx}
                className="p-6 md:p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-6"
              >
                <div className="md:w-1/4 space-y-1 shrink-0">
                  <span className="font-mono text-[13px] font-bold text-blue-400 block">
                    <SiteText
                      tkey={`about.career.${idx}.period`}
                      fallback={item.period}
                      label={`경력 ${idx + 1} 기간`}
                    />
                  </span>
                  <strong className="text-[15px] font-bold text-white block">
                    <SiteText
                      tkey={`about.career.${idx}.company`}
                      fallback={item.company}
                      label={`경력 ${idx + 1} 회사`}
                    />
                  </strong>
                  <span className="text-[13px] text-zinc-400 block">
                    <SiteText
                      tkey={`about.career.${idx}.role`}
                      fallback={item.role}
                      label={`경력 ${idx + 1} 역할`}
                    />
                  </span>
                  <span className="inline-block mt-1 text-[12px] font-mono text-zinc-500 border border-zinc-800 rounded px-1.5 py-0.5">
                    <SiteText
                      tkey={`about.career.${idx}.duration`}
                      fallback={item.duration}
                      label={`경력 ${idx + 1} 개월`}
                    />
                  </span>
                </div>
                <div className="md:w-3/4">
                  <p className="text-[13px] sm:text-[15px] text-zinc-300 leading-relaxed">
                    <SiteText
                      tkey={`about.career.${idx}.desc`}
                      fallback={item.desc}
                      label={`경력 ${idx + 1} 설명`}
                      multiline
                    />
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 이전 경력 — 기간·회사·역할과 짧은 업무 설명 */}
          <div className="rounded-2xl bg-zinc-950 border border-zinc-800/80 overflow-hidden">
            <div className="px-5 md:px-6 py-3 border-b border-zinc-800/80 text-[12px] font-bold text-zinc-400 tracking-wider">
              <SiteText tkey="aboutPage.earlier.title" fallback="이전 경력" label="이전 경력 제목" />
            </div>
            <ul className="divide-y divide-zinc-800/60">
              {earlierCareer.map((item, idx) => (
                <li key={item.company} className="px-5 md:px-6 py-3 text-[13px]">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="font-mono text-zinc-400 w-[150px] shrink-0">
                      <SiteText
                        tkey={`about.earlier.${idx}.period`}
                        fallback={item.period}
                        label={`이전 경력 ${idx + 1} 기간`}
                      />
                    </span>
                    <span className="font-semibold text-zinc-200 flex-1 min-w-[120px]">
                      <SiteText
                        tkey={`about.earlier.${idx}.company`}
                        fallback={item.company}
                        label={`이전 경력 ${idx + 1} 회사`}
                      />
                      <span className="ml-2 text-[12px] font-normal text-zinc-400">
                        <SiteText
                          tkey={`about.earlier.${idx}.role`}
                          fallback={item.role}
                          label={`이전 경력 ${idx + 1} 역할`}
                        />
                      </span>
                    </span>
                    <span className="font-mono text-[12px] text-zinc-500">
                      <SiteText
                        tkey={`about.earlier.${idx}.duration`}
                        fallback={item.duration}
                        label={`이전 경력 ${idx + 1} 개월`}
                      />
                    </span>
                  </div>
                  {item.desc && (
                    <p className="mt-1.5 md:pl-[166px] text-[12px] sm:text-[13px] text-zinc-400 leading-relaxed">
                      <SiteText
                        tkey={`about.earlier.${idx}.desc`}
                        fallback={item.desc}
                        label={`이전 경력 ${idx + 1} 설명`}
                        multiline
                      />
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* 학력 */}
          <div className="rounded-2xl bg-zinc-950 border border-zinc-800/80 overflow-hidden">
            <div className="px-5 md:px-6 py-3 border-b border-zinc-800/80 text-[12px] font-bold text-zinc-400 tracking-wider">
              <SiteText tkey="aboutPage.edu.title" fallback="학력" label="학력 제목" />
            </div>
            <ul className="divide-y divide-zinc-800/60">
              {education.map((item, idx) => (
                <li
                  key={item.school}
                  className="px-5 md:px-6 py-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]"
                >
                  <span className="font-mono text-zinc-400 w-[150px] shrink-0">
                    <SiteText
                      tkey={`about.edu.${idx}.period`}
                      fallback={item.period}
                      label={`학력 ${idx + 1} 기간`}
                    />
                  </span>
                  <span className="font-semibold text-zinc-200 flex-1 min-w-[120px]">
                    <SiteText
                      tkey={`about.edu.${idx}.school`}
                      fallback={item.school}
                      label={`학력 ${idx + 1} 학교`}
                    />
                  </span>
                  <span className="text-[12px] text-zinc-500">
                    <SiteText
                      tkey={`about.edu.${idx}.major`}
                      fallback={item.major}
                      label={`학력 ${idx + 1} 전공`}
                    />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* 자격증 · 수상 · 교육 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-zinc-950 border border-zinc-800/80 overflow-hidden">
              <div className="px-5 md:px-6 py-3 border-b border-zinc-800/80 text-[12px] font-bold text-zinc-400 tracking-wider">
                <SiteText tkey="aboutPage.cert.title" fallback="자격증" label="자격증 제목" />
              </div>
              <ul className="divide-y divide-zinc-800/60">
                {certificates.map((item, idx) => (
                  <li
                    key={item.name}
                    className="px-5 md:px-6 py-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]"
                  >
                    <span className="font-mono text-zinc-400 w-[80px] shrink-0">
                      <SiteText
                        tkey={`about.cert.${idx}.period`}
                        fallback={item.period}
                        label={`자격증 ${idx + 1} 기간`}
                      />
                    </span>
                    <span className="font-semibold text-zinc-200 flex-1 min-w-[120px]">
                      <SiteText
                        tkey={`about.cert.${idx}.name`}
                        fallback={item.name}
                        label={`자격증 ${idx + 1} 이름`}
                      />
                    </span>
                    <span className="text-[12px] text-zinc-500">
                      <SiteText
                        tkey={`about.cert.${idx}.issuer`}
                        fallback={item.issuer}
                        label={`자격증 ${idx + 1} 발급처`}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-zinc-950 border border-zinc-800/80 overflow-hidden">
              <div className="px-5 md:px-6 py-3 border-b border-zinc-800/80 text-[12px] font-bold text-zinc-400 tracking-wider">
                <SiteText tkey="aboutPage.awards.title" fallback="수상 · 교육" label="수상·교육 제목" />
              </div>
              <ul className="divide-y divide-zinc-800/60">
                {awardsTraining.map((item, idx) => (
                  <li
                    key={item.title}
                    className="px-5 md:px-6 py-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]"
                  >
                    <span className="font-mono text-zinc-400 w-[80px] shrink-0">
                      <SiteText
                        tkey={`about.award.${idx}.period`}
                        fallback={item.period}
                        label={`수상·교육 ${idx + 1} 기간`}
                      />
                    </span>
                    <span className="font-semibold text-zinc-200 flex-1 min-w-[120px]">
                      <SiteText
                        tkey={`about.award.${idx}.title`}
                        fallback={item.title}
                        label={`수상·교육 ${idx + 1} 이름`}
                      />
                    </span>
                    <span className="text-[12px] text-zinc-500">
                      <SiteText
                        tkey={`about.award.${idx}.detail`}
                        fallback={item.detail}
                        label={`수상·교육 ${idx + 1} 상세`}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Core Strengths Grid */}
        <div className="space-y-8 border-t border-zinc-850 pt-16">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-[13px] font-bold text-blue-400 tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>
                <SiteText
                  tkey="aboutPage.strengths.eyebrow"
                  fallback="CORE CAPABILITIES (핵심 역량)"
                  label="역량 영문 라벨"
                />
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              <SiteText
                tkey="aboutPage.strengths.title"
                fallback="실무에서 다뤄 온 6가지"
                label="역량 제목"
              />
            </h2>
            <p className="text-[13px] sm:text-[15px] text-zinc-400">
              <SiteText
                tkey="aboutPage.strengths.desc"
                fallback="브랜드 사내 디자이너로 상세페이지·배너·프로모션·숏폼을 만들며 쌓은 역량입니다."
                label="역량 설명"
                multiline
              />
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreStrengths.map((item) => (
              <div
                key={item.id}
                className="p-7 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-3"
              >
                <span className="font-mono text-[13px] font-bold text-blue-400 block">
                  <EditableText
                    value={item.number}
                    onSave={(v) => updateAboutStrength(item.id, { number: v })}
                    label="역량 번호"
                  />
                  .
                </span>
                <h3 className="text-base font-bold text-white">
                  <EditableText
                    value={item.title}
                    onSave={(v) => updateAboutStrength(item.id, { title: v })}
                    label="역량 제목"
                  />
                </h3>
                <p className="text-[13px] text-zinc-400 leading-relaxed">
                  <EditableText
                    value={item.desc}
                    onSave={(v) => updateAboutStrength(item.id, { desc: v })}
                    label="역량 설명"
                    multiline
                  />
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Specialized Software Matrix */}
        <div className="space-y-8 border-t border-zinc-850 pt-16">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-[13px] font-bold text-blue-400 tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span>
                <SiteText
                  tkey="aboutPage.tools.eyebrow"
                  fallback="TOOL STACK & EXPERTISE (툴 스택 & 활용 역량)"
                  label="툴 영문 라벨"
                />
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              <SiteText
                tkey="aboutPage.tools.title"
                fallback="작업에 쓰는 소프트웨어"
                label="툴 제목"
              />
            </h2>
            <p className="text-[13px] sm:text-[15px] text-zinc-400">
              <SiteText
                tkey="aboutPage.tools.desc"
                fallback="상세페이지·배너는 포토샵과 일러스트, 영상은 프리미어 프로와 애프터 이펙트로 작업합니다. 쇼핑몰 운영은 Cafe24와 스마트스토어를 활용하고, AI 이미지·영상은 생성형 AI로 제작합니다."
                label="툴 설명"
                multiline
              />
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {toolMatrix.map((tool, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-[15px] font-bold text-white">
                    <SiteText
                      tkey={`about.tool.${idx}.name`}
                      fallback={tool.name}
                      label={`툴 ${idx + 1} 이름`}
                    />
                  </h4>
                  <span className="text-[12px] font-mono font-semibold text-blue-400 bg-blue-950/60 px-2 py-0.5 rounded border border-blue-900/50">
                    <SiteText
                      tkey={`about.tool.${idx}.level`}
                      fallback={tool.level}
                      label={`툴 ${idx + 1} 분류`}
                    />
                  </span>
                </div>
                <p className="text-[13px] text-zinc-400 leading-relaxed">
                  <SiteText
                    tkey={`about.tool.${idx}.desc`}
                    fallback={tool.desc}
                    label={`툴 ${idx + 1} 설명`}
                    multiline
                  />
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-blue-950/60 via-zinc-900 to-zinc-950 border border-blue-900/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">
              <SiteText
                tkey="aboutPage.cta.title"
                fallback="작업물과 경력을 함께 보실 수 있습니다"
                label="ABOUT 하단 CTA 제목"
              />
            </h3>
            <p className="text-[13px] sm:text-[15px] text-zinc-400">
              <SiteText
                tkey="aboutPage.cta.desc"
                fallback="채용·면접 관련 연락은 CONTACT에 있는 이메일이나 전화로 주시면 확인 후 회신드립니다."
                label="ABOUT 하단 CTA 설명"
                multiline
              />
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#works"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('works');
              }}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white text-[13px] font-bold rounded-xl transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-blue-600/30 whitespace-nowrap"
            >
              <SiteText tkey="aboutPage.cta.primary" fallback="포트폴리오 보기" label="ABOUT CTA 버튼" />
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('contact');
              }}
              className="px-5 py-3.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[13px] font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <SiteText tkey="aboutPage.cta.secondary" fallback="연락처 보기" label="ABOUT 보조 버튼" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
