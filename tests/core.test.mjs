import assert from 'node:assert/strict';
import { test } from 'node:test';
import { builtinClip, normalizeSettings, updateSettings, chooseClip, playbackRange, resolvePlayback } from '../core.mjs';
import { contrast, paletteTokens } from '../palette.mjs';

const other = 'local:0123456789abcdef01234567';
const library = [{ id: builtinClip, duration: 19.55 }, { id: other, duration: 8 }];

test('the three modes share exactly one split boundary', () => {
  assert.deepEqual(playbackRange(19.55, 9.88, 'full'), { start: 0, end: 19.55, split: 9.88 });
  assert.deepEqual(playbackRange(19.55, 9.88, 'first'), { start: 0, end: 9.88, split: 9.88 });
  assert.deepEqual(playbackRange(19.55, 9.88, 'second'), { start: 9.88, end: 19.55, split: 9.88 });
  assert.equal(playbackRange(8, undefined, 'second').start, 4);
  assert.deepEqual(playbackRange(19.55, 9.88, 'second', 14), { start: 9.88, end: 14, split: 9.88 });
  assert.deepEqual(playbackRange(19.55, 9.88, 'full', 14), { start: 0, end: 14, split: 9.88 });
  assert.deepEqual(playbackRange(.15, 9.88, 'second', 14), { start: .075, end: .15, split: .075 });
  assert.throws(() => playbackRange(NaN, 5, 'second'));
});

test('timelines persist separately and migrate saved splits', () => {
  const prior = normalizeSettings({ speed: 20, scale: 0, splits: { [builtinClip]: 9 } });
  assert.equal(prior.speed, 2);
  assert.equal(prior.scale, undefined);
  assert.equal(prior.splits[builtinClip], 9);
  const first = updateSettings(prior, { timeline: { clipId: builtinClip, split: 8.333, end: 18 }, sound: false }, library);
  const next = updateSettings(first, { timeline: { clipId: other, split: 2, end: 7 }, enabled: false }, library);
  assert.deepEqual(next.splits, { [builtinClip]: 8.33, [other]: 2 });
  assert.deepEqual(next.ends, { [builtinClip]: 18, [other]: 7 });
  assert.equal(next.sound, false);
  assert.equal(next.enabled, false);
  assert.throws(() => updateSettings(next, { timeline: { clipId: builtinClip, split: 2, end: 20, duration: 25 } }, library));
  assert.throws(() => updateSettings(next, { timeline: { clipId: other, split: 2, end: 2.09 } }, library));
  const local = updateSettings(next, { timeline: { clipId: other, split: 7.5, end: 9, duration: 10 } },
    [{ id: other, duration: null }]);
  assert.equal(local.ends[other], 9);
});

test('built-in reset restores playback only and tail previews respect the segment', () => {
  const clip = { id: builtinClip, defaultSplit: 9.88 };
  const changed = normalizeSettings({ enabled: false, sound: false, palette: 'warm', speed: 1.4,
    mode: 'second', fit: 'cover', handoff: 'blur', handoffDuration: 1.6, ends: { [builtinClip]: 17, [other]: 5 } });
  const reset = updateSettings(changed, { resetBuiltin: true }, library);
  assert.deepEqual([reset.mode, reset.speed, reset.fit, reset.handoff, reset.handoffDuration], ['full', .9, 'contain', 'fade', .46]);
  assert.deepEqual([reset.enabled, reset.sound, reset.palette, reset.ends[other]], [false, false, 'warm', 5]);
  assert.deepEqual(resolvePlayback(clip, reset, 19.55, true), { start: 13, end: 16, split: 9.88 });
  assert.deepEqual(resolvePlayback(clip, { ...reset, mode: 'first' }, 19.55, true),
    { start: 9.88 - 3, end: 9.88, split: 9.88 });
  const short = resolvePlayback(clip, { ...reset, mode: 'second', ends: { [builtinClip]: 10.5 } }, 19.55, true);
  assert.equal(short.start, 9.88);
});

test('a conversation selection takes precedence over random and global selection', () => {
  const settings = updateSettings(normalizeSettings({ random: true }),
    { conversation: { id: 'session-1', selectedClipId: other } }, library);
  assert.equal(chooseClip(library, settings, 'session-1', () => 0).id, other);
  assert.equal(chooseClip(library, settings, 'session-2', () => 0).id, builtinClip);
  assert.throws(() => updateSettings(settings, { selectedClipId: '/some/path.mp4' }, library));
  assert.deepEqual(normalizeSettings({ conversations: { 'session-1': { pinned: true } } }).conversations, {});
});

test('settings text and selected controls stay readable across presets and wallpaper colors', () => {
  const options = ['navy', 'graphite', 'warm', 'paper'].map(name => paletteTokens(name));
  for (let r = 0; r <= 255; r += 17) {
    for (let g = 0; g <= 255; g += 17) {
      for (let b = 0; b <= 255; b += 17) options.push(paletteTokens('auto', [r, g, b]));
    }
  }
  for (const theme of options) {
    assert.ok(contrast(theme.color, theme.surface) >= 7);
    assert.ok(contrast(theme.muted, theme.selected) >= 4.5);
    assert.ok(contrast(theme.accent, theme.selected) >= 4.5);
    assert.ok(contrast(theme.onAccent, theme.accent) >= 7);
    assert.ok(contrast(theme.edge, theme.inset) >= 3);
  }
});
