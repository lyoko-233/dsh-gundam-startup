import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import * as esbuild from 'esbuild';
import { chromium } from 'playwright-core';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { apply } from '../host.mjs';
import { baseRoute, normalizeSettings } from '../core.mjs';

const hostReact = (await esbuild.build({
  stdin: {
    contents: "import React from 'react'; import { createRoot } from 'react-dom/client'; window.testHost={React,createRoot};",
    resolveDir: process.cwd()
  },
  bundle: true, write: false, define: { 'process.env.NODE_ENV': '"production"' }
})).outputFiles[0].text;
const client = await readFile(new URL('../client.js', import.meta.url), 'utf8');
const previous = process.env.DSH_HOME;
const home = await mkdtemp(join(tmpdir(), 'gundam-browser-'));
process.env.DSH_HOME = home;
let route, injectIndex;
apply({ effect: callback => callback(), on: (event, fn) => {
  assert.equal(event, 'webserver/index-inject');
  injectIndex = fn;
}, webServer: { register: value => { route = value; } } });
const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>DSH 插件槽位验证</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#f2eff5;background:#221d2b;font:14px system-ui}
aside{width:250px;height:100dvh;background:#443448;padding:16px;display:flex;flex-direction:column;gap:15px}
aside h1{font-size:19px;margin:0}aside p{margin:0}
#footer{margin-top:auto;display:flex;gap:9px;align-items:center;border-bottom:1px solid #635165;padding:5px 0}
#footer .neighbor{border:0;border-radius:8px;background:#59485d;color:#fff;width:32px;height:32px}
#overlay{position:relative;z-index:1}
[data-windows-menu],.dshwv-root,.test-avatar{position:fixed;z-index:2147483647;padding:7px;background:#624978}
[data-windows-menu]{top:0;left:0}.dshwv-root{right:0;bottom:0}.test-avatar{top:0;right:0}
body, .test-avatar{app-region:drag}
section, [role=dialog], header, footer {background-color:#b77990!important}
#dsh-wallpaper-engine-layer{position:fixed;inset:0;z-index:-1;background:#221d2b}
#dsh-wallpaper-engine-layer canvas{width:100%;height:100%}
</style></head><body><aside><h1>DSH 插件槽位验证</h1><p>新会话</p><div id="footer"><button class="neighbor">录</button><button class="neighbor">设</button><div id="action"></div></div><p>测试帐号</p></aside>
<div data-windows-menu>应用 编辑</div><div class="test-avatar">顶栏头像</div><div class="dshwv-root">桌宠</div>
<div id="dsh-wallpaper-engine-layer"><canvas width="32" height="20"></canvas></div>
<div id="overlay"></div>
<script>
document.documentElement.dataset.windowsTitlebar='';
document.body.style.setProperty('--dsw-specific-sidebar-fill','#334455');
document.body.style.setProperty('--dsw-alias-label-primary','#ddeeff');
const probe=document.createElement('span');
probe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;background-color:var(--dsw-specific-sidebar-fill);color:var(--dsw-alias-label-primary)';
document.body.append(probe);
window.captionHistory=[];
function sampleChrome(){
 const css=getComputedStyle(probe);
 window.captionColors=[css.backgroundColor,css.color];
 window.captionHistory.push({
   colors:window.captionColors,
   phase:document.documentElement.dataset.gsaBoot,
   playing:!!document.querySelector('.gsa-play[open]')
 });
}
const chromeObserver=new MutationObserver(sampleChrome);
chromeObserver.observe(document.head,{childList:true,subtree:true,characterData:true});
chromeObserver.observe(document.body,{attributes:true,attributeFilter:['style','data-ds-dark-theme']});
sampleChrome();
// Theme can change while DSH is starting. Exercise both directions.
function changeCaptionTheme(color,ink){
 document.body.style.setProperty('--dsw-specific-sidebar-fill',color);
 document.body.style.setProperty('--dsw-alias-label-primary',ink);
}
setTimeout(()=>changeCaptionTheme('#ffffff','#111111'),75);
setTimeout(()=>changeCaptionTheme('#334455','#ddeeff'),150);
window.beforeBoot = [];
function watchFirstPaint() {
 if(document.querySelector('.gsa-play[open]')) return;
 window.beforeBoot.push(getComputedStyle(document.body).opacity);
 requestAnimationFrame(watchFirstPaint);
}
watchFirstPaint();
</script><script src="/test-react.js"></script><script>
window.__ModuleLoader__ = {load(entry){window.testPlugin=entry.factory(name => {
 if(name !== 'react') throw Error(name);
 return window.testHost.React;
})}};
</script><script src="/client.js"></script><script>
const elements = [];
const wallpaper = document.querySelector('#dsh-wallpaper-engine-layer canvas').getContext('2d');
wallpaper.fillStyle = '#9c467a';
wallpaper.fillRect(0,0,32,20);
const slots = {
 inject(name, callback){callback()},
 register(options, Component){
  elements.push(options);
  const id = options.name === 'shell.overlay' ? 'overlay' : 'action';
  window.testHost.createRoot(document.getElementById(id)).render(window.testHost.React.createElement(Component, {}));
 }
};
const binding={key:'example',hooks:{session:{getSnapshot:()=>({blank:true,sessionId:'example'}),subscribe:()=>()=>{}}}};
const services={slots,uiSession:{adapter:{current:{getSnapshot:()=>location.search.includes('no-session') ? null : binding,subscribe:()=>()=>{}}}},effect:f=>f()};
if(!location.search.includes('no-client')) window.testPlugin.apply({inject(names,callback){callback(services)}});
window.registeredSlots=elements;
if(location.search.includes('legacy')) {
 const old=document.createElement('div');old.className='dba-root';old.textContent='旧片头测试';document.body.append(old);
}
</script></body></html>`;
const server = createServer((req, res) => {
  if (req.url === baseRoute + '/library') { setTimeout(() => { void route.handler(req, res); }, 450); return; }
  if (req.url.startsWith(baseRoute)) { void route.handler(req, res); return; }
  const scripts = { '/test-react.js': hostReact, '/client.js': client };
  const script = scripts[req.url];
  res.setHeader('Content-Type', script ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8');
  if (script) { res.end(script); return; }
  const rows = [];
  injectIndex(rows);
  const head = req.url.includes('desktop') ?
    '<script>for(const row of ' + JSON.stringify(rows).replaceAll('<', '\\u003c') +
      '){const script=document.createElement("script");script.textContent=row.text;document.head.append(script)}</script>' :
    rows.map(row => '<script>' + row.text + '</script>').join('');
  res.end(html.replace('<head>', '<head>' + head));
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true, args: ['--autoplay-policy=user-gesture-required']
});
try {
  const base = 'http://127.0.0.1:' + server.address().port;
  const page = await browser.newPage({ viewport: { width: 1160, height: 800 } });
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on('pageerror', error => { errors.push(error.message); console.error(error.message); });
  await page.goto(base);
  const overlay = page.locator('.gsa-play');
  const playVideo = overlay.locator('video');
  const hiddenCaption = ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0)'];
  const normalCaption = ['rgb(51, 68, 85)', 'rgb(221, 238, 255)'];
  const reveal = async () => {
    assert.equal(await overlay.getByRole('button', { name: '全屏', exact: true }).count(), 0);
    assert.equal(await overlay.getByRole('button', { name: /跳过/ }).count(), 0);
    const surface = await overlay.boundingBox();
    await page.mouse.move(30, surface.height - 28);
    assert.equal(await overlay.getByRole('button', { name: '全屏', exact: true }).count(), 0);
    await page.mouse.click(30, surface.height - 28);
    const fullscreen = await overlay.getByRole('button', { name: '全屏', exact: true }).boundingBox();
    const skip = await overlay.getByRole('button', { name: /跳过/ }).boundingBox();
    assert.ok(fullscreen.x < skip.x && skip.x < 170 && fullscreen.y === skip.y);
  };
  await page.waitForSelector('.gsa-play[data-started="true"]', { timeout: 10000 });
  const initialTime = await playVideo.evaluate(video => video.currentTime);
  assert.ok(await page.evaluate(() => window.beforeBoot.length > 3 && window.beforeBoot.every(value => value === '0')),
    'shell became visible before the boot player opened');
  assert.equal(await page.locator('#gsa-boot-cover').count(), 0);
  assert.ok(initialTime < 2, 'cold start should begin at the opening');
  assert.equal(await overlay.evaluate(element => element.matches(':modal')), true);
  assert.deepEqual(await page.evaluate(() => window.captionColors), hiddenCaption);
  const history = await page.evaluate(() => window.captionHistory);
  assert.equal(history[0].phase, 'waiting');
  assert.ok(history.length > 3, 'expected caption samples during early theme changes');
  for (const entry of history) assert.deepEqual(entry.colors, hiddenCaption);
  assert.equal(await page.locator('[data-windows-menu]').evaluate(node => getComputedStyle(node).visibility), 'hidden');
  assert.equal(await page.locator('.dshwv-root').evaluate(node => getComputedStyle(node).visibility), 'hidden');
  assert.equal(await page.evaluate(() =>
    document.elementFromPoint(innerWidth - 12, 12)?.closest('.gsa-play') !== null), true);
  await reveal();
  assert.equal(await overlay.getByRole('button', { name: '全屏', exact: true }).evaluate(node => getComputedStyle(node).appRegion), 'no-drag');
  await overlay.getByRole('button', { name: '全屏', exact: true }).click();
  await page.waitForFunction(() => document.fullscreenElement?.className === 'gsa-play-surface');
  await overlay.getByRole('button', { name: '退出全屏' }).click();
  await page.waitForFunction(() => !document.fullscreenElement);
  await overlay.getByRole('button', { name: /跳过/ }).click();
  await page.waitForSelector('.gsa-play[data-leaving="true"]');
  assert.deepEqual(await page.evaluate(() => window.captionColors), hiddenCaption);
  await overlay.waitFor({ state: 'detached' });
  assert.deepEqual(await page.evaluate(() => window.captionColors), normalCaption);
  assert.equal(await page.locator('#gsa-playback-chrome').count(), 0);
  assert.equal(await page.locator('[data-windows-menu]').evaluate(node => getComputedStyle(node).visibility), 'visible');
  assert.equal(await page.locator('.dshwv-root').evaluate(node => getComputedStyle(node).visibility), 'visible');
  await page.getByRole('button', { name: '高达开机动画设置' }).click();
  const dialog = page.getByRole('dialog', { name: '高达开机动画' });
  await dialog.waitFor();
  const initialBounds = await dialog.boundingBox();
  const initialColor = await dialog.evaluate(node => getComputedStyle(node).backgroundColor);
  assert.notEqual(initialColor, 'rgb(183, 121, 144)');
  assert.equal(await dialog.getByText('总长 19.55 秒', { exact: true }).count(), 2);
  assert.equal(await dialog.getByRole('spinbutton', { name: '结束点（秒）' }).inputValue(), '16.00');

  const enabled = dialog.getByRole('switch', { name: '启用开机动画' });
  await enabled.uncheck();
  assert.equal(await page.locator('.gsa-trigger').getAttribute('data-enabled'), 'false');
  const dimEye = await page.locator('.gsa-eyes').evaluate(node => getComputedStyle(node).fill);
  await enabled.check();
  const litEye = await page.locator('.gsa-eyes').evaluate(node => getComputedStyle(node).fill);
  assert.notEqual(litEye, dimEye);
  assert.equal(await page.locator('.gsa-eye-halo').evaluate(node => getComputedStyle(node).animationName), 'gsa-ignite');
  assert.equal(await page.locator('#footer .neighbor').count(), 2);
  await dialog.getByRole('switch', { name: '播放声音' }).uncheck();
  await dialog.getByRole('slider', { name: '播放速度' }).press('End');
  assert.equal(await dialog.getByRole('slider', { name: '画面尺寸' }).count(), 0);
  const split = dialog.getByRole('spinbutton', { name: '分段点（秒）' });
  await split.fill('8.40');
  await split.press('Enter');
  assert.equal(await dialog.getByRole('slider', { name: '分段点' }).inputValue(), '8.4');
  const end = dialog.getByRole('spinbutton', { name: '结束点（秒）' });
  await end.fill('15');
  await end.press('Enter');
  await dialog.getByRole('slider', { name: '结束点' }).press('ArrowLeft');
  assert.equal(await end.inputValue(), '14.99');
  await dialog.getByRole('tab', { name: '配色' }).click();
  assert.deepEqual(await dialog.boundingBox(), initialBounds);
  assert.equal(await dialog.getByText('当前配色取自 DSH 壁纸。').count(), 1);
  await page.evaluate(() => {
    const layer = document.getElementById('dsh-wallpaper-engine-layer');
    layer.dataset.weKey = 'dark-wallpaper-with-green';
    wallpaper.fillStyle = '#12111c';
    wallpaper.fillRect(0, 0, 32, 20);
    wallpaper.fillStyle = '#36bf72';
    wallpaper.fillRect(12, 5, 8, 10);
  });
  await page.waitForFunction(initial => getComputedStyle(document.getElementById('gsa-settings')).backgroundColor !== initial, initialColor);
  const followed = await dialog.evaluate(node => getComputedStyle(node).backgroundColor.match(/\d+/g).map(Number));
  assert.ok(followed[1] > followed[0] + 18, 'follow mode should use the visible green instead of the dark background');
  await page.evaluate(() => {
    wallpaper.fillStyle = '#d03445';
    wallpaper.fillRect(0, 0, 32, 20);
  });
  await page.waitForTimeout(1900);
  assert.deepEqual(await dialog.evaluate(node => getComputedStyle(node).backgroundColor.match(/\d+/g).map(Number)), followed);
  await page.getByRole('button', { name: '关闭设置' }).click();
  await page.getByRole('button', { name: '高达开机动画设置' }).click();
  assert.deepEqual(await dialog.evaluate(node => getComputedStyle(node).backgroundColor.match(/\d+/g).map(Number)), followed);
  await dialog.getByRole('tab', { name: '配色' }).click();

  for (const name of ['深海蓝', '石墨灰', '暖棕', '浅色']) {
    await dialog.getByRole('button', { name }).click();
    assert.equal(await dialog.getByRole('button', { name }).getAttribute('aria-pressed'), 'true');
  }
  assert.equal(await dialog.evaluate(node => getComputedStyle(node).colorScheme), 'light');
  await dialog.getByRole('button', { name: '深海蓝' }).click();
  await dialog.getByRole('tab', { name: '衔接效果' }).click();
  assert.deepEqual(await dialog.boundingBox(), initialBounds);
  assert.equal(await dialog.locator('.gsa-handoff-diagram').count(), 4);
  await page.waitForFunction(() => [...document.querySelectorAll('.gsa-handoff-diagram img')].length === 8 &&
    [...document.querySelectorAll('.gsa-handoff-diagram img')].every(img => img.complete && img.naturalWidth > 300));
  await dialog.getByRole('button', { name: /暗场过渡/ }).click();
  const handoff = dialog.getByRole('spinbutton', { name: '衔接时长（秒）' });
  await handoff.fill('0.8');
  await handoff.press('Enter');

  await dialog.getByRole('tab', { name: '播放设置' }).click();
  await dialog.getByRole('button', { name: '铺满窗口' }).click();
  await dialog.getByRole('button', { name: '第二段' }).click();
  await dialog.getByRole('button', { name: '预览所选片段' }).click();
  await page.waitForSelector('.gsa-play[data-started="true"]');
  assert.equal(await page.locator('#gsa-settings').evaluate(node => getComputedStyle(node).visibility), 'hidden');
  const second = await playVideo.evaluate(video => ({ t: video.currentTime, speed: video.playbackRate,
    muted: video.muted, fit: getComputedStyle(video).objectFit }));
  assert.ok(second.t >= 8.38 && second.t < 10.3);
  assert.equal(second.speed, 2);
  assert.equal(second.muted, true);
  assert.equal(second.fit, 'cover');
  assert.equal(await overlay.getAttribute('data-handoff'), 'dip');
  await playVideo.evaluate(video => { video.currentTime = 13.7; });
  await page.waitForSelector('.gsa-play[data-leaving="true"]');
  assert.equal(await overlay.evaluate(node => node.style.getPropertyValue('--gsa-handoff')), '800ms');
  await overlay.waitFor({ state: 'detached' });
  await dialog.getByRole('button', { name: '第一段' }).click();
  await dialog.getByRole('switch', { name: '播放声音' }).check();
  await dialog.getByRole('button', { name: '预览所选片段' }).click();
  await page.waitForSelector('.gsa-play[data-started="true"]');
  assert.ok(await playVideo.evaluate(video => video.currentTime) < 2);
  await playVideo.evaluate(video => { video.currentTime = 8.05; });
  await page.waitForSelector('.gsa-play[data-holding="true"]');
  const holdStarted = Date.now();
  await page.waitForFunction(() => {
    const video = document.querySelector('.gsa-play video');
    return video && !video.paused && !video.muted && video.volume > .15 && video.currentTime < 7.95;
  });
  const still = overlay.locator('canvas');
  assert.ok(await still.evaluate(canvas => canvas.width > 0 && canvas.height > 0));
  assert.equal(await still.evaluate(canvas => getComputedStyle(canvas).opacity), '1');
  await page.waitForSelector('.gsa-play[data-leaving="true"]');
  assert.ok(Date.now() - holdStarted >= 1020);
  await overlay.waitFor({ state: 'detached' });
  await dialog.getByRole('button', { name: '完整版' }).click();
  await dialog.getByRole('button', { name: '预览所选片段' }).click();
  await page.waitForSelector('.gsa-play[data-started="true"]');
  await playVideo.evaluate(video => { video.currentTime = 10.0; });
  await page.waitForFunction(() => document.querySelector('video')?.currentTime > 10.17);
  assert.equal(await overlay.getAttribute('data-leaving'), 'false');
  await page.keyboard.press('Escape');
  await overlay.waitFor({ state: 'detached' });
  await dialog.getByRole('tab', { name: '衔接效果' }).click();
  for (const [label, id] of [['交叉淡入','fade'],['柔焦淡入','blur'],['上滑揭幕','lift']]) {
    await dialog.getByRole('button', { name: new RegExp(label) }).click();
    await dialog.getByRole('button', { name: '预览衔接效果' }).click();
    await page.waitForSelector('.gsa-play[data-started="true"]');
    assert.equal(await overlay.getAttribute('data-handoff'), id);
    const t = await playVideo.evaluate(video => video.currentTime);
    assert.ok(t >= 11.96 && t < 13.4, 'preview should seek to the last 3 seconds of the edited 14.99s range');
    await reveal();
    if (id === 'lift') {
      await overlay.getByRole('button', { name: '全屏', exact: true }).click();
      await page.waitForFunction(() => document.fullscreenElement?.className === 'gsa-play-surface');
    }
    await overlay.getByRole('button', { name: /跳过/ }).click();
    await page.waitForSelector('.gsa-play[data-leaving="true"]');
    await overlay.waitFor({ state: 'detached' });
    assert.equal(await page.evaluate(() => Boolean(document.fullscreenElement)), false);
  }
  await dialog.getByRole('tab', { name: '片库' }).click();
  assert.deepEqual(await dialog.boundingBox(), initialBounds);
  assert.equal(await dialog.getByRole('switch', { name: '进入本会话时播放' }).count(), 0);
  await dialog.getByLabel('本会话片头').selectOption('builtin:zaft-v35');
  await dialog.getByRole('tab', { name: '播放设置' }).click();
  await dialog.getByRole('button', { name: '恢复内置视频预设' }).click();
  await page.waitForFunction(input => input.value === '9.88', await split.elementHandle());
  assert.equal(await split.inputValue(), '9.88');
  assert.equal(await end.inputValue(), '16.00');
  assert.equal(await dialog.getByRole('slider', { name: '播放速度' }).inputValue(), '0.9');
  assert.equal(await dialog.getByRole('button', { name: '完整显示' }).getAttribute('aria-pressed'), 'true');
  await page.setViewportSize({ width: 428, height: 760 });

  const panel = await dialog.boundingBox();
  assert.ok(panel.x >= 0 && panel.x + panel.width <= 428 && panel.y >= 41);
  const body = dialog.locator('.gsa-body');
  assert.ok(await body.evaluate(node => node.scrollHeight > node.clientHeight && getComputedStyle(node).overflowY === 'auto'));
  await dialog.getByRole('tab', { name: '片库' }).click();
  assert.deepEqual(await dialog.boundingBox(), panel);
  assert.deepEqual(errors, []);
  await page.close();

  const legacy = await browser.newPage();
  await legacy.goto(base + '/?legacy');
  await legacy.waitForSelector('.gsa-trigger');
  await legacy.waitForTimeout(950);
  assert.equal(await legacy.locator('.gsa-play').count(), 0, 'must yield to a legacy intro');
  await legacy.close();

  const noSession = await browser.newPage();
  await noSession.goto(base + '/?no-session&desktop');
  await noSession.waitForSelector('.gsa-play[data-started="true"]');
  assert.equal(await noSession.locator('.gsa-play').getAttribute('aria-label'), '播放开机动画');
  assert.ok(await noSession.evaluate(() => window.beforeBoot.length > 3 && window.beforeBoot.every(value => value === '0')));
  const desktopHistory = await noSession.evaluate(() => window.captionHistory);
  for (const entry of desktopHistory) assert.deepEqual(entry.colors, hiddenCaption);
  await noSession.locator('.gsa-play video').evaluate(video => { video.currentTime = 15.78; });
  await noSession.waitForSelector('.gsa-play[data-leaving="true"]');
  await noSession.evaluate(() => changeCaptionTheme('#ffffff','#111111'));
  assert.deepEqual(await noSession.evaluate(() => window.captionColors), hiddenCaption);
  await noSession.locator('.gsa-play').waitFor({ state: 'detached' });
  assert.deepEqual(await noSession.evaluate(() => window.captionColors), ['rgb(255, 255, 255)', 'rgb(17, 17, 17)']);
  await noSession.close();

  const unavailable = await browser.newPage();
  await unavailable.goto(base + '/?no-client');
  await unavailable.waitForFunction(() => document.documentElement.dataset.gsaBoot === 'expired', null, { timeout: 7000 });
  assert.equal(await unavailable.locator('body').evaluate(node => getComputedStyle(node).opacity), '1');
  assert.equal(await unavailable.locator('.gsa-play').count(), 0);
  assert.equal(await unavailable.locator('#gsa-playback-chrome').count(), 0);
  assert.deepEqual(await unavailable.evaluate(() => window.captionColors), normalCaption);
  await unavailable.close();

  const refusedMedia = await browser.newPage();
  await refusedMedia.route('**/dsh-gundam-startup/media/**', req => req.abort('failed'));
  await refusedMedia.goto(base);
  await refusedMedia.waitForFunction(() => document.documentElement.dataset.gsaBoot === 'playing' &&
    !document.getElementById('gsa-playback-chrome'));
  assert.deepEqual(await refusedMedia.evaluate(() => window.captionColors), normalCaption);
  assert.equal(await refusedMedia.locator('.gsa-play').count(), 0);
  await refusedMedia.close();

  const saved = JSON.parse(await readFile(join(home, 'gundam-startup', 'settings.json'), 'utf8'));
  assert.equal(saved.speed, .9);
  assert.equal(saved.mode, 'full');
  assert.equal(saved.conversations.example.selectedClipId, 'builtin:zaft-v35');
  assert.equal(saved.splits['builtin:zaft-v35'], 9.88);
  assert.equal(saved.ends['builtin:zaft-v35'], 16);
  assert.equal(saved.handoff, 'fade');
  assert.equal(saved.handoffDuration, .46);
  console.log('Browser: caption hidden from first probe through theme changes and fade, restored after normal end, skip, timeout and media error.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
  if (previous === undefined) delete process.env.DSH_HOME; else process.env.DSH_HOME = previous;
  assert.equal(dirname(resolve(home)), resolve(tmpdir()));
  await rm(home, { recursive: true, force: true });
}
