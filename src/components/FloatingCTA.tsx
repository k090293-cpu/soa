import React, { useState, useEffect } from 'react';
import { useStudio } from '../context/StudioContext';
import { ArrowUpRight } from 'lucide-react';
import { SiteText } from './editable/SiteText';

export const FloatingCTA: React.FC = () => {
  const { navigateTo, isHomeInlineEditMode } = useStudio();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down past hero (e.g. 350px)
      setIsVisible(window.scrollY > 350);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 편집 모드에서는 화면 아래 편집 바와 겹치지 않도록 숨깁니다.
  if (!isVisible || isHomeInlineEditMode) return null;

  return (
    <div className="fixed bottom-5 right-5 z-30 animate-in fade-in slide-in-from-bottom-4 duration-200">
      <a
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          navigateTo('contact');
        }}
        className="group flex items-center gap-2 bg-[var(--ed-ink)] text-[var(--ed-paper)] border border-[var(--ed-ink)] px-4 py-3 hover:bg-[var(--ed-accent)] hover:border-[var(--ed-accent)] transition-colors cursor-pointer"
        aria-label="채용·면접 관련 연락처"
      >
        <span className="w-1.5 h-1.5 bg-[var(--ed-accent)] group-hover:bg-[var(--ed-paper)] transition-colors" />
        <span className="ed-mono text-[10px] tracking-[0.14em] uppercase">
          <SiteText tkey="floating.cta" fallback="연락하기" label="플로팅 버튼" />
        </span>
        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </a>
    </div>
  );
};
