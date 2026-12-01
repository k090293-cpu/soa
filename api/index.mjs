/**
 * SOA 포트폴리오 API — Vercel Functions (Node.js runtime, Web Standard `fetch`).
 *
 * ── 역할 ─────────────────────────────────────────────────────────────────
 *  Netlify 무료 크레딧 소진으로 Vercel Hobby 로 옮기면서, 기존 Netlify 함수
 *  (netlify/functions/api.mjs)와 **완전히 같은 API 계약**을 Vercel 에서 제공합니다.
 *  프론트엔드(src/utils/api.ts)는 한 줄도 바꾸지 않아도 됩니다.
 *
 * ── 라우팅 ───────────────────────────────────────────────────────────────
 *   GET  /api/health          상태 확인 (저장소/토큰 진단 포함)
 *   GET  /api/content         콘텐츠 읽기 (공개)
 *   PUT  /api/content         콘텐츠 저장 (관리자)
 *   GET  /api/auth/session    로그인 상태
 *   POST /api/auth/login      로그인
 *   POST /api/auth/logout     로그아웃
 *   POST /api/media           이미지 업로드 (관리자) → { url }
 *   GET  /api/media/:file     이미지 서빙 (공개)
 *
 *  Vercel 은 api/ 디렉터리의 파일 하나당 함수 하나를 만들고, 나머지 경로는
 *  vercel.json 의 rewrite 로 이 함수에 모읍니다.
 *    { "source": "/api/:apiPath(.*)", "destination": "/api/index?apiPath=:apiPath" }
 *  그래서 원래 경로는 쿼리(apiPath)로 들어오고, apiPath() 가 그것을 복원합니다.
 *  (rewrite 가 없이 직접 호출된 경우도 처리하도록 실제 경로도 함께 봅니다)
 *
 * ── 저장소 ───────────────────────────────────────────────────────────────
 *  Vercel Blob (lib/vercel-blob-store.mjs). 토큰 BLOB_READ_WRITE_TOKEN 은
 *  대시보드에서 Blob 스토어를 프로젝트에 연결하면 자동으로 주입됩니다.
 *
 * ── 보안 ─────────────────────────────────────────────────────────────────
 *  · 쓰기(PUT/POST)는 모두 서명 쿠키 세션을 요구합니다.
 *  · 비밀번호는 PBKDF2-SHA256(310,000회)로 비교하며 평문을 저장하지 않습니다.
 *    (netlify/functions/lib/auth.mjs 를 그대로 공유 — node:crypto 만 사용)
 *  · 로그인은 IP 기준으로 시도 횟수를 제한합니다.
 */

import {
  openStore,
  storeBackend,
  hasBlobToken,
  CONTENT_STORE,
  MEDIA_STORE,
  CONTENT_KEY,
  CONTENT_BACKUP_KEY,
} from '../lib/vercel-blob-store.mjs';
import { offloadDataUrls, saveDataUrl, mimeForFile } from '../netlify/functions/lib/media.mjs';
import {
  isAuthenticated,
  verifyPassword,
  sessionCookie,
  clearedCookie,
  rateLimitState,
  recordFailure,
  recordSuccess,
} from '../netlify/functions/lib/auth.mjs';

/**
 * Vercel Functions 설정.
 *  · maxDuration: 이미지 업로드(Blob put)가 느릴 때를 대비해 60초까지 허용
 *    (본문 파싱은 아래에서 직접 하므로 bodyParser 설정은 필요 없습니다)
 */
export const config = { maxDuration: 60 };

/**
 * 요청 본문 한도.
 * Vercel Functions 의 요청 본문 상한은 4.5MB 이므로, 그보다 조금 낮게 잡아
 * 플랫폼 413(비 JSON) 대신 우리 형식의 안내 메시지를 돌려줍니다.
 * (Netlify 는 약 6MB 였습니다)
 */
const MAX_BODY_BYTES = 4 * 1024 * 1024;

const jsonHeaders = {
  'Content-Type': 'application/json; charset=utf-8',
  // 관리자 저장 직후 방문자/관리자 모두 최신 값을 봐야 합니다.
  'Cache-Control': 'no-store, max-age=0',
};

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...jsonHeaders, ...headers },
  });

/** 저장소가 설정되지 않았을 때의 공통 응답 */
const storageUnconfigured = () =>
  json(
    {
      ok: false,
      error: 'storage_unconfigured',
      message: '저장소가 설정되지 않았습니다. Vercel 대시보드에서 Blob 스토어를 프로젝트에 연결해 주세요.',
    },
    503
  );

/**
 * 요청 URL 에서 API 하위 경로를 뽑아냅니다.
 *
 * Vercel rewrite 는 원래 경로를 apiPath 쿼리로 넘겨 줍니다.
 *   /api/media/abc.jpg  →  /api/index?apiPath=media/abc.jpg
 * rewrite 없이 직접 호출되는 경우(/api/health)도 있으므로 실제 경로도 함께 봅니다.
 */
function apiPath(request) {
  const url = new URL(request.url);

  /* 1) rewrite 가 넣어 준 원래 경로 (가장 확실한 값) */
  for (const key of ['apiPath', 'path']) {
    const raw = url.searchParams.get(key);
    // '$1' 처럼 치환되지 않은 값은 경로가 아니므로 건너뜁니다.
    if (!raw || raw.includes('$')) continue;
    return { path: normalizePath(raw), url };
  }

  /* 2) 직접 호출: /api/health, /.netlify/functions/api/... 형태 모두 허용 */
  let p = url.pathname;
  const marker = '/.netlify/functions/api';
  const idx = p.indexOf(marker);
  if (idx !== -1) {
    p = p.slice(idx + marker.length);
    if (p.startsWith('/api')) p = p.slice(4);
  } else if (p === '/api') {
    p = '/';
  } else if (p.startsWith('/api/')) {
    p = p.slice(4);
  }

  /* 3) 함수 경로로 직접 들어온 경우(/api/index)는 루트로 */
  if (p === '/index' || p === '/index.mjs' || p === '/index.js') p = '/';

  return { path: normalizePath(p), url };
}

/** 앞뒤 슬래시를 정리해 '/xxx' 형태로 만듭니다. */
function normalizePath(value) {
  let p = String(value || '').trim();
  if (!p.startsWith('/')) p = `/${p}`;
  p = p.replace(/\/+$/, '');
  return p || '/';
}

/** 클라이언트 식별자 (레이트리밋용) — Vercel 은 x-forwarded-for / x-real-ip */
function clientKey(request) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    request.headers.get('x-nf-client-connection-ip') ||
    'unknown'
  );
}

/** 요청 본문을 안전하게 읽습니다. (크기 초과는 tooLarge) */
async function readJsonBody(request) {
  const declared = Number(request.headers.get('content-length') || 0);
  if (declared && declared > MAX_BODY_BYTES) return { tooLarge: true };

  let text = '';
  try {
    text = await request.text();
  } catch {
    return { invalid: true };
  }
  if (!text) return { data: null };
  if (Buffer.byteLength(text, 'utf8') > MAX_BODY_BYTES) return { tooLarge: true };
  try {
    return { data: JSON.parse(text) };
  } catch {
    return { invalid: true };
  }
}

/** 저장된 콘텐츠를 읽습니다. 없거나 깨졌으면 null. */
async function readContent() {
  const store = openStore(CONTENT_STORE);
  const raw = await store.getText(CONTENT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/* ── 라우터 ─────────────────────────────────────────────────────────────── */

async function route(request) {
  const { path, url } = apiPath(request);
  const method = request.method.toUpperCase();
  // 운영(Vercel)은 항상 https 이므로 Secure 쿠키가 붙습니다.
  // (프록시 헤더까지 함께 보아 로컬 검사에서도 실제 스킴과 같이 동작하게 합니다)
  const secureCookie =
    url.protocol === 'https:' || (request.headers.get('x-forwarded-proto') || '').startsWith('https');

  /* 상태 확인 — 저장소 연결 상태까지 함께 알려 줍니다. */
  if (path === '/health' && method === 'GET') {
    const backend = storeBackend();
    let store = 'ok';
    let detail = null;

    if (backend === 'unconfigured') {
      store = 'unconfigured';
    } else {
      try {
        await openStore(CONTENT_STORE).getText(CONTENT_KEY);
      } catch (err) {
        store = 'error';
        detail = String(err?.message || err).slice(0, 300);
      }
    }

    return json({
      ok: store === 'ok',
      backend,
      blobToken: hasBlobToken(),
      store,
      runtime: 'vercel',
      ...(detail ? { detail } : {}),
      now: new Date().toISOString(),
    });
  }

  /* ── 인증 ── */
  if (path === '/auth/session' && method === 'GET') {
    return json({ authenticated: isAuthenticated(request) });
  }

  if (path === '/auth/login' && method === 'POST') {
    const key = clientKey(request);
    const limit = rateLimitState(key);
    if (limit.blocked) {
      return json(
        { ok: false, error: 'too_many_attempts', message: '로그인 시도가 너무 많습니다. 잠시 후 다시 시도해 주세요.' },
        429,
        { 'Retry-After': String(limit.retryAfter || 600) }
      );
    }

    const { data, tooLarge, invalid } = await readJsonBody(request);
    if (tooLarge || invalid) {
      return json({ ok: false, error: 'invalid_request', message: '요청 형식이 올바르지 않습니다.' }, 400);
    }

    const password = typeof data?.password === 'string' ? data.password : '';
    if (!password) {
      return json({ ok: false, error: 'invalid_request', message: '비밀번호를 입력해 주세요.' }, 400);
    }

    if (!verifyPassword(password)) {
      recordFailure(key);
      // 남은 시도 횟수는 알려주지 않습니다. (공격자에게 힌트를 주지 않기 위해)
      return json({ ok: false, error: 'invalid_credentials', message: '비밀번호가 일치하지 않습니다.' }, 401);
    }

    recordSuccess(key);
    return json({ ok: true, authenticated: true }, 200, { 'Set-Cookie': sessionCookie(secureCookie) });
  }

  if (path === '/auth/logout' && method === 'POST') {
    return json({ ok: true }, 200, { 'Set-Cookie': clearedCookie(secureCookie) });
  }

  /* ── 콘텐츠 ── */
  if (path === '/content' && method === 'GET') {
    const data = await readContent();
    if (!data) {
      // 서버에 저장본이 없으면 프론트엔드 번들 기본값을 그대로 쓰게 합니다.
      return json({ ok: true, projects: null, menuContent: null, config: null, updatedAt: null });
    }
    return json({
      ok: true,
      projects: data.projects ?? null,
      menuContent: data.menuContent ?? null,
      config: data.config ?? null,
      updatedAt: data.updatedAt ?? null,
    });
  }

  if (path === '/content' && method === 'PUT') {
    if (!isAuthenticated(request)) {
      return json({ ok: false, error: 'unauthorized', message: '관리자 로그인이 필요합니다.' }, 401);
    }
    if (storeBackend() === 'unconfigured') return storageUnconfigured();

    const { data, tooLarge, invalid } = await readJsonBody(request);
    if (tooLarge) {
      return json({ ok: false, error: 'payload_too_large', message: '저장할 내용이 너무 큽니다. (최대 4MB)' }, 413);
    }
    if (invalid) {
      return json({ ok: false, error: 'invalid_json', message: '요청 형식이 올바르지 않습니다.' }, 400);
    }

    const projects = data?.projects;
    const menuContent = data?.menuContent;
    const config = data?.config;
    if (!Array.isArray(projects) || !menuContent || typeof menuContent !== 'object' || !config || typeof config !== 'object') {
      return json({ ok: false, error: 'invalid_payload', message: '저장할 콘텐츠 형식이 올바르지 않습니다.' }, 400);
    }

    // 혹시 남아 있는 base64 를 미디어 저장소로 분리합니다. (JSON 비대화 방지)
    const media = openStore(MEDIA_STORE);
    const lightProjects = await offloadDataUrls(media, projects);
    const lightMenu = await offloadDataUrls(media, menuContent);

    const store = openStore(CONTENT_STORE);

    // 덮어쓰기 전에 직전 내용을 백업합니다. (관리자 실수 대비, 최근 1개만 유지)
    const previous = await store.getText(CONTENT_KEY);
    if (previous) {
      try {
        JSON.parse(previous);
        await store.setText(CONTENT_BACKUP_KEY, previous);
      } catch {
        /* 이전 값이 깨졌으면 백업하지 않습니다 */
      }
    }

    const updatedAt = new Date().toISOString();
    await store.setText(
      CONTENT_KEY,
      JSON.stringify({ projects: lightProjects, menuContent: lightMenu, config, updatedAt })
    );

    /*
     * 저장된(정리된) 형태를 그대로 돌려줍니다.
     * 클라이언트는 이 값으로 자기 상태를 갱신해, 다음 저장 때 같은 이미지를
     * 다시 base64 로 올리는 일이 없게 합니다.
     */
    return json({
      ok: true,
      updatedAt,
      projects: lightProjects,
      menuContent: lightMenu,
      config,
    });
  }

  /* ── 미디어 ── */
  if (path === '/media' && method === 'POST') {
    if (!isAuthenticated(request)) {
      return json({ ok: false, error: 'unauthorized', message: '관리자 로그인이 필요합니다.' }, 401);
    }
    if (storeBackend() === 'unconfigured') return storageUnconfigured();

    const { data, tooLarge, invalid } = await readJsonBody(request);
    if (tooLarge) {
      return json(
        { ok: false, error: 'payload_too_large', message: '이미지가 너무 큽니다. (최대 4MB) 더 작은 파일을 사용해 주세요.' },
        413
      );
    }
    if (invalid) {
      return json({ ok: false, error: 'invalid_json', message: '요청 형식이 올바르지 않습니다.' }, 400);
    }

    const dataUrl = typeof data?.dataUrl === 'string' ? data.dataUrl : '';
    if (!dataUrl.startsWith('data:')) {
      return json({ ok: false, error: 'invalid_request', message: '이미지 데이터가 없습니다.' }, 400);
    }

    const media = openStore(MEDIA_STORE);
    const saved = await saveDataUrl(media, dataUrl);
    if (!saved.startsWith('/api/media/')) {
      return json({ ok: false, error: 'unsupported', message: '지원하지 않는 이미지 형식입니다.' }, 400);
    }
    return json({ ok: true, url: saved });
  }

  if (path.startsWith('/media/') && method === 'GET') {
    const fileName = path.slice('/media/'.length);
    // 경로 조작 방지: 파일명에는 영숫자·점·하이픈만 허용 ('.'/ '..' 은 제외)
    if (!/^[A-Za-z0-9._-]+$/.test(fileName) || fileName === '.' || fileName === '..') {
      return json({ ok: false, error: 'not_found' }, 404);
    }

    const media = openStore(MEDIA_STORE);
    const bytes = await media.getBytes(fileName);
    if (!bytes) return json({ ok: false, error: 'not_found' }, 404);

    return new Response(bytes, {
      status: 200,
      headers: {
        'Content-Type': mimeForFile(fileName),
        // 파일명이 내용 해시이므로 내용이 바뀌지 않습니다 → 오래 캐시해도 안전
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Content-Length': String(bytes.byteLength),
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  return json({ ok: false, error: 'not_found', message: '존재하지 않는 API 경로입니다.' }, 404);
}

/** Vercel Functions 진입점 (Web Standard: Request → Response) */
export default {
  async fetch(request) {
    try {
      return await route(request);
    } catch (err) {
      console.error('[api] 처리되지 않은 오류:', err);
      return json({ ok: false, error: 'internal_error', message: '서버 오류가 발생했습니다.' }, 500);
    }
  },
};
