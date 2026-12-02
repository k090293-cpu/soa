import React, { useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { CheckCircle2, Copy, Check, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_COPY } from '../data/interviewContent';
import { EditableText } from './editable/EditableText';

/**
 * CONTACT 섹션 — 채용·면접 연락처.
 *
 * [변경 배경]
 *  예전에는 "PROJECT INQUIRY & CONSULTATION / 1:1 맞춤 견적"과 카카오톡 상담 채널이었습니다.
 *  회사 지원용 포트폴리오에서는 채용 담당자가 바로 연락할 수 있는
 *  이메일 · 전화 · 거주지만 간단히 보여 줍니다. (문의 폼은 서버가 없어 보내도 유실되어 제거)
 */
export const Contact: React.FC = () => {
  const { config, menuContent, updateContactContent } = useStudio();
  const contactData = menuContent.contact;

  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(config.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-zinc-850 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span>{CONTACT_COPY.kicker}</span>
          </div>

          <h2
            className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight whitespace-pre-line"
            style={{ textWrap: 'balance' }}
          >
            <EditableText
              value={contactData.headerTitle || CONTACT_COPY.title}
              onSave={(v) => updateContactContent({ headerTitle: v })}
              label="CONTACT 제목"
              multiline
            />
          </h2>

          <p className="text-base text-zinc-200 font-semibold">
            <EditableText
              value={contactData.headerSubtitle || CONTACT_COPY.subtitle}
              onSave={(v) => updateContactContent({ headerSubtitle: v })}
              label="CONTACT 부제목"
            />
          </p>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed whitespace-pre-line">
            <EditableText
              value={contactData.introDescription || CONTACT_COPY.intro}
              onSave={(v) => updateContactContent({ introDescription: v })}
              label="CONTACT 설명"
              multiline
            />
          </p>
        </div>

        {/* 연락 채널 — 이메일 · 전화 · 거주지 */}
        <div className="max-w-3xl rounded-2xl bg-zinc-900/50 border border-zinc-800/80 p-8 space-y-5">
          <div className="space-y-4">
            {/* Email */}
            <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-850 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-blue-950/60 border border-blue-900/40 flex items-center justify-center text-blue-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-zinc-500">이메일</div>
                  <a
                    href={`mailto:${config.email}`}
                    className="text-sm font-semibold text-zinc-200 break-all hover:text-blue-400 transition-colors"
                  >
                    {config.email}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                title="이메일 복사"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-blue-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span className="text-[11px]">{copiedEmail ? '복사됨' : '복사'}</span>
              </button>
            </div>

            {/* Phone */}
            <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-850 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-blue-950/60 border border-blue-900/40 flex items-center justify-center text-blue-400 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-zinc-500">전화</div>
                  <a
                    href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`}
                    className="text-sm font-semibold text-zinc-200 break-all hover:text-blue-400 transition-colors"
                  >
                    {config.phone}
                  </a>
                </div>
              </div>
              <span className="text-[11px] text-zinc-500 font-mono shrink-0">평일 09:00 – 18:00</span>
            </div>

            {/* Location */}
            <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-850 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-blue-950/60 border border-blue-900/40 flex items-center justify-center text-blue-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-zinc-500">{CONTACT_COPY.locationLabel}</div>
                  <div className="text-sm font-semibold text-zinc-200">{CONTACT_COPY.locationValue}</div>
                </div>
              </div>
              <span className="text-[11px] text-zinc-500 shrink-0">제주 기반</span>
            </div>
          </div>

          {/* 회신 안내 */}
          <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-900/30 text-xs space-y-1.5 text-zinc-300">
            <div className="flex items-center gap-1.5 font-bold text-blue-400">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
              <span>{CONTACT_COPY.pledgeTitle}</span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-relaxed whitespace-pre-line">
              <EditableText
                value={contactData.responsePledge || CONTACT_COPY.pledgeText}
                onSave={(v) => updateContactContent({ responsePledge: v })}
                label="회신 안내"
                multiline
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
