import React from 'react';
import {
  PERFORMANCE_BASIS,
  PERFORMANCE_CHANNELS,
  type PerformanceChannel,
} from '../data/performance';

/**
 * PERFORMANCE 섹션 — 채널 운영 성과 및 성과표.
 *
 * [배치] 홈 <Works /> 바로 아래 (HomePage 의 works 섹션 안).
 *
 * 에디토리얼 톤 유지:
 *  · 웜 라이트그레이(#F2F2EF) 종이 위 1px 헤어라인, 모노 라벨, 레드 포인트만 사용
 *  · 최소 글씨 12px 이상
 *  · 데스크톱(lg+)은 6열 성과표, 모바일은 카드 스택으로 전환해 가로 넘침을 막습니다
 *  · 수치는 src/data/performance.ts 의 원문 값만 그대로 출력합니다 (임의 추정 없음)
 */

const NoteLines: React.FC<{ lines: string[] }> = ({ lines }) => (
  <>
    {lines.map((line) => (
      <div key={line} className="text-[12px] leading-[1.55] text-[var(--ed-muted)]">
        {line}
      </div>
    ))}
  </>
);

const SummaryCard: React.FC<{ channel: PerformanceChannel }> = ({ channel: c }) => (
  <article className="border border-[var(--ed-hair)] bg-[var(--ed-panel)] p-4">
    <div className="flex items-start gap-2">
      <span className="ed-mono text-[12px] leading-[1.5] text-[var(--ed-accent)]">{c.no}</span>
      <div className="min-w-0">
        <h3 className="font-display text-[17px] font-bold leading-tight tracking-[-0.02em] text-[var(--ed-ink)]">
          {c.name}
        </h3>
        <div className="mt-1 ed-mono text-[12px] leading-snug text-[var(--ed-muted)]">
          {c.platform} · {c.channelName}
        </div>
      </div>
    </div>

    <div className="mt-2 text-[12px] leading-[1.6] text-[var(--ed-muted)]" style={{ wordBreak: 'keep-all' }}>
      {[c.summary.period, ...c.summary.periodNotes].join(' · ')}
    </div>

    <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[var(--ed-hair)] pt-3">
      <div>
        <dt className="ed-mono text-[12px] leading-none text-[var(--ed-muted)]">콘텐츠</dt>
        <dd className="mt-1.5 text-[13px] font-semibold leading-snug text-[var(--ed-ink)]">
          {c.summary.content}
        </dd>
        {c.summary.contentNotes.map((note) => (
          <dd key={note} className="text-[12px] leading-[1.55] text-[var(--ed-muted)]">
            {note}
          </dd>
        ))}
      </div>
      <div>
        <dt className="ed-mono text-[12px] leading-none text-[var(--ed-muted)]">규모</dt>
        <dd className="mt-1.5 text-[13px] font-semibold leading-snug text-[var(--ed-ink)]">
          {c.summary.scale}
        </dd>
      </div>
      <div className="col-span-2">
        <dt className="ed-mono text-[12px] leading-none text-[var(--ed-muted)]">누적 · 핵심 조회수</dt>
        <dd className="mt-1.5 text-[13.5px] font-bold leading-snug text-[var(--ed-ink)]">
          {c.summary.views}
        </dd>
        {c.summary.viewsNotes.map((note) => (
          <dd key={note} className="text-[12px] leading-[1.55] text-[var(--ed-muted)]">
            {note}
          </dd>
        ))}
      </div>
      <div className="col-span-2">
        <dt className="ed-mono text-[12px] leading-none text-[var(--ed-muted)]">주요 지표</dt>
        <dd className="mt-2 space-y-1">
          {c.summary.metrics.map((metric) => (
            <div
              key={metric}
              className="flex items-start gap-1.5 text-[12px] leading-[1.55] text-[var(--ed-soft)]"
              style={{ wordBreak: 'keep-all' }}
            >
              <span className="mt-[7px] inline-block h-1 w-1 shrink-0 rounded-full bg-[var(--ed-accent)]" />
              <span>{metric}</span>
            </div>
          ))}
        </dd>
      </div>
    </dl>
  </article>
);

const DetailCard: React.FC<{ channel: PerformanceChannel }> = ({ channel: c }) => (
  <article className="flex flex-col border-r border-b border-[var(--ed-hair)] bg-[var(--ed-paper)] p-5 sm:p-7 md:p-8">
    {/* 카드 머리 */}
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 ed-mono text-[12px] tracking-[0.12em] text-[var(--ed-muted)]">
          <span className="text-[var(--ed-accent)]">{c.no}</span>
          <span>{c.platform.toUpperCase()}</span>
          <span className="text-[var(--ed-hair)]">/</span>
          <span>{c.channelName}</span>
        </div>
        <h3 className="mt-2 font-display text-[24px] md:text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--ed-ink)]">
          {c.name}
        </h3>
        <p
          className="mt-1.5 text-[13px] leading-relaxed text-[var(--ed-muted)]"
          style={{ wordBreak: 'keep-all' }}
        >
          {c.kind} · {c.periodLine}
        </p>
      </div>

      {c.adFree && (
        <span className="shrink-0 whitespace-nowrap border border-[var(--ed-accent)] px-2.5 py-1 ed-mono text-[12px] tracking-[0.06em] text-[var(--ed-accent)]">
          {PERFORMANCE_BASIS.adFreeLabel}
        </span>
      )}
    </div>

    {/* 핵심 수치 3개 */}
    <div className="mt-5 md:mt-6 grid grid-cols-3 border-t border-b border-[var(--ed-hair)]">
      {c.stats.map((s, idx) => (
        <div
          key={s.label}
          className={`py-4 md:py-5 ${
            idx > 0 ? 'pl-2.5 sm:pl-5 border-l border-[var(--ed-hair)]' : 'pr-2.5 sm:pr-5'
          }`}
        >
          <div className="ed-mono text-[12px] leading-tight tracking-[0.04em] text-[var(--ed-muted)]">
            {s.label}
          </div>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-1 text-[var(--ed-ink)]">
            {s.prefix && (
              <span className="text-[12px] font-semibold text-[var(--ed-muted)]">{s.prefix}</span>
            )}
            <span className="font-display text-[20px] sm:text-[30px] md:text-[34px] font-bold leading-none tracking-[-0.04em] tabular-nums">
              {s.value}
            </span>
            {s.unit && (
              <span className="text-[12px] font-semibold text-[var(--ed-ink-soft)]">{s.unit}</span>
            )}
          </div>
          {s.sub && (
            <div
              className="mt-1.5 text-[12px] leading-snug text-[var(--ed-muted)]"
              style={{ wordBreak: 'keep-all' }}
            >
              {s.sub}
            </div>
          )}
        </div>
      ))}
    </div>

    {/* 상세 지표 */}
    <div className="mt-4 flex-1">
      {c.rowGroups.map((group) => (
        <div key={group.label} className="mt-4 first:mt-0">
          <div className="ed-mono text-[12px] tracking-[0.12em] text-[var(--ed-accent)]">
            {group.label}
          </div>
          <dl className="mt-2 border-t border-[var(--ed-hair)]">
            {group.rows.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-3 border-b border-[var(--ed-hair)] py-2.5"
              >
                <dt
                  className="text-[12.5px] leading-snug text-[var(--ed-muted)]"
                  style={{ wordBreak: 'keep-all' }}
                >
                  {row.label}
                </dt>
                <dd className="text-right text-[13.5px] font-semibold leading-snug text-[var(--ed-ink)] tabular-nums">
                  {row.value}
                  {row.delta && (
                    <span className="ml-1.5 inline-block whitespace-nowrap ed-mono text-[12px] font-medium text-[var(--ed-accent)]">
                      {row.delta}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>

    {/* 최고/대표 콘텐츠 */}
    {c.highlights && c.highlights.length > 0 && (
      <div className="mt-4 border border-[var(--ed-hair)] bg-[var(--ed-paper-2)] px-4 py-3.5">
        <div className="ed-mono text-[12px] tracking-[0.12em] text-[var(--ed-muted)]">
          {c.highlightLabel}
        </div>
        <ul className="mt-2 space-y-2">
          {c.highlights.map((item) => (
            <li key={item.title} className="flex items-baseline justify-between gap-3">
              <span
                className="text-[13px] leading-snug text-[var(--ed-ink-soft)]"
                style={{ wordBreak: 'keep-all' }}
              >
                {item.title}
              </span>
              <span className="shrink-0 whitespace-nowrap ed-mono text-[12px] text-[var(--ed-accent)]">
                {item.value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* 보충 설명 */}
    {c.footnote && (
      <p
        className="mt-4 border-l-2 border-[var(--ed-accent)] pl-3 text-[12.5px] leading-[1.75] text-[var(--ed-ink-soft)]"
        style={{ wordBreak: 'keep-all' }}
      >
        {c.footnote}
      </p>
    )}
  </article>
);

export const Performance: React.FC = () => {
  return (
    <section
      id="performance"
      aria-labelledby="performance-title"
      className="border-t border-[var(--ed-hair)] py-9 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* ── 섹션 머리 ─────────────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8 mb-6 md:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="ed-mono text-[12px] tracking-[0.18em] text-[var(--ed-accent)]">
                03-B
              </span>
              <span className="ed-eyebrow" style={{ fontSize: '12px' }}>
                CHANNEL PERFORMANCE (채널 성과)
              </span>
            </div>

            <h2
              id="performance-title"
              className="mt-3 font-display text-[22px] sm:text-4xl md:text-[2.8rem] font-bold leading-[1.2] tracking-[-0.035em] text-[var(--ed-ink)]"
              style={{ wordBreak: 'keep-all' }}
            >
              광고 없이 만든 채널 성과
              <span className="text-[var(--ed-accent)]">.</span>
            </h2>

            <p
              className="mt-3 text-[14px] leading-[1.85] text-[var(--ed-muted)] max-w-xl"
              style={{ wordBreak: 'keep-all' }}
            >
              유튜브 3개 채널(나는제주다 · 아이탐라TV · 더득TV)과 인스타그램 릴스(@introjeju)를 직접
              운영·제작하며 남긴 기록입니다. 유튜브 3개 채널은 모두 광고 없이 운영했습니다.
            </p>
          </div>

          {/* 기준일 · 운영 원칙 */}
          <div className="self-start lg:self-end border-l-2 border-[var(--ed-accent)] pl-4">
            <div className="flex items-center gap-2 ed-mono text-[12px] tracking-[0.14em] text-[var(--ed-ink)]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--ed-accent)]" />
              기준일
            </div>
            <div className="mt-1 ed-mono text-[12px] leading-[1.8] text-[var(--ed-muted)]">
              <div>유튜브 {PERFORMANCE_BASIS.youtube} 기준</div>
              <div>인스타그램 {PERFORMANCE_BASIS.instagram} 기준</div>
            </div>
            <div className="mt-2 inline-flex items-center gap-1.5 border border-[var(--ed-hair)] bg-[var(--ed-panel)] px-2.5 py-1 text-[12px] leading-none text-[var(--ed-ink-soft)]">
              <span className="inline-block h-1 w-1 rounded-full bg-[var(--ed-accent)]" />
              광고 없이 운영 · 유튜브 3개 채널
            </div>
          </div>
        </div>

        {/* ── 1. 한눈에 보는 성과 요약표 ─────────────────────────────── */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[var(--ed-ink)] pb-2">
          <span className="ed-mono text-[12px] tracking-[0.16em] text-[var(--ed-ink)]">
            PERFORMANCE SUMMARY (성과 요약) — 한눈에 보는 성과표
          </span>
          <span className="ed-mono text-[12px] tracking-[0.12em] text-[var(--ed-muted)]">
            4 CHANNELS (채널 4) · 유튜브 3 · 인스타그램 1
          </span>
        </div>

        {/* 데스크톱: 6열 성과표 */}
        <div className="hidden lg:block">
          <table className="w-full table-fixed border-collapse text-left align-top">
            <colgroup>
              <col className="w-[17%]" />
              <col className="w-[15%]" />
              <col className="w-[15%]" />
              <col className="w-[11%]" />
              <col className="w-[19%]" />
              <col className="w-[23%]" />
            </colgroup>
            <thead>
              <tr className="border-b border-[var(--ed-hair)]">
                {[
                  '채널 · 플랫폼',
                  '운영 기간 · 비고',
                  '콘텐츠',
                  '규모',
                  '누적 · 핵심 조회수',
                  '주요 지표',
                ].map((label) => (
                  <th
                    key={label}
                    scope="col"
                    className="py-3 pr-4 last:pr-0 ed-mono text-[12px] font-normal tracking-[0.08em] text-[var(--ed-muted)]"
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERFORMANCE_CHANNELS.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-[var(--ed-hair)] align-top transition-colors hover:bg-[var(--ed-panel)]"
                >
                  <td className="py-5 pr-4">
                    <div className="flex items-start gap-2.5">
                      <span className="ed-mono text-[12px] leading-[1.7] text-[var(--ed-accent)]">
                        {c.no}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-[17px] font-bold leading-tight tracking-[-0.02em] text-[var(--ed-ink)]">
                          {c.name}
                        </div>
                        <div className="mt-1 ed-mono text-[12px] leading-[1.5] text-[var(--ed-muted)]">
                          {c.platform} · {c.channelName}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="py-5 pr-4">
                    <div className="text-[13px] font-semibold leading-snug text-[var(--ed-ink)]">
                      {c.summary.period}
                    </div>
                    <div className="mt-1">
                      <NoteLines lines={c.summary.periodNotes} />
                    </div>
                  </td>

                  <td className="py-5 pr-4">
                    <div className="text-[13px] font-semibold leading-snug text-[var(--ed-ink)]">
                      {c.summary.content}
                    </div>
                    {c.summary.contentNotes.length > 0 && (
                      <div className="mt-1">
                        <NoteLines lines={c.summary.contentNotes} />
                      </div>
                    )}
                  </td>

                  <td className="py-5 pr-4">
                    <div className="text-[13px] font-semibold leading-snug text-[var(--ed-ink)]">
                      {c.summary.scale}
                    </div>
                    {c.summary.scaleNotes && c.summary.scaleNotes.length > 0 && (
                      <div className="mt-1">
                        <NoteLines lines={c.summary.scaleNotes} />
                      </div>
                    )}
                  </td>

                  <td className="py-5 pr-4">
                    <div className="text-[13.5px] font-bold leading-snug text-[var(--ed-ink)]">
                      {c.summary.views}
                    </div>
                    <div className="mt-1">
                      <NoteLines lines={c.summary.viewsNotes} />
                    </div>
                  </td>

                  <td className="py-5">
                    <ul className="space-y-1">
                      {c.summary.metrics.map((metric) => (
                        <li
                          key={metric}
                          className="flex items-start gap-1.5 text-[12.5px] leading-[1.55] text-[var(--ed-soft)]"
                          style={{ wordBreak: 'keep-all' }}
                        >
                          <span className="mt-[7px] inline-block h-1 w-1 shrink-0 rounded-full bg-[var(--ed-accent)]" />
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p
            className="mt-3 text-[12px] leading-[1.7] text-[var(--ed-muted)]"
            style={{ wordBreak: 'keep-all' }}
          >
            YouTube 스튜디오 기준 누적 조회수 · 시청 시간 · 평균 조회율 · 노출 · 클릭률 등은 아래
            채널별 상세 성과에 함께 정리했습니다. (유튜브 {PERFORMANCE_BASIS.youtube} / 인스타그램{' '}
            {PERFORMANCE_BASIS.instagram} 기준)
          </p>
        </div>

        {/* 모바일 · 태블릿: 카드 스택 */}
        <div className="lg:hidden mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PERFORMANCE_CHANNELS.map((c) => (
            <SummaryCard key={c.id} channel={c} />
          ))}
        </div>

        {/* ── 2. 채널별 상세 성과 카드 ───────────────────────────────── */}
        <div className="mt-12 md:mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[var(--ed-ink)] pb-2">
            <span className="ed-mono text-[12px] tracking-[0.16em] text-[var(--ed-ink)]">
              CHANNEL DETAIL (채널 상세) — 채널별 상세 성과
            </span>
            <span className="ed-mono text-[12px] tracking-[0.12em] text-[var(--ed-muted)]">
              01 — 04
            </span>
          </div>

          <div className="mt-4 md:mt-6 grid grid-cols-1 lg:grid-cols-2 border-l border-t border-[var(--ed-hair)]">
            {PERFORMANCE_CHANNELS.map((c) => (
              <DetailCard key={c.id} channel={c} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Performance;
