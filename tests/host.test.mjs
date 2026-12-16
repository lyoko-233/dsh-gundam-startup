import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { apply } from '../host.mjs';
import { baseRoute, builtinClip } from '../core.mjs';

test('DSH route serves ranged media, stores settings and imports a video', async () => {
  const home = await mkdtemp(join(tmpdir(), 'gundam-startup-'));
  const previous = process.env.DSH_HOME;
  process.env.DSH_HOME = home;
  let route, injectIndex;
  apply({ effect: run => run(), on: (event, fn) => {
    assert.equal(event, 'webserver/index-inject');
    injectIndex = fn;
  }, webServer: { register: value => { route = value; } } });
  const rows = () => {
    const result = [];
    injectIndex(result);
    return result;
  };
  const server = createServer(route.handler);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = 'http://127.0.0.1:' + server.address().port + baseRoute;
  const headers = { 'x-gundam-startup': '1', 'content-type': 'application/json' };
  try {
    assert.equal(route.path, baseRoute);
    const [bootScript] = rows();
    assert.equal(bootScript.kind, 'script');
    assert.equal(bootScript.placement, 'head');
    assert.match(bootScript.text, /gsa-boot-cover/);
    assert.match(bootScript.text, /gsa-playback-chrome/);
    const existingRows = [{ kind: 'script-src', src: '/example.js' }];
    injectIndex(existingRows);
    assert.equal(existingRows[0].text, bootScript.text);
    const library = await (await fetch(url + '/library')).json();
    assert.equal(library.clips[0].id, builtinClip);
    assert.equal(library.clips[0].label, '自由高达 · V38');
    assert.equal(library.clips[0].file, undefined);
    const media = url + '/media/' + encodeURIComponent(builtinClip);
    const head = await fetch(media, { method: 'HEAD' });
    assert.equal(head.headers.get('content-type'), 'video/mp4');
    const chunk = await fetch(media, { headers: { Range: 'bytes=0-63' } });
    assert.equal(chunk.status, 206);
    assert.equal((await chunk.arrayBuffer()).byteLength, 64);
    assert.match(chunk.headers.get('content-range'), /^bytes 0-63\//);
    const badRange = await fetch(media, { headers: { Range: 'bytes=99-12' } });
    assert.equal(badRange.status, 416);
    const path = url + '/settings';
    const forbidden = await fetch(path, { method: 'POST', body: '{}' });
    assert.equal(forbidden.status, 403);
    const saved = await fetch(path, { method: 'POST', headers, body: JSON.stringify({ enabled: false, speed: .75, mode: 'second' }) });
    assert.equal(saved.status, 200);
    const state = JSON.parse(await readFile(join(home, 'gundam-startup', 'settings.json'), 'utf8'));
    assert.equal(state.enabled, false);
    assert.equal(state.speed, .75);
    assert.equal(state.mode, 'second');
    assert.deepEqual(rows(), []);
    const useNew = await fetch(path, { method: 'POST', headers, body: JSON.stringify({ enabled: true, trigger: 'new' }) });
    assert.equal(useNew.status, 200);
    assert.deepEqual(rows(), []);
    const payload = await readFile(new URL('../assets/ZAFT-V38.mp4', import.meta.url));
    const imported = await fetch(url + '/import', { method: 'POST', body: payload, headers: {
      'x-gundam-startup': '1', 'x-gundam-filename': encodeURIComponent('自定义片头.mp4')
    } });
    assert.equal(imported.status, 201);
    const { clipId } = await imported.json();
    const after = await (await fetch(url + '/library')).json();
    assert.equal(after.clips.find(clip => clip.id === clipId)?.label, '自定义片头');
    assert.equal(after.settings.selectedClipId, builtinClip);
    assert.equal((await fetch(url + '/media/' + encodeURIComponent('../settings.json'))).status, 404);
  } finally {
    await new Promise(resolve => server.close(resolve));
    if (previous === undefined) delete process.env.DSH_HOME; else process.env.DSH_HOME = previous;
    assert.equal(dirname(resolve(home)), resolve(tmpdir()));
    await rm(home, { recursive: true, force: true });
  }
});
