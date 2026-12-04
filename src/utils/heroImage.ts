/**
 * 메인(히어로) 상단 이미지 설정.
 *
 * 홈 맨 위 히어로 섹션의 대표 이미지 한 장을 관리자에서 넣고/바꾸고/되돌릴 때
 * 화면(Hero)과 관리자 패널(HeroImageEditor)이 같은 키·기본값을 쓰도록 모았습니다.
 */

/** 이미지 오버라이드 저장 키 (menuContent.imageOverrides 의 키) */
export const HERO_IMAGE_KEY = 'hero.media.image';

/** 관리자가 넣지 않았을 때 보여 줄 기본 이미지 */
export const HERO_IMAGE_FALLBACK = '/images/hero_design_showcase_1794358690838.jpg';

/** 히어로 이미지가 화면에서 숨겨졌는지 판단할 때 쓰는 블록 키 */
export const HERO_MEDIA_BLOCK_KEY = 'heroMedia';
