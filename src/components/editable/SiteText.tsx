import React from 'react';
import { useStudio } from '../../context/StudioContext';
import { withKorean } from '../../utils/bilingual';
import { EditableText } from './EditableText';

interface SiteTextProps {
  /** 오버라이드 저장 키 (예: 'hero.cta.primary', 'about.toolTitle') */
  tkey: string;
  /** 관리자가 아무것도 바꾸지 않았을 때 보여줄 기본 문구 */
  fallback: string;
  /** 편집 모드에서 마우스를 올리면 표시할 이름 */
  label?: string;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'div';
  className?: string;
  style?: React.CSSProperties;
  multiline?: boolean;
  /**
   * 영문 라벨 옆에 붙일 한글 병기.
   *  · 문자열이면 그대로 ' (한글)'을 붙이고,
   *  · 함수면 실제 값(관리자 저장본 포함)을 보고 한글을 고릅니다. (없으면 붙이지 않음)
   *  · 이미 한글이 들어 있는 값에는 붙이지 않습니다.
   *  · 관리자가 화면에서 직접 고친 키(koDisabledKeys)에는 다시 붙이지 않습니다.
   */
  ko?: string | ((value: string) => string | undefined);
}

/**
 * 홈 화면 어디에나 쓸 수 있는 편집 가능 문구.
 * 값은 StudioContext 의 textOverrides 맵에 저장되므로, 별도 타입 필드를 추가하지 않고도
 * 화면의 어떤 글자든 관리자 모드에서 직접 고칠 수 있습니다.
 */
export const SiteText: React.FC<SiteTextProps> = ({
  tkey,
  fallback,
  label,
  as = 'span',
  className = '',
  style,
  multiline = false,
  ko,
}) => {
  const { siteText, setSiteText, menuContent } = useStudio();
  const raw = siteText(tkey, fallback);
  /* 관리자가 직접 고친 문구는 고친 그대로 보여 줍니다. (한글 병기를 다시 붙이지 않음) */
  const editedByAdmin = Boolean(menuContent.koDisabledKeys?.includes(tkey));
  const koText = typeof ko === 'function' ? ko(raw) : ko;
  const value = !editedByAdmin && koText ? withKorean(raw, koText) : raw;
  return (
    <EditableText
      value={value}
      onSave={(v) => setSiteText(tkey, v)}
      label={label || tkey}
      as={as}
      className={className}
      style={style}
      multiline={multiline}
    />
  );
};
