import React from 'react';
import { useStudio } from '../context/StudioContext';
import { Contact } from '../components/Contact';

/**
 * CONTACT 페이지 — 채용·면접 연락처.
 *  예전의 "빠르고 정확한 견적을 위한 준비 팁"(제품 사진·예산·론칭 일정)은
 *  외주 문의용이라 회사 지원 포트폴리오에서는 걷어냈습니다.
 */
export const ContactPage: React.FC = () => {
  const { navigateTo } = useStudio();

  return (
    <div className="py-12 md:py-20 animate-in fade-in duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Breadcrumb */}
        <div className="space-y-4 max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400">
            <button onClick={() => navigateTo('home')} className="hover:text-white transition-colors cursor-pointer">
              HOME
            </button>
            <span className="text-zinc-600">/</span>
            <span className="text-blue-400">CONTACT</span>
          </div>
        </div>

        <div className="border-t border-zinc-850">
          <Contact />
        </div>
      </div>
    </div>
  );
};
