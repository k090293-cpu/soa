import React, { useRef, useState } from 'react';
import { useStudio } from '../../context/StudioContext';
import { Check, Eye, EyeOff, ImageUp, RotateCcw } from 'lucide-react';
import { processImageFile } from '../../utils/mediaStorage';
import { HERO_IMAGE_FALLBACK, HERO_IMAGE_KEY, HERO_MEDIA_BLOCK_KEY } from '../../utils/heroImage';

/**
 * 관리자 패널 — 메인(히어로) 맨 상단 이미지 넣기 / 교체 / 숨기기.
 *
 *  · 파일을 고르면 1600px·JPEG(0.88)로 줄여 저장합니다. (요청 본문 한도 대비)
 *  · 저장은 다른 편집과 똑같이 자동입니다. 관리자로 로그인되어 있으면
 *    PUT /api/content 로 모든 방문자 화면에 반영되고, 이미지는 /api/media 로 업로드됩니다.
 *  · "기본 이미지로" 는 넣어 둔 사진만 지우고, 사이트에 들어 있던 기본 사진으로 되돌립니다.
 */
export const HeroImageEditor: React.FC = () => {
  const { siteImage, setSiteImage, clearSiteOverride, hiddenHomeBlocks, deleteHomeBlock, restoreHomeBlock, isSavingToServer, lastServerSaveAt } =
    useStudio();

  const fileRef = useRef<HTMLInputElement | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const current = siteImage(HERO_IMAGE_KEY, HERO_IMAGE_FALLBACK);
  const isOverridden = current !== HERO_IMAGE_FALLBACK;
  const isHidden = hiddenHomeBlocks.includes(HERO_MEDIA_BLOCK_KEY);

  const handlePick = () => fileRef.current?.click();

  const applyFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setMessage('이미지 파일만 넣을 수 있습니다. (JPG · PNG · WEBP · GIF)');
      return;
    }
    setIsBusy(true);
    setMessage(null);
    try {
      const dataUrl = await processImageFile(file, 1600);
      // 서버 PUT 본문 한도(4MB)를 넘기지 않도록 큰 사진은 미리 막습니다.
      if (dataUrl.length > 2_600_000) {
        setMessage('사진이 너무 큽니다. 4MB 이하 사진이나 조금 작은 사진으로 다시 시도해 주세요.');
        return;
      }
      setSiteImage(HERO_IMAGE_KEY, dataUrl);
      setMessage('이미지를 넣었습니다. 저장 중이면 잠시 뒤 모든 방문자 화면에 반영됩니다.');
    } catch {
      setMessage('이미지를 불러오지 못했습니다. 다른 파일로 시도해 주세요.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    await applyFile(file);
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    e.preventDefault();
    await applyFile(file);
  };

  return (
    <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
      <div className="flex items-center gap-2">
        <ImageUp className="w-4 h-4 text-blue-400" />
        <span className="text-[13px] font-bold text-white">메인 맨 상단 이미지 (히어로)</span>
        <span className="ml-auto text-[12px] font-mono text-zinc-500">
          {isOverridden ? '내가 넣은 이미지' : '기본 이미지'}
        </span>
      </div>

      <p className="text-[12px] text-zinc-400 leading-relaxed">
        홈 화면 맨 위 히어로 섹션의 대표 이미지입니다. 아래에 사진 파일을 끌어다 놓거나{' '}
        <strong className="text-zinc-200">[이미지 넣기]</strong> 로 바꿀 수 있고, 바꾸면 자동 저장됩니다.
        화면 편집 모드에서는 이미지 위 버튼으로도 바로 교체할 수 있습니다.
      </p>

      <div
        className={`relative overflow-hidden rounded-xl border ${
          isHidden ? 'border-zinc-800 bg-zinc-900/60' : 'border-zinc-800 bg-zinc-900'
        }`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        {isHidden ? (
          <div className="aspect-[16/10] flex flex-col items-center justify-center gap-2 text-center px-6">
            <EyeOff className="w-5 h-5 text-zinc-500" />
            <span className="text-[12px] text-zinc-400">히어로 이미지를 지금 숨긴 상태입니다.</span>
            <button
              type="button"
              onClick={() => restoreHomeBlock(HERO_MEDIA_BLOCK_KEY)}
              className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-[12px] text-zinc-200 cursor-pointer"
            >
              이미지 다시 보이기
            </button>
          </div>
        ) : (
          <img
            src={current}
            alt="메인 상단 이미지 미리보기"
            className="w-full aspect-[16/10] object-cover"
            referrerPolicy="no-referrer"
          />
        )}
        {!isHidden && (
          <span className="absolute left-2 bottom-2 bg-zinc-950/85 text-[12px] font-mono text-zinc-300 px-2 py-1 rounded">
            홈 최상단에 이 비율(16:10)로 보입니다
          </span>
        )}
      </div>

      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="sr-only" tabIndex={-1} />

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handlePick}
          disabled={isBusy}
          className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-[12px] font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <ImageUp className="w-3.5 h-3.5" />
          <span>{isOverridden ? '이미지 교체' : '이미지 넣기'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            clearSiteOverride(HERO_IMAGE_KEY);
            setMessage('넣어 둔 이미지를 지우고 기본 이미지로 되돌렸습니다.');
          }}
          disabled={!isOverridden}
          className="px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed text-[12px] flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>기본 이미지로</span>
        </button>

        <button
          type="button"
          onClick={() => (isHidden ? restoreHomeBlock(HERO_MEDIA_BLOCK_KEY) : deleteHomeBlock(HERO_MEDIA_BLOCK_KEY))}
          className="px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-zinc-200 text-[12px] flex items-center gap-1.5 cursor-pointer"
          title="히어로 이미지 카드를 홈에서 숨기거나 다시 보이게 합니다"
        >
          {isHidden ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{isHidden ? '이미지 보이기' : '이미지 숨기기'}</span>
        </button>
      </div>

      {message && (
        <div className="p-2.5 rounded-lg bg-blue-950/40 border border-blue-900/50 text-[12px] text-blue-200 flex items-start gap-1.5">
          <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      <div className="text-[12px] text-zinc-500 font-mono">
        {isSavingToServer ? '서버에 저장하는 중…' : lastServerSaveAt ? `마지막 저장 ${lastServerSaveAt}` : '아직 서버 저장 기록이 없습니다'}
      </div>
    </div>
  );
};
