// Shared by the installed DSH host and its browser bundle.
export const pluginId = 'dsh-gundam-startup';
export const baseRoute = '/dsh-gundam-startup';
// Stable settings key for the built-in slot, independent of the video revision.
export const builtinClip = 'builtin:zaft-v35';
export const builtinDuration = 19.55;
export const builtinSplit = 9.88;
export const builtinEnd = 16;
export const firstHoldSeconds = 1.25;
const builtinPlayback = { mode: 'full', speed: .9, fit: 'contain', handoff: 'fade', handoffDuration: .46 };

const modes = ['full', 'first', 'second'];
const fits = ['contain', 'cover'];
const triggers = ['launch', 'new'];
const palettes = ['auto', 'navy', 'graphite', 'warm', 'paper'];
const transitions = ['fade', 'blur', 'dip', 'lift'];
const idPattern = /^(?:builtin:zaft-v35|local:[a-f0-9]{24})$/;
const sessionPattern = /^[a-zA-Z0-9][a-zA-Z0-9_:.~-]{0,127}$/;
const fields = [
  'enabled', 'sound', 'random', 'selectedClipId', 'trigger', 'fit', 'speed',
  'mode', 'palette', 'handoff', 'handoffDuration', 'timeline', 'conversation', 'resetBuiltin'
];
export const validClipId = id => typeof id === 'string' && idPattern.test(id);
export const validSessionId = id => typeof id === 'string' && sessionPattern.test(id);
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const choice = (value, options, fallback) => options.includes(value) ? value : fallback;
const numeric = (value, lo, hi, fallback) => typeof value === 'number' && Number.isFinite(value) ?
  Math.min(hi, Math.max(lo, value)) : fallback;
const hundredths = value => Math.round(value * 100) / 100;

function clipTimes(saved) {
  const times = {};
  for (const [id, seconds] of Object.entries(object(saved) ? saved : {}).slice(-200)) {
    if (validClipId(id) && Number.isFinite(seconds) && seconds >= .10) times[id] = hundredths(seconds);
  }
  return times;
}

export function normalizeSettings(input = {}) {
  const state = object(input) ? input : {};
  const conversations = {};
  for (const [id, entry] of Object.entries(object(state.conversations) ? state.conversations : {}).slice(-200)) {
    if (!validSessionId(id) || !object(entry)) continue;
    const selectedClipId = validClipId(entry.selectedClipId) ? entry.selectedClipId : null;
    if (selectedClipId) conversations[id] = { selectedClipId };
  }
  return {
    enabled: state.enabled !== false, sound: state.sound !== false, random: state.random === true,
    selectedClipId: validClipId(state.selectedClipId) ? state.selectedClipId : builtinClip,
    trigger: choice(state.trigger, triggers, 'launch'), mode: choice(state.mode, modes, builtinPlayback.mode),
    fit: choice(state.fit, fits, builtinPlayback.fit), speed: numeric(state.speed, .5, 2, builtinPlayback.speed),
    palette: choice(state.palette, palettes, 'auto'), handoff: choice(state.handoff, transitions, builtinPlayback.handoff),
    handoffDuration: hundredths(numeric(state.handoffDuration, .2, 2, builtinPlayback.handoffDuration)),
    splits: clipTimes(state.splits), ends: clipTimes(state.ends), conversations
  };
}

export function updateSettings(current, patch, catalog) {
  if (!object(patch) || Object.keys(patch).some(name => !fields.includes(name))) throw new Error('设置字段无效');
  const { timeline, conversation, resetBuiltin, ...values } = patch;
  const next = { ...current, ...values };
  const exists = id => catalog.some(clip => clip.id === id);
  if ('selectedClipId' in values && !exists(values.selectedClipId)) throw new Error('找不到所选视频');
  if (timeline !== undefined) {
    const { clipId, split, end, duration } = timeline ?? {};
    const clip = catalog.find(entry => entry.id === clipId);
    const total = clip?.duration ?? duration;
    if (!clip || ![total, split, end].every(Number.isFinite) || split < .10 ||
        end + 1e-8 < split + .10 || end > hundredths(total)) {
      throw new Error('分段点须早于结束点至少 0.10 秒，结束点须在视频时长内');
    }
    next.splits = { ...current.splits, [clipId]: split };
    next.ends = { ...current.ends, [clipId]: end };
  }
  if (conversation !== undefined) {
    const { id, selectedClipId } = conversation ?? {};
    if (!validSessionId(id) || (selectedClipId != null && !exists(selectedClipId))) throw new Error('会话设置无效');
    next.conversations = { ...current.conversations, [id]: { selectedClipId } };
  }
  if (resetBuiltin === true && next.selectedClipId === builtinClip && exists(builtinClip)) {
    Object.assign(next, builtinPlayback);
    next.splits = { ...next.splits, [builtinClip]: builtinSplit };
    next.ends = { ...next.ends, [builtinClip]: builtinEnd };
  }
  return normalizeSettings(next);
}

export function playbackRange(duration, split, mode, end) {
  if (!Number.isFinite(duration) || duration <= 0) throw new Error('视频时长不可用');
  const stop = numeric(end, Math.min(.20, duration), duration, duration);
  const midpoint = Number.isFinite(split) ? split : stop / 2;
  const margin = Math.min(.10, stop / 2);
  const point = Math.min(stop - margin, Math.max(margin, midpoint));
  if (mode === 'first') return { start: 0, end: point, split: point };
  if (mode === 'second') return { start: point, end: stop, split: point };
  return { start: 0, end: stop, split: point };
}

export function resolvePlayback(clip, settings, duration, tailOnly = false) {
  const range = playbackRange(duration, settings.splits[clip.id] ?? clip.defaultSplit, settings.mode,
    settings.ends[clip.id] ?? (clip.id === builtinClip ? builtinEnd : undefined));
  return { ...range, start: tailOnly ? Math.max(range.start, range.end - 3) : range.start };
}

export function chooseClip(clips, settings, sessionId, random = Math.random) {
  const override = settings.conversations[sessionId]?.selectedClipId;
  const pinned = clips.find(clip => clip.id === override);
  if (pinned) return pinned;
  if (settings.random && clips.length) return clips[Math.min(clips.length - 1, Math.floor(random() * clips.length))];
  return clips.find(clip => clip.id === settings.selectedClipId) ?? clips[0] ?? null;
}
