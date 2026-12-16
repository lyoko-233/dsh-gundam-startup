(() => {
  const root = document.documentElement;
  try { if (sessionStorage.getItem('dsh-gundam-startup:boot') === '1') return; } catch {}
  const chrome = document.createElement('style');
  chrome.id = 'gsa-playback-chrome';
  chrome.textContent = playbackChromeCss;
  const cover = document.createElement('style');
  cover.id = 'gsa-boot-cover';
  cover.textContent = 'html[data-gsa-boot=waiting]{background:#05070b!important}' +
    'html[data-gsa-boot=waiting]>body{opacity:0!important;visibility:hidden!important;pointer-events:none!important}';
  let timeout;
  const release = () => {
    clearTimeout(timeout);
    cover.remove();
    if (root.dataset.gsaBoot !== 'playing') chrome.remove();
  };
  cover.addEventListener('gsa-release', release, { once: true });
  root.dataset.gsaBoot = 'waiting';
  document.head.append(chrome, cover);
  timeout = setTimeout(() => {
    root.dataset.gsaBoot = 'expired';
    release();
  }, 5500);
})();
