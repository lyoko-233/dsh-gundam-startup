import { readFile, writeFile } from 'node:fs/promises';

const read = (name, encoding = 'utf8') => readFile(new URL(name, import.meta.url), encoding);
const [source, palette, client, css, chrome, gundam, dsh] = await Promise.all([
  read('core.mjs'), read('palette.mjs'), read('client.source.js'), read('style.css'), read('playback-chrome.css'),
  read('assets/handoff-gundam.webp', 'base64'), read('assets/handoff-dsh.webp', 'base64')
]);
const core = source.replace(/^export /gm, '');
const bundle = `window.__ModuleLoader__.load({
  id: "dsh-gundam-startup",
  factory: (require) => {
    const React = require("react");
    const styling = ${JSON.stringify(css)};
    const playbackChromeCss = ${JSON.stringify(chrome)};
    const handoffImages = ${JSON.stringify({ film: 'data:image/webp;base64,' + gundam, app: 'data:image/webp;base64,' + dsh })};
${core}
${palette.replace(/^export /gm, '')}
${client}
    return { apply };
  }
});
`;
await writeFile(new URL('client.js', import.meta.url), bundle);
