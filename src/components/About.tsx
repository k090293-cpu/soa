import React from 'react';
import { useStudio } from '../context/StudioContext';
import { Layout, Video, Zap, CheckCircle2, Shield, Layers, Award, ArrowRight } from 'lucide-react';
import { SiteText } from './editable/SiteText';
import { ABOUT_COPY, CAREER_STRENGTHS } from '../data/interviewContent';

/**
 * 홈 화면의 ABOUT 요약 섹션 — 디자이너 소개와 실무 역량.
 *  견적·클라이언트 신뢰를 앞세우던 문구를, 실제 근무 경력에서 나온 역량 중심으로 바꿨습니다.
 */
export const About: React.FC = () => {
  const { menuContent, navigateTo, isHomeInlineEditMode } = useStudio();
  const aboutData = menuContent.about;

  const icons = [Layout, Video, Layers, Zap, Shield, Award];

  const strengthsList =
    aboutData.strengths && aboutData.strengths.length > 0
      ? aboutData.strengths
      : CAREER_STRENGTHS;

  /* 실제로 쓰는 툴만 — 3D(Cinema 4D)는 사용하지 않아 제외 */
  const tools = [
    { name: 'Photoshop', role: '제품 컷 보정·합성 & 상세페이지 이미지' },
    { name: 'Illustrator', role: '배너·팝업 벡터 그래픽 & 타이포그래피' },
    { name: 'Premiere Pro', role: '쇼츠·릴스 세로형 컷편집' },
    { name: 'After Effects', role: '모션 그래픽 & 키네틱 타이포' },
    { name: 'Figma', role: '상세페이지 레이아웃 & 시안 공유' },
    { name: 'ChatGPT', role: '프롬프트·AI 이미지·카피 초안' },
  ];

  return (
    <section id="about" className="py-20 md:py-28 border-t border-zinc-850 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            <SiteText tkey="about.kicker" fallback="02. ABOUT" label="ABOUT 킥커" />
          </div>

          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight whitespace-pre-line"
            style={{ textWrap: 'balance' }}
          >
            <SiteText
              tkey="about.headerTitle"
              fallback={aboutData.headerTitle || ABOUT_COPY.headerTitle}
              label="ABOUT 제목"
              multiline
            />
          </h2>

          <p className="text-zinc-400 text-base leading-relaxed whitespace-pre-line">
            <SiteText
              tkey="about.headerSubtitle"
              fallback={aboutData.headerSubtitle || ABOUT_COPY.headerSubtitle}
              label="ABOUT 부제목"
              multiline
            />
          </p>
        </div>

        {/* Core Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {strengthsList.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={idx}
                className="p-6 md:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/80 transition-all duration-200 space-y-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-950/40 border border-blue-900/50 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                  <SiteText
                    tkey={`about.strength.${idx}.title`}
                    fallback={item.title}
                    label={`강점 ${idx + 1} 제목`}
                  />
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  <SiteText
                    tkey={`about.strength.${idx}.desc`}
                    fallback={item.desc}
                    label={`강점 ${idx + 1} 설명`}
                    multiline
                  />
                </p>
              </div>
            );
          })}
        </div>

        {/* Tool Stack */}
        <div className="p-8 rounded-2xl bg-zinc-950 border border-zinc-850">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-zinc-800/80">
            <div>
              <h3 className="text-base font-bold text-white">
                <SiteText
                  tkey="about.toolTitle"
                  fallback="작업에 쓰는 소프트웨어"
                  label="툴 섹션 제목"
                />
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                <SiteText
                  tkey="about.toolDesc"
                  fallback="상세페이지·배너는 포토샵과 일러스트, 영상은 프리미어 프로와 애프터 이펙트로 작업합니다."
                  label="툴 섹션 설명"
                  multiline
                />
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-blue-400 font-medium">
              <CheckCircle2 className="w-4 h-4 text-blue-500" />
              <span>기획 · 디자인 · 영상 편집을 직접 진행</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-6">
            {tools.map((t, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-sm font-bold text-zinc-200">
                  <SiteText tkey={`about.tool.${idx}.name`} fallback={t.name} label={`툴 ${idx + 1} 이름`} />
                </div>
                <div className="text-[11px] text-zinc-500 leading-snug">
                  <SiteText tkey={`about.tool.${idx}.role`} fallback={t.role} label={`툴 ${idx + 1} 설명`} multiline />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 flex justify-end">
          <button
            onClick={() => {
              if (isHomeInlineEditMode) return;
              navigateTo('about');
            }}
            className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition-colors cursor-pointer group"
          >
            <span>경력·학력 자세히 보기</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
