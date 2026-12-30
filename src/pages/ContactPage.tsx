import React from 'react';
import { useStudio } from '../context/StudioContext';
import { Contact } from '../components/Contact';
import { SiteText } from '../components/editable/SiteText';

/**
 * CONTACT 페이지 — 채용·면접 연락처.
 *  예전의 "빠르고 정확한 견적을 위한 준비 팁"(제품 사진·예산·론칭 일정)은
 *  외주 문의용이라 회사 지원 포트폴리오에서는 걷어냈습니다.
 */
export const ContactPage: React.FC = () => {
  const { navigateTo } = useStudio();

  return (
    <div className="py-9 md:py-16 animate-in fade-in duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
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
            <SiteText tkey="breadcrumb.contact" fallback="CONTACT (연락처)" label="브레드크럼 연락처" />
          </span>
        </div>

        <div className="mt-6 md:mt-10 border-t border-zinc-850 pt-6 md:pt-10">
          <Contact pageMode />
        </div>
      </div>
    </div>
  );
};
