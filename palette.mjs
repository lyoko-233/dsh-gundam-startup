const paletteNames = { auto: '跟随 DSH', navy: '深海蓝', graphite: '石墨灰', warm: '暖棕', paper: '浅色' };
const presetSeeds = { navy: [60, 121, 184], graphite: [109, 117, 126], warm: [169, 106, 71], paper: [60, 105, 157] };
const mix = (a, b, amount) => a.map((channel, i) => Math.round(channel + (b[i] - channel) * amount));
const rgb = value => 'rgb(' + value.join(', ') + ')';
const chroma = c => Math.max(...c) - Math.min(...c);

export function luminance(color) {
  return color.map(value => value / 255).map(value => value <= .04045 ?
    value / 12.92 : ((value + .055) / 1.055) ** 2.4)
    .reduce((sum, value, i) => sum + value * [.2126, .7152, .0722][i], 0);
}

export function contrast(a, b) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + .05) / (dark + .05);
}

export function paletteTokens(name, sample) {
  const seed = name === 'auto' && sample ? sample : presetSeeds[name] ?? presetSeeds.navy;
  const attached = name === 'auto' && Boolean(sample);
  const light = name === 'paper' || (name === 'auto' && luminance(seed) >= .52);
  const color = light ? [13, 19, 28] : [238, 243, 250];
  const surface = light ? mix([255, 255, 255], seed, attached ? .16 : .08) :
    mix([13, 16, 23], seed, attached ? .25 : .14);
  const inset = mix(surface, color, .035);
  const quiet = mix(surface, color, .07);
  const hover = mix(surface, color, .12);
  const selected = mix(hover, seed, .10);
  const baseAccent = light ? [11, 30, 58] : [237, 244, 255];
  const accent = mix(baseAccent, seed, attached ? .36 : light ? .18 : .24);
  const readableAccent = contrast(accent, selected) >= 4.5 && contrast(accent, light ? [255, 255, 255] : [12, 17, 25]) >= 7 ?
    accent : mix(baseAccent, seed, .18);
  return { scheme: light ? 'light' : 'dark', surface, inset, quiet, hover, selected,
    color, muted: mix(color, surface, .14), line: mix(surface, color, .19),
    edge: mix(surface, color, .66), accent: readableAccent, onAccent: light ? [255, 255, 255] : [12, 17, 25] };
}

function dominantColor(pixels) {
  const buckets = new Map();
  for (let i = 0; i < pixels.length; i += 4) {
    const color = [pixels[i], pixels[i + 1], pixels[i + 2]];
    if (pixels[i + 3] < 128) continue;
    const saturation = chroma(color) / 255;
    const weight = .017 + saturation * 10 * Math.min(1, Math.max(...color) / 110) ** 2;
    const key = color.map(c => c >> 5).join(',');
    const bucket = buckets.get(key) ?? { weight: 0, sums: [0, 0, 0] };
    bucket.weight += weight;
    color.forEach((c, channel) => { bucket.sums[channel] += c * weight; });
    buckets.set(key, bucket);
  }
  const winner = [...buckets.values()].sort((a, b) => b.weight - a.weight)[0];
  return winner?.sums.map(channel => Math.round(channel / winner.weight));
}

const wallpaperLayerId = 'dsh-wallpaper-engine-layer';
const paletteMedia = 'img, video, canvas';
let cachedWallpaperColor;
function wallpaperMedia(root, selector = paletteMedia) {
  return [...(root?.querySelectorAll(selector) ?? [])]
    .filter(node => node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden' &&
      getComputedStyle(node).opacity !== '0')
    .sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight);
}

function observeWallpaperColor(onSample) {
  let poster, posterUrl, activeKey, attempts, delivered;
  const takeSample = layer => {
    const sources = wallpaperMedia(layer, paletteMedia + ', iframe');
    const posterSrc = layer?.querySelector('[data-we-frame-src]')?.dataset.weFrameSrc ??
      [...sources].find(node => node.tagName === 'VIDEO' && node.poster)?.poster;
    if (posterSrc !== posterUrl) {
      posterUrl = posterSrc;
      poster = null;
      if (posterUrl) {
        poster = new Image();
        poster.crossOrigin = 'anonymous';
        poster.src = posterUrl;
      }
    }
    const candidates = sources.flatMap(node => node.tagName === 'IFRAME' ? wallpaperMedia(node.contentDocument) : [node]);
    if (poster?.naturalWidth > 0) candidates.unshift(poster);
    const canvas = document.createElement('canvas');
    canvas.width = 40;
    canvas.height = 25;
    for (const candidate of candidates) {
      try {
        canvas.width = 40;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(candidate, 0, 0, 40, 25);
        const color = dominantColor(ctx.getImageData(0, 0, 40, 25).data);
        if (color && Math.max(...color) > 24) {
          return { color, source: 'wallpaper' };
        }
      } catch {}
    }
    return null;
  };
  const refresh = () => {
    const layer = document.getElementById(wallpaperLayerId);
    const key = layer?.dataset.weWid || layer?.dataset.weKey || layer || 'interface:' +
      (document.documentElement.dataset.theme ?? '');
    if (activeKey !== key) {
      activeKey = key;
      attempts = 0;
      delivered = false;
    }
    if (delivered) return;
    let sample = cachedWallpaperColor?.key === key ? cachedWallpaperColor.sample : null;
    if (!sample && layer) {
      sample = takeSample(layer);
      if (!sample && ++attempts < 4) return;
    }
    sample ??= interfaceColor();
    cachedWallpaperColor = { key, sample };
    delivered = true;
    onSample(sample);
  };
  refresh();
  const timer = window.setInterval(refresh, 800);
  return () => window.clearInterval(timer);
}

function interfaceColor() {
  const sidebar = document.querySelector('.gsa-trigger')?.closest('aside,[data-sidebar]') ?? document.body;
  const css = getComputedStyle(sidebar);
  const root = getComputedStyle(document.documentElement);
  const dark = luminance(parseColor(css.backgroundColor) ?? [30, 30, 30]) < .5;
  const wallpaperTint = root.getPropertyValue('--we-surface-tint-' + (dark ? 'dark' : 'light'));
  for (const value of [wallpaperTint, css.backgroundColor, css.getPropertyValue('--dsw-specific-sidebar-fill'),
    getComputedStyle(document.body).backgroundColor]) {
    const color = parseColor(value);
    if (color) return { color, source: 'interface' };
  }
  return { source: 'default' };
}

function parseColor(value) {
  if (!CSS.supports('color', value.trim()) || /^(inherit|initial|currentcolor|unset)$/i.test(value.trim())) return null;
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  context.fillStyle = value.trim();
  context.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
  return a > 30 ? [r, g, b] : null;
}

function paletteStyle(tokens) {
  return Object.fromEntries(Object.entries(tokens).map(([name, value]) =>
    ['--gsa-' + name, Array.isArray(value) ? rgb(value) : value]));
}
