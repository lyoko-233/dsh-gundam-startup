import { createHash, randomUUID } from 'node:crypto';
import { createReadStream, createWriteStream, mkdirSync, readFileSync, readdirSync, renameSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, extname, join } from 'node:path';
import { Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import { baseRoute, builtinClip, builtinDuration, builtinSplit, normalizeSettings, pluginId, updateSettings, validClipId } from './core.mjs';

export const name = pluginId;
export const inject = ['webServer'];
const preset = fileURLToPath(new URL('./assets/ZAFT-V38.mp4', import.meta.url));
const playbackChromeCss = readFileSync(new URL('./playback-chrome.css', import.meta.url), 'utf8');
const bootScript = '(() => { const playbackChromeCss = ' + JSON.stringify(playbackChromeCss) + ';\n' +
  readFileSync(new URL('./boot-cover.js', import.meta.url), 'utf8') + '\n})();';
const types = new Map([
  ['.mp4', 'video/mp4'], ['.m4v', 'video/mp4'], ['.webm', 'video/webm'],
  ['.mov', 'video/quicktime'], ['.mkv', 'video/x-matroska']
]);
const uploadLimit = 128 * 1024 * 1024;

function json(res, code, data) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

function mediaItem(id, label, file, stats, extra = {}) {
  return { id, label, file, bytes: stats.size, mtime: stats.mtimeMs,
    version: stats.size + '-' + Math.round(stats.mtimeMs), ...extra };
}

function listClips(videosDir) {
  const clips = [];
  try {
    clips.push(mediaItem(builtinClip, '自由高达 · V38', preset, statSync(preset), {
      duration: builtinDuration, defaultSplit: builtinSplit, builtin: true
    }));
  } catch {}
  try {
    for (const entry of readdirSync(videosDir, { withFileTypes: true })) {
      if (!entry.isFile() || !types.has(extname(entry.name).toLowerCase())) continue;
      const id = 'local:' + createHash('sha256').update(entry.name).digest('hex').slice(0, 24);
      const file = join(videosDir, entry.name);
      const label = entry.name.replace(/^[0-9a-f]{8}-/, '');
      try { clips.push(mediaItem(id, basename(label, extname(label)), file, statSync(file))); } catch {}
    }
  } catch {}
  return clips;
}

function readState(file) {
  try { return normalizeSettings(JSON.parse(readFileSync(file, 'utf8'))); }
  catch { return normalizeSettings(); }
}

function writeState(dir, file, state) {
  mkdirSync(dir, { recursive: true });
  const temp = join(dir, '.settings-' + randomUUID());
  try {
    writeFileSync(temp, JSON.stringify(state, null, 2), { flag: 'wx', mode: 0o600 });
    renameSync(temp, file);
  } finally {
    try { unlinkSync(temp); } catch {}
  }
}

function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2])) return null;
  let start, end;
  if (!match[1]) {
    const suffix = Number(match[2]);
    if (!Number.isSafeInteger(suffix) || suffix < 1) return null;
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  }
  return Number.isSafeInteger(start) && Number.isSafeInteger(end) && start < size && end >= start ?
    { start, end } : null;
}

function serveMedia(req, res, clip) {
  const tag = '"' + clip.version + '"';
  const headers = {
    'Accept-Ranges': 'bytes', 'Content-Type': types.get(extname(clip.file).toLowerCase()),
    'Cache-Control': 'private, max-age=0, must-revalidate', ETag: tag, 'X-Content-Type-Options': 'nosniff'
  };
  const rangeHeader = req.headers.range;
  if (!rangeHeader && req.headers['if-none-match'] === tag) {
    res.writeHead(304, headers);
    res.end();
    return;
  }
  const useRange = rangeHeader && (!req.headers['if-range'] || req.headers['if-range'] === tag);
  const range = useRange ? parseRange(rangeHeader, clip.bytes) : null;
  if (useRange && !range) {
    res.writeHead(416, { ...headers, 'Content-Range': 'bytes */' + clip.bytes });
    res.end();
    return;
  }
  headers['Content-Length'] = range ? range.end - range.start + 1 : clip.bytes;
  if (range) headers['Content-Range'] = 'bytes ' + range.start + '-' + range.end + '/' + clip.bytes;
  res.writeHead(range ? 206 : 200, headers);
  if (req.method === 'HEAD') { res.end(); return; }
  const stream = createReadStream(clip.file, range ?? {});
  stream.on('error', () => res.destroy());
  res.on('close', () => stream.destroy());
  stream.pipe(res);
}

async function readJson(req) {
  const parts = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 32 * 1024) throw new Error('设置请求过大');
    parts.push(chunk);
  }
  return JSON.parse(Buffer.concat(parts).toString('utf8'));
}

async function importVideo(req, videosDir) {
  const name = String(req.headers['x-gundam-filename'] ?? '');
  const original = basename(decodeURIComponent(name).replace(/\\/g, '/'));
  const ext = extname(original).toLowerCase();
  if (!types.has(ext)) throw new Error('请选择 MP4、WebM、M4V、MOV 或 MKV 视频');
  if (Number(req.headers['content-length']) > uploadLimit) throw new Error('单个视频最大 128 MiB');
  mkdirSync(videosDir, { recursive: true });
  const stem = basename(original, extname(original)).replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').trim().slice(0, 90) || '片头';
  const id = randomUUID();
  const file = join(videosDir, id.slice(0, 8) + '-' + stem + ext);
  const temp = join(videosDir, '.' + id + '.part');
  let bytes = 0;
  const meter = new Transform({
    transform(chunk, _, callback) {
      bytes += chunk.length;
      callback(bytes > uploadLimit ? new Error('单个视频最大 128 MiB') : null, chunk);
    }
  });
  try {
    await pipeline(req, meter, createWriteStream(temp, { flags: 'wx', mode: 0o600 }));
    if (!bytes) throw new Error('视频文件为空');
    renameSync(temp, file);
    return 'local:' + createHash('sha256').update(basename(file)).digest('hex').slice(0, 24);
  } finally {
    try { unlinkSync(temp); } catch {}
  }
}

export function apply(ctx) {
  const home = process.env.DSH_HOME || join(homedir(), '.dsh');
  const dir = join(home, 'gundam-startup');
  const videosDir = join(dir, 'videos');
  const settingsFile = join(dir, 'settings.json');
  if (typeof ctx.on === 'function') {
    ctx.on('webserver/index-inject', rows => {
      const settings = readState(settingsFile);
      if (settings.enabled && settings.trigger === 'launch') {
        // Desktop applies rows in order and can await scripts between rows.
        rows.unshift({ kind: 'script', placement: 'head', text: bootScript });
      }
    });
  }
  const register = () => ctx.webServer.register({
    kind: 'prefix', path: baseRoute,
    handler: async (req, res) => {
      try {
        const path = new URL(req.url || '/', 'http://gundam.local').pathname;
        const method = req.method || 'GET';
        if (method === 'POST' && (req.headers['x-gundam-startup'] !== '1' || req.headers['sec-fetch-site'] === 'cross-site')) {
          json(res, 403, { error: '请从 DSH 插件面板提交' });
          return;
        }
        if (path === baseRoute + '/library' && method === 'GET') {
          const clips = listClips(videosDir).map(({ file, ...clip }) => clip);
          json(res, 200, { clips, settings: readState(settingsFile) });
        } else if (path === baseRoute + '/settings' && method === 'POST') {
          const patch = await readJson(req);
          const state = updateSettings(readState(settingsFile), patch, listClips(videosDir));
          writeState(dir, settingsFile, state);
          json(res, 200, { settings: state });
        } else if (path === baseRoute + '/import' && method === 'POST') {
          const clipId = await importVideo(req, videosDir);
          json(res, 201, { clipId });
        } else if (path.startsWith(baseRoute + '/media/') && ['GET', 'HEAD'].includes(method)) {
          const id = decodeURIComponent(path.slice((baseRoute + '/media/').length));
          const clip = validClipId(id) ? listClips(videosDir).find(entry => entry.id === id) : null;
          if (clip) serveMedia(req, res, clip);
          else json(res, 404, { error: '找不到视频' });
        } else {
          json(res, 404, { error: '找不到资源' });
        }
      } catch (error) {
        if (!res.headersSent && !res.destroyed) json(res, 400, { error: error instanceof Error && !error.code ? error.message : '读取或保存失败' });
        else if (!res.writableEnded && !res.destroyed) res.destroy();
      }
    }
  });
  if (typeof ctx.effect === 'function') ctx.effect(register, pluginId + ':routes');
  else return register();
}
