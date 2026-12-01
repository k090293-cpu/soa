/**
 * 저장소 추상화 — Vercel Blob (운영) / 로컬 파일 (테스트).
 *
 * ── 왜 Netlify 용 store.mjs 를 그대로 쓰지 않는가 ─────────────────────────
 *  netlify/functions/lib/store.mjs 는 @netlify/blobs 에 묶여 있습니다.
 *  Vercel 에서는 @vercel/blob 을 써야 하므로, 같은 인터페이스
 *  (getText/setText/getBytes/setBytes/delete)를 Vercel Blob 으로 구현합니다.
 *  덕분에 라우터(api/index.mjs)는 백엔드가 무엇인지 몰라도 됩니다.
 *
 * ── 저장 경로 ────────────────────────────────────────────────────────────
 *  · 콘텐츠 : soa-content/main.json, soa-content/main-backup.json
 *  · 이미지 : soa-media/<내용해시>.<ext>
 *
 * ── 로컬 파일 폴백 ───────────────────────────────────────────────────────
 *  BLOB_READ_WRITE_TOKEN 이 없는 환경(로컬 테스트)에서는 SOA_LOCAL_STORE_DIR 을
 *  지정했을 때만 파일로 저장합니다. 토큰도 없고 이 변수도 없으면 "미설정" 상태로
 *  두어, 배포 환경에서 조용히 휘발성 파일에 저장되는 일을 막습니다.
 */

import { mkdir, readFile, writeFile, unlink } from 'node:fs/promises';
import path from 'node:path';
import { put, head, del } from '@vercel/blob';

export const CONTENT_STORE = 'soa-content';
export const MEDIA_STORE = 'soa-media';
export const CONTENT_KEY = 'main';
export const CONTENT_BACKUP_KEY = 'main-backup';

/** 로컬 파일 백엔드가 쓸 디렉터리 (테스트에서 경로를 바꿀 수 있음) */
const LOCAL_DIR = process.env.SOA_LOCAL_STORE_DIR || path.join(process.cwd(), '.soa-vercel-store');

/** .json 확장자를 붙이는 저장소 (콘텐츠) */
const JSON_STORES = new Set([CONTENT_STORE]);

/** Blob 읽기·쓰기에 쓸 토큰 */
function blobToken() {
  return process.env.BLOB_READ_WRITE_TOKEN || '';
}

/** Vercel Blob 토큰이 있는지 (health 진단용) */
export function hasBlobToken() {
  return blobToken().length > 0;
}

/** 로컬 파일 백엔드를 쓸지 (테스트 전용) */
function useLocalFiles() {
  return !hasBlobToken() && Boolean(process.env.SOA_LOCAL_STORE_DIR);
}

/** 저장소 이름 + 키 → Blob 경로 */
function pathnameFor(storeName, key) {
  const cleanKey = String(key).replace(/^\/+/, '');
  return JSON_STORES.has(storeName) ? `${storeName}/${cleanKey}.json` : `${storeName}/${cleanKey}`;
}

/** 확장자 → Content-Type (Blob 에 저장할 때 명시) */
const EXT_TYPE = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  mp4: 'video/mp4',
  webm: 'video/webm',
};

function contentTypeFor(fileName) {
  const ext = String(fileName).split('.').pop()?.toLowerCase() || '';
  return EXT_TYPE[ext] || 'application/octet-stream';
}

/* ── Vercel Blob 백엔드 ─────────────────────────────────────────────── */

/**
 * Blob 의 공개 URL 을 찾습니다. 없으면 null.
 *
 * URL 을 직접 조립하지 않고 head() 로 묻는 이유:
 *  스토어 ID 가 토큰/프로젝트마다 달라서 경로만으로는 URL 을 만들 수 없습니다.
 */
async function blobUrlFor(pathname) {
  try {
    const info = await head(pathname, { token: blobToken() });
    return info?.url || null;
  } catch {
    // BlobNotFoundError 포함 — 없으면 null 로 취급합니다.
    return null;
  }
}

/**
 * 캐시를 우회해 항상 최신 본문을 읽습니다.
 *
 * Vercel Blob 의 공개 URL 은 CDN 캐시를 타기 때문에, 방금 덮어쓴 콘텐츠가
 * 예전 값으로 보일 수 있습니다. 그래서
 *   1) 쿼리스트링(?ts=...)으로 캐시 키를 바꾸고
 *   2) fetch 에 cache: 'no-store' 를 줍니다.
 */
function cacheBusted(url) {
  const target = new URL(url);
  target.searchParams.set('ts', String(Date.now()));
  return target.toString();
}

async function blobGetText(pathname) {
  const url = await blobUrlFor(pathname);
  if (!url) return null;
  const res = await fetch(cacheBusted(url), { cache: 'no-store' });
  if (!res.ok) return null;
  return await res.text();
}

async function blobSetText(pathname, value) {
  await put(pathname, value, {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    // 콘텐츠는 자주 덮어쓰므로 Blob 캐시를 최소(1분)로 둡니다.
    cacheControlMaxAge: 60,
    token: blobToken(),
  });
}

async function blobGetBytes(pathname) {
  const url = await blobUrlFor(pathname);
  if (!url) return null;
  const res = await fetch(cacheBusted(url), { cache: 'no-store' });
  if (!res.ok) return null;
  return new Uint8Array(await res.arrayBuffer());
}

async function blobSetBytes(pathname, bytes) {
  await put(pathname, Buffer.from(bytes), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: contentTypeFor(pathname),
    // 파일명이 내용 해시라 내용이 바뀌지 않습니다 → 오래 캐시해도 안전
    cacheControlMaxAge: 31536000,
    token: blobToken(),
  });
}

async function blobDelete(pathname) {
  try {
    await del(pathname, { token: blobToken() });
  } catch {
    /* 없으면 무시 */
  }
}

/* ── 로컬 파일 백엔드 ───────────────────────────────────────────────── */

/** 키를 안전한 파일명으로 바꿉니다. (`soa-content/main.json` → `soa-content__main.json`) */
function keyToPath(pathname) {
  return path.join(LOCAL_DIR, pathname.replace(/\//g, '__').replace(/[^a-zA-Z0-9._-]/g, '_'));
}

async function localGetText(pathname) {
  try {
    return await readFile(keyToPath(pathname), 'utf8');
  } catch {
    return null;
  }
}

async function localSetText(pathname, value) {
  await mkdir(LOCAL_DIR, { recursive: true });
  await writeFile(keyToPath(pathname), value, 'utf8');
}

async function localGetBytes(pathname) {
  try {
    const buf = await readFile(keyToPath(pathname));
    return new Uint8Array(buf);
  } catch {
    return null;
  }
}

async function localSetBytes(pathname, bytes) {
  await mkdir(LOCAL_DIR, { recursive: true });
  await writeFile(keyToPath(pathname), bytes);
}

async function localDelete(pathname) {
  try {
    await unlink(keyToPath(pathname));
  } catch {
    /* 없으면 무시 */
  }
}

/* ── 공개 API ───────────────────────────────────────────────────────── */

/** 현재 어떤 백엔드를 쓰는지 (진단용) */
export function storeBackend() {
  if (hasBlobToken()) return 'vercel-blob';
  if (useLocalFiles()) return 'local-file';
  return 'unconfigured';
}

/**
 * 저장소 이름을 받아 텍스트/바이너리 읽기·쓰기·삭제를 제공합니다.
 * (netlify/functions/lib/store.mjs 와 동일한 인터페이스)
 */
export function openStore(name) {
  if (hasBlobToken()) {
    return {
      kind: 'vercel-blob',
      getText: (key) => blobGetText(pathnameFor(name, key)),
      setText: (key, value) => blobSetText(pathnameFor(name, key), value),
      getBytes: (key) => blobGetBytes(pathnameFor(name, key)),
      setBytes: (key, bytes) => blobSetBytes(pathnameFor(name, key), bytes),
      delete: (key) => blobDelete(pathnameFor(name, key)),
    };
  }

  if (useLocalFiles()) {
    return {
      kind: 'local-file',
      getText: (key) => localGetText(pathnameFor(name, key)),
      setText: (key, value) => localSetText(pathnameFor(name, key), value),
      getBytes: (key) => localGetBytes(pathnameFor(name, key)),
      setBytes: (key, bytes) => localSetBytes(pathnameFor(name, key), bytes),
      delete: (key) => localDelete(pathnameFor(name, key)),
    };
  }

  /* 토큰 미설정: 읽기는 null, 쓰기는 명확한 오류 */
  const unconfigured = async () => {
    throw new Error('BLOB_READ_WRITE_TOKEN 이 없습니다. Vercel 대시보드에서 Blob 스토어를 프로젝트에 연결해 주세요.');
  };

  return {
    kind: 'unconfigured',
    getText: async () => null,
    setText: unconfigured,
    getBytes: async () => null,
    setBytes: unconfigured,
    delete: async () => {},
  };
}
