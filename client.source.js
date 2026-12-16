// This source is bundled into the DSH ModuleLoader format by build.mjs.
const { createElement: h, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, useCallback } = React;
const otherIntro = '.dba-root:not(.dba-leaving), .dsu-root, [data-dsh-startup-playing="true"]';
const bootKey = pluginId + ':boot';
const seenKey = pluginId + ':seen';
const safeStorage = {
  read(key) { try { return sessionStorage.getItem(key); } catch { return null; } },
  write(key, value) { try { sessionStorage.setItem(key, value); } catch {} }
};
const formatTime = seconds => Number.isFinite(seconds) ? seconds.toFixed(2) + ' 秒' : '';
const urlFor = clip => baseRoute + '/media/' + encodeURIComponent(clip.id) + '?v=' + encodeURIComponent(clip.version);
const empty = () => () => {};
const bootWaiting = () => document.documentElement.dataset.gsaBoot === 'waiting';

function releaseBoot(next) {
  if (!bootWaiting()) return;
  document.documentElement.dataset.gsaBoot = next;
  document.getElementById('gsa-boot-cover')?.dispatchEvent(new Event('gsa-release'));
}

function conflict() {
  return [...document.querySelectorAll(otherIntro)].some(node => node.getClientRects().length > 0);
}

async function api(endpoint, options = {}) {
  const response = await fetch(baseRoute + endpoint, {
    ...options,
    cache: 'no-store',
    headers: { ...options.headers, 'x-gundam-startup': '1' }
  });
  const body = await response.json();
  if (!response.ok) throw new Error(body.error || '操作失败');
  return body;
}

function makeStore() {
  let state = { settings: normalizeSettings(), clips: [], durations: {}, ready: false, busy: false,
    open: false, anchor: null, play: null, message: '' };
  let sequence = 0, revision = 0, queue = Promise.resolve();
  const listeners = new Set();
  const publish = values => { state = { ...state, ...values }; for (const notify of listeners) notify(); };
  const message = error => publish({ message: error instanceof Error ? error.message : String(error) });
  const refresh = async () => {
    publish({ busy: true });
    try {
      const result = await api('/library');
      publish({ ...result, ready: true, message: '' });
      return true;
    } catch {
      publish({ message: '片库读取失败，请点刷新后重试' });
      return false;
    }
    finally { publish({ busy: false }); }
  };
  return {
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    getSnapshot: () => state,
    refresh,
    message,
    toggle(anchor) { publish({ open: !state.open, anchor, message: '' }); },
    closePanel(restoreFocus = true) {
      publish({ open: false });
      if (restoreFocus) document.querySelector('.gsa-trigger')?.focus();
    },
    save(patch) {
      try { publish({ settings: updateSettings(state.settings, patch, state.clips), message: '' }); }
      catch (error) { message(error); return Promise.resolve(); }
      const thisRevision = ++revision;
      queue = queue.then(async () => {
        try {
          const result = await api('/settings', { method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(patch) });
          if (thisRevision === revision) publish({ settings: result.settings });
        } catch (error) {
          if (thisRevision === revision) { await refresh(); message(error); }
        }
      });
      return queue;
    },
    async importFile(file) {
      if (!file) return;
      if (file.size > 128 * 1024 * 1024) { message('单个视频最大 128 MiB'); return; }
      publish({ busy: true, message: '' });
      try {
        await queue;
        const result = await api('/import', { method: 'POST', body: file, headers: {
          'Content-Type': 'application/octet-stream', 'x-gundam-filename': encodeURIComponent(file.name)
        } });
        await refresh();
        await this.save({ selectedClipId: result.clipId });
        message('视频已导入并选用');
      } catch (error) { message(error); }
      finally { publish({ busy: false }); }
    },
    start(clip, reason, tailOnly = false) {
      if (!clip || state.play) return false;
      if (conflict()) { message('另一个片头正在播放，结束后可以预览'); return false; }
      const settings = state.settings;
      publish({ play: { clip, reason, serial: ++sequence, settings, tailOnly } });
      return true;
    },
    closePlay(serial) { if (state.play?.serial === serial) publish({ play: null }); },
    duration(clip, value) {
      if (Number.isFinite(value) && value > 0 && state.durations[clip.id] !== value) {
        publish({ durations: { ...state.durations, [clip.id]: value } });
      }
    }
  };
}

function readSession(binding) {
  const face = binding?.hooks?.session;
  let data;
  try { data = face?.getSnapshot?.(); } catch {}
  const id = data?.sessionId ?? binding?.key ?? binding?.props?.sessionId;
  const blank = typeof data?.blank === 'boolean' ? data.blank : face?.blankBit === true;
  return { id: typeof id === 'string' && id ? id : null, blank };
}

function useSession(adapter) {
  const binding = useSyncExternalStore(adapter?.subscribe ?? empty, adapter?.getSnapshot ?? (() => null));
  const face = binding?.hooks?.session;
  const follow = useCallback(notify => {
    const stop = face?.subscribe?.(notify);
    return typeof stop === 'function' ? stop : () => {};
  }, [face]);
  const readBlank = useCallback(() => readSession(binding).blank, [binding]);
  return { id: readSession(binding).id, blank: useSyncExternalStore(follow, readBlank) };
}

function GundamMark() {
  return h('svg', { className: 'gsa-mark', viewBox: '0 0 36 34', width: 27, height: 26, 'aria-hidden': true },
    h('path', { className: 'gsa-helmet', d: 'M8 14l3-4 3-1 1-4h6l1 4 3 1 3 4v7l-3 8-5 3h-4l-5-3-3-8z' }),
    h('path', { className: 'gsa-crest', d: 'M17.9 19 2 6l9.7 6.1L8.4 1l8.3 13.6h2.6L27.6 1l-3.3 11.1L34 6 18.1 19z' }),
    h('path', { className: 'gsa-detail', d: 'm10 21 3 5 1 4m12-9-3 5-1 4m-7-6 3-2 3 2-1 6h-4zM16 8h4' }),
    h('g', { className: 'gsa-eye-halo' },
      h('ellipse', { cx: 13.7, cy: 19.7, rx: 4.5, ry: 2.35 }),
      h('ellipse', { cx: 22.3, cy: 19.7, rx: 4.5, ry: 2.35 })),
    h('path', { className: 'gsa-eyes', d: 'm10.7 17.7 6.1 2.4-3.1 1.4zm14.6 0-6.1 2.4 3.1 1.4z' }));
}

function FooterButton({ store }) {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);
  return h('button', { type: 'button', className: 'gsa-trigger', 'data-enabled': snapshot.settings.enabled,
    'aria-label': '高达开机动画设置', 'aria-expanded': snapshot.open,
    title: snapshot.settings.enabled ? '高达开机动画 · 已开启' : '高达开机动画 · 已关闭',
    onClick: e => {
      const rect = e.currentTarget.getBoundingClientRect();
      store.toggle({ left: rect.left, bottom: window.innerHeight - rect.top + 12 });
    } }, h(GundamMark));
}

function SettingSwitch({ label, checked, update, disabled }) {
  return h('label', { className: 'gsa-switch-row' }, h('span', null, label),
    h('input', { type: 'checkbox', role: 'switch', checked, disabled, onChange: e => update(e.target.checked) }));
}

function Slider({ label, min, max, step, value, format, update }) {
  return h('label', { className: 'gsa-slider' },
    h('span', { className: 'gsa-control-head' }, h('span', null, label), h('output', null, format(value))),
    h('input', { type: 'range', 'aria-label': label, min, max, step, value,
      onChange: e => update(Number(e.target.value)) }));
}

function Choice({ label, value, options, update }) {
  return h('fieldset', { className: 'gsa-choice' }, h('legend', null, label),
    h('div', { className: 'gsa-segments' }, options.map(([id, name]) =>
      h('button', { key: id, type: 'button', 'aria-pressed': value === id, onClick: () => update(id) }, name))));
}

function TimeControl({ label, value, min, max, total, update }) {
  const [text, setText] = useState(value.toFixed(2));
  const [dragValue, setDragValue] = useState(null);
  const dragging = useRef(false);
  useEffect(() => setText(value.toFixed(2)), [value]);
  const apply = next => {
    const seconds = hundredths(numeric(next, min, max, value));
    setText(seconds.toFixed(2));
    if (seconds !== value) update(seconds);
  };
  return h('div', { className: 'gsa-time-control' },
    h('label', { className: 'gsa-control-head' }, h('span', null, label),
      h('span', { className: 'gsa-time-number' }, h('input', { type: 'number', 'aria-label': label + '（秒）',
        min, max, step: .01, value: text, onChange: event => setText(event.target.value),
        onBlur: event => apply(event.target.valueAsNumber),
        onKeyDown: event => { if (event.key === 'Enter') event.currentTarget.blur(); } }),
      h('span', null, '秒'))),
    h('input', { type: 'range', 'aria-label': label, min: total ? 0 : min, max: total ?? max,
      step: .01, value: dragValue ?? value,
      onPointerDown: () => { dragging.current = true; },
      onChange: event => {
        const next = hundredths(numeric(event.target.valueAsNumber, min, max, value));
        if (dragging.current) { setDragValue(next); setText(next.toFixed(2)); }
        else apply(next);
      },
      onPointerUp: event => {
        dragging.current = false;
        apply(event.currentTarget.valueAsNumber);
        setDragValue(null);
      },
      onPointerCancel: () => { dragging.current = false; setDragValue(null); setText(value.toFixed(2)); } }),
    total !== undefined && h('div', { className: 'gsa-time-axis' }, h('span', null, '0 秒'), h('span', null, '总长 ' + formatTime(total))));
}

const handoffOptions = [
  ['fade', '交叉淡入', '片尾渐隐，DSH 同步显现'],
  ['blur', '柔焦淡入', '片尾轻微柔焦，DSH 渐显'],
  ['dip', '暗场过渡', '片尾压暗，DSH 从暗处淡入'],
  ['lift', '上滑揭幕', '片尾轻轻上移，露出 DSH']
];

function HandoffDiagram({ kind }) {
  return h('span', { className: 'gsa-handoff-diagram', 'data-kind': kind, 'aria-hidden': true },
    h('img', { className: 'gsa-diagram-film', src: handoffImages.film, alt: '' }),
    h('img', { className: 'gsa-diagram-app', src: handoffImages.app, alt: '' }),
    kind === 'dip' && h('i', { className: 'gsa-diagram-dark' }),
    (kind === 'lift' || kind === 'blur') && h('svg', { className: 'gsa-diagram-arrow', viewBox: '0 0 24 24' },
      h('path', { d: kind === 'lift' ? 'M12 20V5m-5 5 5-5 5 5' : 'M4 12h15m-5-5 5 5-5 5' })));
}

function SettingsPanel({ store, snapshot, sessionId }) {
  const { settings, clips, durations, busy, message, anchor } = snapshot;
  const current = clips.find(clip => clip.id === settings.selectedClipId) ?? clips[0];
  const [tab, setTab] = useState('playback');
  const [sample, setSample] = useState(null);
  const file = useRef(null);
  const dialog = useRef(null);
  const rawDuration = current?.duration ?? durations[current?.id];
  const duration = rawDuration ? hundredths(rawDuration) : null;
  const timeline = duration && resolvePlayback(current, { ...settings, mode: 'full' }, duration);
  useEffect(() => {
    if (!current || rawDuration) return;
    const probe = document.createElement('video');
    probe.preload = 'metadata';
    probe.onloadedmetadata = () => store.duration(current, probe.duration);
    probe.src = urlFor(current);
    return () => { probe.onloadedmetadata = null; probe.removeAttribute('src'); probe.load(); };
  }, [current, rawDuration, store]);
  useLayoutEffect(() => {
    if (settings.palette === 'auto' && !snapshot.play) return observeWallpaperColor(setSample);
  }, [settings.palette, snapshot.play]);
  useEffect(() => { dialog.current?.focus(); }, []);
  useEffect(() => {
    const closeOutside = event => {
      if (!event.target.closest?.('.gsa-panel, .gsa-trigger, .gsa-play') && !store.getSnapshot().play) store.closePanel(false);
    };
    const closeOnEscape = event => {
      if (event.key === 'Escape' && !store.getSnapshot().play) { event.stopPropagation(); store.closePanel(); }
    };
    window.addEventListener('pointerdown', closeOutside);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      window.removeEventListener('pointerdown', closeOutside);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [store]);
  const options = {
    mode: [['full', '完整版'], ['first', '第一段'], ['second', '第二段']],
    fit: [['contain', '完整显示'], ['cover', '铺满窗口']], trigger: [['launch', '启动 DSH'], ['new', '新建会话']]
  };
  const saveTime = (key, seconds) => store.save({ timeline: { clipId: current.id,
    split: hundredths(timeline.split), end: hundredths(timeline.end), duration, [key]: seconds } });
  const sessionSettings = settings.conversations[sessionId] ?? {};
  const panelStyle = {
    ...paletteStyle(paletteTokens(settings.palette, sample?.color)),
    left: 'clamp(12px, ' + (anchor?.left ?? 18) + 'px, max(12px, calc(100vw - 414px)))',
    '--gsa-bottom': 'min(' + (Math.min(anchor?.bottom ?? 82, 120)) + 'px, 12dvh)'
  };
  const tabButton = (id, text) => h('button', { type: 'button', role: 'tab', id: 'gsa-tab-' + id,
    'aria-selected': tab === id, 'aria-controls': 'gsa-tab-body', onClick: () => setTab(id) }, text);

  return h('div', { id: 'gsa-settings', className: 'gsa-panel', role: 'dialog', 'aria-label': '高达开机动画', tabIndex: -1,
    'data-preview': snapshot.play?.reason === 'preview',
    ref: dialog, style: panelStyle },
    h('header', { className: 'gsa-panel-head' }, h('h2', null, '高达开机动画'),
      h('div', { className: 'gsa-panel-tools' },
        tab === 'playback' && current?.id === builtinClip && h('button', {
          className: 'gsa-reset', type: 'button', 'aria-label': '恢复内置视频预设',
          title: '恢复内置视频预设', onClick: () => store.save({ resetBuiltin: true })
        }, h('svg', { viewBox: '0 0 24 24', width: 17, height: 17, 'aria-hidden': true },
          h('path', { d: 'M4 11a8 8 0 1 1 2 6m-2-6V5m0 6h6', fill: 'none', stroke: 'currentColor',
            strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }))),
        h('button', { className: 'gsa-close', type: 'button', 'aria-label': '关闭设置', onClick: () => store.closePanel() }, '×'))),
    h('div', { className: 'gsa-tabs', role: 'tablist', 'aria-label': '开机动画设置' },
      tabButton('playback', '播放设置'), tabButton('handoff', '衔接效果'), tabButton('library', '片库'), tabButton('appearance', '配色')),
    h('div', { className: 'gsa-body', id: 'gsa-tab-body', role: 'tabpanel', 'aria-labelledby': 'gsa-tab-' + tab },
      tab === 'playback' ?
        h(React.Fragment, null,
          h(SettingSwitch, { label: '启用开机动画', checked: settings.enabled, update: enabled => store.save({ enabled }) }),
          h(SettingSwitch, { label: '播放声音', checked: settings.sound, update: sound => store.save({ sound }) }),
          h(Choice, { label: '自动播放时机', value: settings.trigger, options: options.trigger, update: trigger => store.save({ trigger }) }),
          h(Choice, { label: '播放范围', value: settings.mode, options: options.mode, update: mode => store.save({ mode }) }),
          duration >= .21 ? h('div', { className: 'gsa-timeline', key: current.id },
            h(TimeControl, { label: '分段点', min: .10, max: hundredths(timeline.end - .10), total: duration,
              value: hundredths(timeline.split), update: seconds => saveTime('split', seconds) }),
            h(TimeControl, { label: '结束点', min: hundredths(timeline.split + .10), max: duration, total: duration,
              value: hundredths(timeline.end), update: seconds => saveTime('end', seconds) })) :
            h('p', { className: 'gsa-secondary' }, duration ? '视频过短，保留原始时长。' : '读取视频时长后可调整分段点与结束点。'),
          h(Slider, { label: '播放速度', min: .5, max: 2, step: .05, value: settings.speed,
            format: value => value.toFixed(2).replace(/0$/, '') + '×', update: speed => store.save({ speed }) }),
          h(Choice, { label: '画面适配', value: settings.fit, options: options.fit, update: fit => store.save({ fit }) })) :
      tab === 'handoff' ? h(React.Fragment, null,
        h('div', { className: 'gsa-cards', role: 'group', 'aria-label': '衔接方式' }, handoffOptions.map(([id, title, copy]) =>
          h('button', { key: id, type: 'button', className: 'gsa-option', 'aria-pressed': settings.handoff === id,
            onClick: () => store.save({ handoff: id }) },
            h(HandoffDiagram, { kind: id }), h('strong', null, title), h('span', null, copy)))),
        h(TimeControl, { label: '衔接时长', min: .20, max: 2, value: settings.handoffDuration,
          update: handoffDuration => store.save({ handoffDuration }) })) :
      tab === 'appearance' ? h(React.Fragment, null,
        h('div', { className: 'gsa-cards', role: 'group', 'aria-label': '设置面板配色' }, Object.entries(paletteNames).map(([id, label]) =>
          h('button', { key: id, type: 'button', className: 'gsa-palette gsa-option', 'aria-pressed': settings.palette === id,
            onClick: () => store.save({ palette: id }) },
            h('span', { className: 'gsa-swatches', 'aria-hidden': true }, ['surface', 'selected', 'accent'].map(key =>
              h('i', { key, style: { backgroundColor: rgb(paletteTokens(id, sample?.color)[key]) } }))), label))),
        settings.palette === 'auto' && h('p', { className: 'gsa-secondary' },
          sample?.source === 'wallpaper' ? '当前配色取自 DSH 壁纸。' :
            sample?.source === 'interface' ? '当前配色取自 DSH 界面。' : '当前使用默认配色。')) :
        h(React.Fragment, null,
          h('div', { className: 'gsa-library-actions' },
            h('button', { type: 'button', disabled: busy, onClick: () => file.current?.click() }, '导入视频'),
            h('button', { type: 'button', disabled: busy, onClick: () => store.refresh() }, '刷新'),
            h('input', { ref: file, type: 'file', accept: '.mp4,.m4v,.webm,.mov,.mkv', hidden: true,
              onChange: e => { void store.importFile(e.target.files?.[0]); e.target.value = ''; } })),
          h(SettingSwitch, { label: '随机播放', checked: settings.random, update: random => store.save({ random }) }),
          clips.length ? h('ul', { className: 'gsa-list' }, clips.map(clip => h('li', { key: clip.id, 'data-selected': current?.id === clip.id },
            h('span', { title: clip.label }, clip.label),
            h('button', { type: 'button', 'aria-label': '预览 ' + clip.label, onClick: () => store.start(clip, 'preview') }, '预览'),
            h('button', { type: 'button', disabled: current?.id === clip.id, onClick: () => store.save({ selectedClipId: clip.id }) },
              current?.id === clip.id ? '已选' : '选用')))) :
            h('p', { className: 'gsa-secondary' }, busy ? '正在读取视频…' : '导入本地视频开始使用。'),
          sessionId && h('div', { className: 'gsa-session' },
            h('label', { className: 'gsa-session-clip' }, h('span', null, '本会话片头'),
              h('select', { value: sessionSettings.selectedClipId ?? '',
                onChange: e => store.save({ conversation: { id: sessionId, selectedClipId: e.target.value || null } }) },
              h('option', { value: '' }, '跟随全局'), clips.map(clip => h('option', { key: clip.id, value: clip.id }, clip.label))))))),
    message && h('p', { className: 'gsa-message', role: 'status' }, message),
    h('footer', { className: 'gsa-panel-foot' },
      h('div', { className: 'gsa-current' }, h('strong', null, current?.label ?? '未选用视频'),
        h('span', null, tab === 'handoff' ? '片尾 3 秒' : duration ? formatTime(duration) : '片头视频')),
      h('button', { type: 'button', className: 'gsa-primary', disabled: !current || busy || Boolean(snapshot.play),
        onClick: () => store.start(current, 'preview', tab === 'handoff') },
        tab === 'handoff' ? '预览衔接效果' : '预览所选片段')));
}

function hidePlaybackChrome() {
  // Cold startup's cover already owns the same style.
  let style = document.getElementById('gsa-playback-chrome');
  if (!style) {
    style = document.createElement('style');
    style.id = 'gsa-playback-chrome';
    style.textContent = playbackChromeCss;
    document.head.append(style);
  }
  return () => style.remove();
}

function PlayOverlay({ store, play }) {
  const overlayRef = useRef(null);
  const surfaceRef = useRef(null);
  const videoRef = useRef(null);
  const changeSound = useRef(() => {});
  const leave = useRef(() => store.closePlay(play.serial));
  const fullscreenTarget = useRef(null);
  const requestedExit = useRef(false);
  const stillFrame = useRef(null);
  const [fullscreenMessage, setFullscreenMessage] = useState('');
  const [started, setStarted] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [holding, setHolding] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  const [mutedByHost, setMutedByHost] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const { clip, settings, serial, tailOnly } = play;
  const preview = play.reason === 'preview';

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    if (play.reason === 'launch' && !bootWaiting()) { store.closePlay(serial); return; }
    const restore = hidePlaybackChrome();
    try { overlay.showModal(); }
    catch { overlay.setAttribute('open', ''); }
    if (play.reason === 'launch') {
      safeStorage.write(bootKey, '1');
      releaseBoot('playing');
    }
    surfaceRef.current.focus({ preventScroll: true });
    const cancel = event => { event.preventDefault(); leave.current(); };
    const onFullscreen = () => {
      const exited = fullscreenTarget.current && document.fullscreenElement !== fullscreenTarget.current;
      if (exited) {
        fullscreenTarget.current = null;
        if (!requestedExit.current) leave.current();
        requestedExit.current = false;
      }
      setFullscreen(Boolean(fullscreenTarget.current && !exited));
    };
    overlay.addEventListener('cancel', cancel);
    document.addEventListener('fullscreenchange', onFullscreen);
    return () => {
      overlay.removeEventListener('cancel', cancel);
      document.removeEventListener('fullscreenchange', onFullscreen);
      if (fullscreenTarget.current && document.fullscreenElement === fullscreenTarget.current) {
        void document.exitFullscreen().catch(() => {});
      }
      if (overlay.open) overlay.close();
      restore();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    let live = true, closing = false, attempted = false, range, frame = 0, exitTimer = 0, waiting = 0;
    let hasStarted = false, closingAt = 0, closingVolume = 1, fadeMs = settings.handoffDuration * 1000;
    let heldAt, replayStart, replayEnd;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const close = () => store.closePlay(serial);
    const finish = immediate => {
      if (closing) return;
      closing = true;
      closingAt = performance.now();
      closingVolume = video.volume;
      overlayRef.current.style.setProperty('--gsa-handoff', fadeMs + 'ms');
      setLeaving(true);
      if (immediate || reduced) { video.pause(); close(); }
      else exitTimer = window.setTimeout(close, fadeMs + 28);
    };
    leave.current = () => { finish(false); };
    const start = async (forceGesture = false) => {
      if (!live || closing) return;
      try {
        await video.play();
        if (live) { setNeedsTap(false); setMutedByHost(settings.sound && video.muted); }
      } catch {
        if (!live || closing) return;
        if (settings.sound && !video.muted && !forceGesture) {
          video.muted = true;
          await start(false);
        } else setNeedsTap(true);
      }
    };
    changeSound.current = () => {
      if (!live || closing) return;
      video.muted = !settings.sound;
      void start(true);
    };

    const metadata = () => {
      if (attempted || !live) return;
      attempted = true;
      try { range = resolvePlayback(clip, settings, video.duration, tailOnly); }
      catch { store.message('读取不到视频时长'); finish(true); return; }
      store.duration(clip, video.duration);
      video.defaultPlaybackRate = settings.speed;
      video.playbackRate = settings.speed;
      if (settings.mode !== 'first') fadeMs = Math.min(fadeMs, (range.end - range.start) * 650 / settings.speed);
      video.muted = !settings.sound;
      video.volume = 1;
      if (range.start > .06) video.currentTime = range.start;
      else void start(false);
    };
    const seeked = () => {
      if (!hasStarted && range && Math.abs(video.currentTime - range.start) < .12) void start(false);
    };
    const stall = () => {
      window.clearTimeout(waiting);
      waiting = window.setTimeout(() => {
        store.message('视频加载超时，可检查编码或更换视频');
        finish(!hasStarted);
      }, 8000);
    };
    const playing = () => {
      if (!range || video.currentTime < range.start - .12) { video.pause(); return; }
      window.clearTimeout(waiting);
      hasStarted = true;
      setStarted(true);
    };
    const error = () => { store.message('视频无法播放。建议使用 H.264 + AAC 的 MP4'); finish(!hasStarted); };
    const ended = () => finish(false);
    const hold = now => {
      heldAt = now;
      const canvas = stillFrame.current;
      if (!video.videoWidth || !video.videoHeight) { video.pause(); return; }
      try {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);
        setHolding(true);
      } catch { video.pause(); return; }
      if (!settings.sound || video.muted) { video.pause(); return; }
      replayEnd = Math.min(video.currentTime, range.end - .025);
      replayStart = Math.max(range.start, replayEnd - firstHoldSeconds * settings.speed);
      if (replayEnd - replayStart < .08) { video.pause(); return; }
      video.volume = 0;
      video.currentTime = replayStart;
    };
    const tick = () => {
      if (!live) return;
      const now = performance.now();
      if (heldAt !== undefined) {
        const elapsed = (now - heldAt) / 1000;
        if (elapsed >= firstHoldSeconds) {
          video.pause();
          finish(false);
        } else if (!closing && !video.paused) {
          const splice = Math.min(1, (video.currentTime - replayStart) / .06, (replayEnd - video.currentTime) / .045);
          video.volume = Math.max(0, splice) * .82 * Math.max(0, 1 - elapsed / firstHoldSeconds);
          if (video.currentTime >= replayEnd && !video.seeking) video.currentTime = replayStart;
        }
      } else if (range && hasStarted) {
        const remain = (range.end - video.currentTime) / settings.speed;
        if (settings.mode === 'first') {
          if (!closing && remain <= Math.min(.035, (range.end - range.start) / settings.speed / 5)) hold(now);
        } else if (remain <= .012) { video.pause(); finish(false); }
        else if (!closing && remain <= fadeMs / 1000 && !reduced) finish(false);
      }
      if (closing) video.volume = Math.min(video.volume, closingVolume * Math.max(0, 1 - (now - closingAt) / fadeMs));
      frame = requestAnimationFrame(tick);
    };
    const key = e => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); }
    };
    const observer = new MutationObserver(() => { if (conflict()) finish(true); });
    observer.observe(document.body, { childList: true, subtree: true });
    const handlers = { loadedmetadata: metadata, seeked, playing, error, ended, waiting: stall };
    for (const [event, callback] of Object.entries(handlers)) video.addEventListener(event, callback);
    window.addEventListener('keydown', key, true);
    video.src = urlFor(clip);
    stall();
    frame = requestAnimationFrame(tick);
    return () => {
      live = false;
      observer.disconnect();
      window.removeEventListener('keydown', key, true);
      for (const [event, callback] of Object.entries(handlers)) video.removeEventListener(event, callback);
      clearTimeout(exitTimer);
      clearTimeout(waiting);
      cancelAnimationFrame(frame);
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, [clip, serial, settings, tailOnly, store]);

  const toggleFullscreen = async () => {
    setFullscreenMessage('');
    if (fullscreenTarget.current) {
      requestedExit.current = true;
      try { await document.exitFullscreen(); }
      catch { requestedExit.current = false; setFullscreenMessage('无法退出全屏，可按 Esc'); }
      return;
    }
    const surface = surfaceRef.current;
    if (!surface || !document.fullscreenEnabled) { setFullscreenMessage('此 DSH 窗口暂不支持全屏'); return; }
    fullscreenTarget.current = surface;
    try { await surface.requestFullscreen(); }
    catch { fullscreenTarget.current = null; setFullscreenMessage('全屏请求失败，可继续在当前窗口播放'); }
  };
  return h('dialog', { ref: overlayRef, className: 'gsa-play', 'data-started': started, 'data-leaving': leaving,
    'data-handoff': settings.handoff, 'data-holding': holding,
    role: 'region', 'aria-label': preview ? '预览开机动画' : '播放开机动画' },
    h('div', { className: 'gsa-play-surface', ref: surfaceRef, tabIndex: -1 },
      h('div', { className: 'gsa-play-frame' },
        h('video', { ref: videoRef, playsInline: true, preload: 'metadata', style: { objectFit: settings.fit } }),
        h('canvas', { ref: stillFrame, style: { objectFit: settings.fit }, 'aria-hidden': true })),
      !controlsVisible && h('button', { type: 'button', className: 'gsa-reveal',
        'aria-label': '显示播放控制', onClick: () => setControlsVisible(true) }, h('span', null, '显示播放控制')),
      h('div', { className: 'gsa-play-options' },
        (needsTap || mutedByHost) && h('button', { type: 'button', className: 'gsa-audio-action',
          onClick: () => changeSound.current() }, needsTap ? '点击播放' : '开启声音'),
        controlsVisible && h('div', { className: 'gsa-revealed-controls' },
          h('button', { type: 'button', className: 'gsa-play-quiet', onClick: toggleFullscreen }, fullscreen ? '退出全屏' : '全屏'),
          h('button', { type: 'button', className: 'gsa-play-quiet', onClick: () => leave.current() }, '跳过 · Esc'),
          fullscreenMessage && h('span', { role: 'status' }, fullscreenMessage)))));
}

function App({ store, adapter }) {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);
  const session = useSession(adapter);
  const seen = useRef(new Set((safeStorage.read(seenKey) || '').split('\n').filter(Boolean)));
  useEffect(() => {
    const settings = snapshot.settings;
    if (!snapshot.ready || snapshot.open || !settings.enabled || settings.trigger !== 'new' ||
        !session.id || !session.blank || seen.current.has(session.id)) return;
    const timer = setTimeout(() => {
      const live = store.getSnapshot();
      if (store.start(chooseClip(live.clips, live.settings, session.id), 'auto')) {
        seen.current.add(session.id);
        safeStorage.write(seenKey, [...seen.current].slice(-80).join('\n'));
      }
    }, 370);
    return () => clearTimeout(timer);
  }, [session.id, session.blank, snapshot.ready, snapshot.settings, snapshot.open, store]);

  return h(React.Fragment, null,
    snapshot.open && h(SettingsPanel, { store, snapshot, sessionId: session.id }),
    snapshot.play && h(PlayOverlay, { key: snapshot.play.serial, play: snapshot.play, store }));
}

function attachStyle() {
  const style = document.createElement('style');
  style.setAttribute('data-plugin', pluginId);
  style.setAttribute('data-gundam-startup', '');
  style.textContent = styling;
  document.head.append(style);
  return () => style.remove();
}

function apply(ctx) {
  if (typeof document === 'undefined') return;
  const store = makeStore();
  let adapter = null;
  void store.refresh().then(ready => {
    if (!bootWaiting()) return;
    const { clips, settings } = store.getSnapshot();
    if (ready && settings.enabled && settings.trigger === 'launch') {
      const clip = chooseClip(clips, settings, readSession(adapter?.getSnapshot()).id);
      if (store.start(clip, 'launch')) return;
    }
    releaseBoot('bypassed');
  });
  const wire = ready => {
    if (!ready.slots) return;
    const current = ready.uiSession?.adapter?.current;
    adapter = typeof current?.subscribe === 'function' && typeof current?.getSnapshot === 'function' ?
      { subscribe: current.subscribe.bind(current), getSnapshot: current.getSnapshot.bind(current) } : null;
    if (typeof ready.effect === 'function') ready.effect(attachStyle, pluginId + ':style');
    else attachStyle();
    ready.slots.inject('shell.overlay', () =>
      ready.slots.register({ name: 'shell.overlay', id: 'dsh-gundam-startup', order: 905 },
        () => h(App, { store, adapter })));
    ready.slots.inject('sidebar.footer.action', () =>
      ready.slots.register({ name: 'sidebar.footer.action', id: 'dsh-gundam-startup-action', order: 46,
        label: () => '高达开机动画' }, () => h(FooterButton, { store })));
  };
  if (typeof ctx.inject === 'function') ctx.inject(['slots', 'uiSession'], wire);
  else if (ctx.slots) wire(ctx);
}
