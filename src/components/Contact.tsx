import React, { useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { Check, Copy } from 'lucide-react';
import { CONTACT_COPY } from '../data/interviewContent';
import { EditableText } from './editable/EditableText';
import { SiteText } from './editable/SiteText';

/**
 * CONTACT 섹션 — 채용·면접 연락처. 에디토리얼 헤어라인 리스트.
 *
 * [변경 배경]
 *  예전에는 "PROJECT INQUIRY & CONSULTATION / 1:1 맞춤 견적"과 카카오톡 상담 채널이었습니다.
 *  회사 지원용 포트폴리오에서는 채용 담당자가 바로 연락할 수 있는
 *  이메일 · 전화 · 거주지만 간단히 보여 줍니다. (문의 폼은 서버가 없어 보내도 유실되어 제거)
 */
export const Contact: React.FC<{ pageMode?: boolean }> = ({ pageMode = false }) => {
  const { config, menuContent, updateContactContent } = useStudio();
  const contactData = menuContent.contact;

  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(config.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="contact"
      className={pageMode ? 'relative' : 'border-t border-[var(--ed-hair)] py-9 md:py-20 relative'}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Heading */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2">
              <span className="ed-mono text-[12px] tracking-[0.18em] text-[var(--ed-accent)]">
                <SiteText tkey="contact.number" fallback="07" label="CONTACT 섹션 번호" />
              </span>
              <span className="ed-eyebrow">
                <SiteText tkey="contact.kicker" fallback="CONTACT (연락처)" label="CONTACT 킥커" />
              </span>
            </div>

            <h2 className="mt-3 ed-display text-[var(--ed-ink)] text-[clamp(36px,10.5vw,132px)] lg:text-[clamp(36px,calc(10vw_-_31px),113px)] leading-[0.82] tracking-[-0.05em] flex flex-wrap items-baseline gap-x-3">
              <EditableText
                value={contactData.headerTitle || CONTACT_COPY.title}
                onSave={(v) => updateContactContent({ headerTitle: v })}
                label="CONTACT 제목"
                multiline
              />
              <span className="ed-mono text-[13px] sm:text-[15px] font-normal leading-none tracking-[0.14em] text-[var(--ed-muted)]">
                (연락처)
              </span>
            </h2>

            <p className="mt-5 text-[15px] font-semibold text-[var(--ed-ink)]">
              <EditableText
                value={contactData.headerSubtitle || CONTACT_COPY.subtitle}
                onSave={(v) => updateContactContent({ headerSubtitle: v })}
                label="CONTACT 부제목"
              />
            </p>

            <p
              className="mt-2 text-[14px] leading-[1.9] text-[var(--ed-muted)] whitespace-pre-line max-w-lg"
              style={{ wordBreak: 'keep-all' }}
            >
              <EditableText
                value={contactData.introDescription || CONTACT_COPY.intro}
                onSave={(v) => updateContactContent({ introDescription: v })}
                label="CONTACT 설명"
                multiline
              />
            </p>
          </div>

          {/* 연락 채널 */}
          <div className="lg:col-span-6">
            <div className="border-t-2 border-[var(--ed-ink)]">
              {/* Email */}
              <div className="flex items-center gap-3 border-b border-[var(--ed-hair)] py-4">
                <span className="ed-mono text-[12px] leading-tight tracking-[0.14em] text-[var(--ed-muted)] w-[58px] shrink-0">
                  <SiteText tkey="contact.label.email" fallback="EMAIL" label="이메일 라벨" />
                  <span className="block text-[12px] leading-tight tracking-[-0.02em]">(이메일)</span>
                </span>
                <a
                  href={`mailto:${config.email}`}
                  className="flex-1 min-w-0 text-[14px] sm:text-[15px] font-medium text-[var(--ed-ink)] truncate hover:text-[var(--ed-accent)] transition-colors"
                >
                  {config.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="shrink-0 flex items-center gap-1 border border-[var(--ed-hair)] px-2 py-1 ed-mono text-[12px] tracking-[0.1em] text-[var(--ed-soft)] hover:border-[var(--ed-ink)] hover:text-[var(--ed-ink)] transition-colors cursor-pointer"
                  title="이메일 복사"
                >
                  {copiedEmail ? <Check className="w-3 h-3 text-[var(--ed-accent)]" /> : <Copy className="w-3 h-3" />}
                  {copiedEmail ? 'COPIED (복사됨)' : 'COPY (복사)'}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 border-b border-[var(--ed-hair)] py-4">
                <span className="ed-mono text-[12px] leading-tight tracking-[0.14em] text-[var(--ed-muted)] w-[58px] shrink-0">
                  <SiteText tkey="contact.label.phone" fallback="PHONE" label="전화 라벨" />
                  <span className="block text-[12px] leading-tight tracking-[-0.02em]">(전화)</span>
                </span>
                <a
                  href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`}
                  className="flex-1 min-w-0 text-[14px] sm:text-[15px] font-medium text-[var(--ed-ink)] truncate hover:text-[var(--ed-accent)] transition-colors"
                >
                  {config.phone}
                </a>
                <span className="shrink-0 ed-mono text-[12px] text-[var(--ed-muted)]">
                  <SiteText
                    tkey="contact.phoneHours"
                    fallback="평일 09:00 — 18:00"
                    label="전화 가능 시간"
                  />
                </span>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 border-b border-[var(--ed-hair)] py-4">
                <span className="ed-mono text-[12px] leading-tight tracking-[0.14em] text-[var(--ed-muted)] w-[58px] shrink-0">
                  <SiteText tkey="contact.label.base" fallback="BASE" label="거주지 라벨" />
                  <span className="block text-[12px] leading-tight tracking-[-0.02em]">(거주지)</span>
                </span>
                <span className="flex-1 min-w-0 text-[14px] sm:text-[15px] font-medium text-[var(--ed-ink)] truncate">
                  <SiteText
                    tkey="contact.locationValue"
                    fallback={CONTACT_COPY.locationValue}
                    label="거주지 값"
                  />
                </span>
                <span className="shrink-0 ed-mono text-[12px] text-[var(--ed-muted)]">
                  <SiteText
                    tkey="contact.locationNote"
                    fallback={`${CONTACT_COPY.locationLabel} · 제주 기반`}
                    label="거주지 설명"
                  />
                </span>
              </div>
            </div>

            {/* 회신 안내 */}
            <div className="mt-6 border border-[var(--ed-hair)] bg-[var(--ed-panel)] p-4">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[var(--ed-accent)] shrink-0" />
                <span className="ed-mono text-[12px] tracking-[0.16em] text-[var(--ed-accent)]">
                  <SiteText
                    tkey="contact.pledgeTitle"
                    fallback={CONTACT_COPY.pledgeTitle}
                    label="회신 안내 제목"
                  />
                </span>
              </div>
              <p className="mt-2 text-[12px] leading-[1.8] text-[var(--ed-muted)] whitespace-pre-line">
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
      </div>
    </section>
  );
};
