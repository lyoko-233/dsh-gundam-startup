window.__ModuleLoader__.load({
  id: "dsh-gundam-startup",
  factory: (require) => {
    const React = require("react");
    const styling = ".gsa-trigger {\n  display:grid; place-items:center; width:36px; height:36px; padding:0;\n  border:1px solid transparent; border-radius:8px; background:transparent;\n  color:#929aa5; cursor:pointer; line-height:1;\n  transition:background 160ms, color 160ms;\n}\n.gsa-trigger:hover,.gsa-trigger[aria-expanded=true] { background:#8295a326; }\n.gsa-mark { overflow:visible; }\n.gsa-trigger .gsa-helmet { fill:#252931; stroke:currentColor; stroke-width:1.45; }\n.gsa-trigger .gsa-crest { fill:#777d87; stroke:#424750; stroke-width:.55; }\n.gsa-trigger .gsa-detail { fill:none; stroke:currentColor; stroke-width:1.35; stroke-linejoin:round; }\n.gsa-trigger .gsa-eyes { fill:#70747c; }\n.gsa-trigger .gsa-eye-halo { fill:#ffbf22; opacity:0; filter:blur(2px); transform-origin:50% 58%; }\n.gsa-trigger[data-enabled=true] { color:#f2f6fa; }\n.gsa-trigger[data-enabled=true] .gsa-helmet { fill:#273647; }\n.gsa-trigger[data-enabled=true] .gsa-crest { fill:#edf2f7; stroke:#8597a8; }\n.gsa-trigger[data-enabled=true] .gsa-eyes {\n  fill:#fff9b0; filter:drop-shadow(0 0 1px #ffde4c) drop-shadow(0 0 2px #ffc035);\n}\n.gsa-trigger[data-enabled=true] .gsa-eye-halo { opacity:.68; animation:gsa-ignite 1.3s ease-out both; }\n@keyframes gsa-ignite {\n  0% { opacity:0; transform:scale(.9); }\n  19% { opacity:1; filter:blur(3px) drop-shadow(0 0 3px #ffd046); transform:scale(1.72); }\n  100% { opacity:.68; transform:scale(1); }\n}\n\n#gsa-settings,.gsa-play {\n  font:14px/1.45 \"Microsoft YaHei UI\",\"Noto Sans CJK SC\",system-ui,sans-serif;\n  box-sizing:border-box;\n}\n#gsa-settings *,.gsa-play * { box-sizing:border-box; }\nhtml body #gsa-settings.gsa-panel {\n  position:fixed; z-index:320000; width:min(402px,calc(100vw - 24px));\n  bottom:var(--gsa-bottom); height:min(680px,calc(100dvh - var(--gsa-bottom) - var(--gsa-top-space,12px)));\n  display:flex; flex-direction:column;\n  background:var(--gsa-surface)!important; color:var(--gsa-color)!important;\n  border:1px solid var(--gsa-line); border-radius:14px;\n  color-scheme:var(--gsa-scheme); overflow:hidden; box-shadow:0 14px 40px #03081260;\n}\nhtml[data-windows-titlebar] #gsa-settings { --gsa-top-space:42px; }\nhtml body #gsa-settings[data-preview=true] { visibility:hidden!important; }\n#gsa-settings :where(button,input,select) { font:inherit; }\n#gsa-settings :where(header,footer,fieldset,legend,label,h2,strong) { color:inherit; }\n#gsa-settings button {\n  background:var(--gsa-button-bg,var(--gsa-quiet))!important;\n  color:var(--gsa-button-text,var(--gsa-color))!important;\n  border:1px solid var(--gsa-button-border,var(--gsa-edge));\n  border-radius:7px; padding:5px 9px; min-height:31px; cursor:pointer; white-space:nowrap;\n  box-shadow:none!important;\n}\n#gsa-settings button:hover:not(:disabled) { --gsa-button-bg:var(--gsa-hover); }\n#gsa-settings button:disabled { opacity:.67; cursor:default; }\n#gsa-settings :focus-visible,.gsa-trigger:focus-visible,.gsa-play button:focus-visible {\n  outline:2px solid var(--gsa-accent,#fff3a0); outline-offset:2px;\n}\n#gsa-settings .gsa-panel-head,#gsa-settings .gsa-panel-foot {\n  display:flex; align-items:center; justify-content:space-between; gap:12px;\n  padding:12px 16px; flex:none; background:var(--gsa-surface)!important;\n}\n#gsa-settings .gsa-panel-head { padding-bottom:6px; }\n#gsa-settings .gsa-panel-head h2 { margin:0; font-size:18px; font-weight:700; line-height:1.35; }\n#gsa-settings .gsa-panel-tools { display:flex; flex:none; gap:4px; }\n#gsa-settings .gsa-reset {\n  display:grid; place-items:center; width:31px; height:31px; padding:0;\n  --gsa-button-bg:transparent; --gsa-button-text:var(--gsa-muted); border-color:transparent;\n}\n#gsa-settings .gsa-close {\n  --gsa-button-bg:transparent; --gsa-button-text:var(--gsa-muted);\n  border:0; padding:0; width:31px; height:31px; font-size:23px; line-height:1;\n}\n#gsa-settings .gsa-tabs { display:flex; gap:clamp(10px,3.5vw,19px); padding:0 16px; border-bottom:1px solid var(--gsa-line); flex:none; }\n#gsa-settings .gsa-tabs button {\n  --gsa-button-bg:transparent; --gsa-button-text:var(--gsa-muted);\n  border:0; border-bottom:2px solid transparent; border-radius:0; padding:8px 0 9px;\n}\n#gsa-settings .gsa-tabs button[aria-selected=true] { --gsa-button-text:var(--gsa-accent); border-bottom-color:var(--gsa-accent); font-weight:650; }\n#gsa-settings .gsa-tabs button:hover:not(:disabled) { --gsa-button-bg:transparent; --gsa-button-text:var(--gsa-color); }\n#gsa-settings .gsa-body {\n  flex:1; min-height:0; padding:10px 16px 13px; overflow:auto;\n  scrollbar-gutter:stable; scrollbar-color:var(--gsa-edge) transparent;\n}\n#gsa-settings .gsa-switch-row { display:flex; align-items:center; justify-content:space-between; min-height:36px; gap:12px; }\n#gsa-settings .gsa-switch-row input {\n  appearance:none; flex:none; position:relative; margin:0; width:37px; height:21px; border:1px solid var(--gsa-edge);\n  border-radius:12px; background:var(--gsa-quiet)!important; cursor:pointer;\n}\n#gsa-settings .gsa-switch-row input::after {\n  content:\"\"; position:absolute; width:13px; height:13px; border-radius:50%; background:var(--gsa-muted); top:3px; left:3px;\n  transition:transform 150ms;\n}\n#gsa-settings .gsa-switch-row input:checked { background:var(--gsa-accent)!important; border-color:var(--gsa-accent); }\n#gsa-settings .gsa-switch-row input:checked::after { transform:translateX(16px); background:var(--gsa-onAccent); }\n#gsa-settings .gsa-choice { border:0; padding:0; margin:9px 0; min-inline-size:0; }\n#gsa-settings .gsa-choice legend { padding:0; margin:0 0 5px; font-weight:560; }\n#gsa-settings .gsa-segments { display:flex; gap:3px; padding:3px; background:var(--gsa-inset); border:1px solid var(--gsa-line); border-radius:8px; }\n#gsa-settings .gsa-segments button { --gsa-button-bg:transparent; flex:1; min-width:0; padding:4px 2px; border-color:transparent; }\n#gsa-settings .gsa-segments button[aria-pressed=true],#gsa-settings .gsa-option[aria-pressed=true] {\n  --gsa-button-bg:var(--gsa-selected); --gsa-button-text:var(--gsa-accent); border-color:var(--gsa-accent); font-weight:650;\n}\n#gsa-settings :is(.gsa-time-number input,.gsa-session select) {\n  min-width:0; background:var(--gsa-inset)!important; color:var(--gsa-color)!important;\n  border:1px solid var(--gsa-edge); border-radius:6px; min-height:31px; padding:3px 7px;\n}\n#gsa-settings .gsa-time-number { display:flex; align-items:center; gap:6px; color:var(--gsa-muted); }\n#gsa-settings .gsa-time-number input { width:76px; font-variant-numeric:tabular-nums; }\n#gsa-settings .gsa-timeline { border-block:1px solid var(--gsa-line); margin:12px 0; padding:2px 0 3px; }\n#gsa-settings .gsa-slider,#gsa-settings .gsa-time-control { display:block; margin:9px 0; }\n#gsa-settings .gsa-control-head { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:2px; }\n#gsa-settings .gsa-control-head output { color:var(--gsa-accent); font-variant-numeric:tabular-nums; }\n#gsa-settings input[type=range] { display:block; width:100%; height:19px; margin:2px 0 0; accent-color:var(--gsa-accent); cursor:pointer; }\n#gsa-settings .gsa-time-axis { display:flex; justify-content:space-between; color:var(--gsa-muted); font-size:11px; font-variant-numeric:tabular-nums; }\n#gsa-settings .gsa-panel-foot { border-top:1px solid var(--gsa-line); }\n#gsa-settings .gsa-current { min-width:0; display:grid; gap:2px; }\n#gsa-settings .gsa-current strong { text-overflow:ellipsis; overflow:hidden; white-space:nowrap; font-weight:650; }\n#gsa-settings :is(.gsa-current span,.gsa-secondary,.gsa-message) { color:var(--gsa-muted); font-size:12px; }\n#gsa-settings .gsa-primary,#gsa-settings .gsa-primary:hover:not(:disabled) {\n  --gsa-button-bg:var(--gsa-accent); --gsa-button-text:var(--gsa-onAccent); --gsa-button-border:var(--gsa-accent);\n  padding:6px 11px; min-height:34px; font-weight:650;\n}\n#gsa-settings .gsa-primary:hover:not(:disabled) { filter:brightness(.92); }\n#gsa-settings .gsa-library-actions { display:flex; gap:7px; padding:4px 0; }\n#gsa-settings .gsa-list { display:grid; list-style:none; padding:0; margin:7px 0; }\n#gsa-settings .gsa-list li {\n  display:grid; grid-template-columns:minmax(0,1fr) auto auto; align-items:center; gap:6px; padding:7px 0; border-bottom:1px solid var(--gsa-line);\n}\n#gsa-settings .gsa-list li[data-selected=true] > span { color:var(--gsa-accent); }\n#gsa-settings .gsa-list li > span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n#gsa-settings .gsa-session { padding-top:8px; }\n#gsa-settings .gsa-session-clip { display:flex; align-items:center; justify-content:space-between; gap:8px; }\n#gsa-settings .gsa-session select { width:min(170px, 60%); }\n#gsa-settings .gsa-message { margin:5px 16px 9px; }\n#gsa-settings .gsa-cards { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; margin:4px 0 16px; }\n#gsa-settings .gsa-option {\n  position:relative; display:grid; gap:3px; align-content:start; text-align:left; white-space:normal; padding:9px;\n}\n#gsa-settings .gsa-option[aria-pressed=true]::after {\n  content:\"\"; position:absolute; top:7px; right:7px;\n  width:6px; height:6px; border-radius:50%; background:var(--gsa-accent);\n}\n#gsa-settings .gsa-option strong { font-size:13px; }\n#gsa-settings .gsa-option > span:not(.gsa-swatches) { font-size:11px; font-weight:400; color:var(--gsa-muted); }\n#gsa-settings .gsa-handoff-diagram {\n  position:relative; display:block; width:100%; height:76px; margin-bottom:4px;\n  border-radius:5px; background:var(--gsa-inset); overflow:hidden;\n}\n.gsa-handoff-diagram :is(img,i) {\n  position:absolute; width:46%; height:56%; object-fit:cover;\n  border:1px solid var(--gsa-edge); border-radius:3px; background:#07080b;\n}\n.gsa-diagram-film { left:8%; top:15%; object-position:53% 42%; }\n.gsa-diagram-app { right:8%; bottom:15%; object-position:left top; }\n[data-kind=fade] .gsa-diagram-film { width:57%; }\n[data-kind=fade] .gsa-diagram-app { width:57%; opacity:.85; mask-image:linear-gradient(to right, transparent, black 46%); }\n[data-kind=blur] img { width:39%; top:22%; }\n[data-kind=blur] .gsa-diagram-film { left:4%; filter:blur(2px); }\n[data-kind=blur] .gsa-diagram-app { right:4%; }\n[data-kind=dip] :is(img,i) { width:27%; height:48%; top:26%; }\n[data-kind=dip] .gsa-diagram-film { left:5%; filter:brightness(.72); }\n[data-kind=dip] .gsa-diagram-dark { left:36.5%; background:#020308; }\n[data-kind=dip] .gsa-diagram-app { right:5%; }\n[data-kind=lift] .gsa-diagram-film { top:6%; left:16%; z-index:1; }\n[data-kind=lift] .gsa-diagram-app { right:19%; bottom:7%; }\n.gsa-diagram-arrow {\n  position:absolute; width:12%; height:100%; left:44%;\n  fill:none; stroke:var(--gsa-accent); stroke-width:1.6; stroke-linecap:round; stroke-linejoin:round;\n}\n[data-kind=lift] .gsa-diagram-arrow { left:74%; top:-12%; }\n#gsa-settings .gsa-palette { gap:8px; }\n.gsa-swatches { display:flex; width:fit-content; overflow:hidden; border:1px solid var(--gsa-edge); border-radius:3px; }\n.gsa-swatches i { width:19px; height:14px; }\n\n.gsa-play,.gsa-play-surface,.gsa-play button {\n  app-region:no-drag!important; -webkit-app-region:no-drag!important;\n}\n.gsa-play {\n  position:fixed; inset:0; z-index:2147483500; overflow:hidden;\n  margin:0; padding:0; border:0; width:100%; height:100%; max-width:none; max-height:none;\n  pointer-events:auto; background:transparent!important; color:#f2f5fa;\n}\n.gsa-play:not([open]) { display:none; }\n.gsa-play::backdrop,.gsa-play-surface::backdrop { background:transparent; }\n.gsa-play-surface,.gsa-play-frame { position:absolute; inset:0; width:100%; height:100%; overflow:hidden; }\n.gsa-play-surface { background:transparent!important; outline:none; }\n.gsa-play-frame {\n  pointer-events:none; background:#05070b; opacity:1;\n  transition:opacity var(--gsa-handoff,.46s) ease, transform var(--gsa-handoff,.46s) ease;\n}\n.gsa-play :is(video,canvas) {\n  display:block; width:100%; height:100%; background:transparent; opacity:0;\n  pointer-events:none;\n  transition:opacity 160ms ease, filter var(--gsa-handoff,.46s) ease;\n}\n.gsa-play[data-started=true] video { opacity:1; }\n.gsa-play canvas { position:absolute; inset:0; display:none; }\n.gsa-play[data-holding=true] canvas { display:block; opacity:1; }\n.gsa-play[data-holding=true] video { opacity:0; transition:none; }\n.gsa-play[data-leaving=true] .gsa-play-frame { opacity:0; }\n.gsa-play[data-leaving=true][data-handoff=blur] :is(video,canvas) { filter:blur(9px); }\n.gsa-play[data-leaving=true][data-handoff=lift] .gsa-play-frame { transform:translateY(-9%); }\n.gsa-play[data-leaving=true][data-handoff=dip] .gsa-play-frame { animation:gsa-dip-frame var(--gsa-handoff,.46s) linear forwards; }\n.gsa-play[data-leaving=true][data-handoff=dip] :is(video,canvas) { animation:gsa-dip-video var(--gsa-handoff,.46s) linear forwards; }\n@keyframes gsa-dip-frame { 0%, 42% { opacity:1; } 100% { opacity:0; } }\n@keyframes gsa-dip-video { 0% { filter:brightness(1); } 44%,100% { filter:brightness(0); } }\n\n.gsa-play button {\n  position:absolute; z-index:2; border-radius:8px; min-height:36px; color:#f8f9fc!important;\n  border:1px solid #d1dff039; background:#0a14254a!important; padding:6px 12px;\n  font:inherit; cursor:pointer; pointer-events:auto; touch-action:manipulation;\n  box-shadow:none!important; text-shadow:0 1px 3px #03050a,0 0 6px #03050a;\n}\n.gsa-play .gsa-play-quiet {\n  background:#080e1c1a!important; border-color:#d1dff02b;\n  animation:gsa-control-breathe 4.8s ease-in-out infinite;\n}\n.gsa-play .gsa-play-quiet:hover,.gsa-play .gsa-play-quiet:focus-visible {\n  animation:none; opacity:1; background:#080e1c72!important; border-color:#d1dff06b;\n}\n@keyframes gsa-control-breathe { 0%,100% { opacity:.53; } 50% { opacity:.89; } }\n.gsa-play[data-leaving=true] button { animation:none; opacity:0; pointer-events:none; transition:opacity 120ms ease; }\n.gsa-play .gsa-reveal {\n  bottom:0; left:0; width:216px; height:64px; opacity:0; cursor:default;\n  background:transparent!important; border:0;\n}\n.gsa-play .gsa-reveal:focus-visible { opacity:1; outline-offset:-5px; }\n.gsa-play-options { position:absolute; z-index:2; bottom:16px; left:18px; display:grid; justify-items:start; gap:7px; }\n.gsa-play-options button { position:static; }\n.gsa-play-options .gsa-audio-action { position:absolute; left:0; bottom:44px; white-space:nowrap; }\n.gsa-revealed-controls { display:flex; align-items:center; gap:7px; animation:gsa-control-reveal .72s ease-out both; }\n@keyframes gsa-control-reveal { from { opacity:0; } to { opacity:1; } }\n.gsa-play-options [role=status] { max-width:180px; padding:4px 8px; border-radius:5px; background:#080e1ccd; font-size:12px; }\nbody:has(.dba-root:not(.dba-leaving), .dsu-root) .gsa-play { visibility:hidden; pointer-events:none; }\n@media(prefers-reduced-motion:reduce) {\n  .gsa-play .gsa-play-frame,.gsa-play :is(video,canvas),.gsa-trigger,#gsa-settings .gsa-switch-row input::after { transition:none; }\n  .gsa-trigger[data-enabled=true] .gsa-eye-halo,.gsa-play .gsa-play-quiet,.gsa-revealed-controls { animation:none; }\n}\n";
    const playbackChromeCss = "[data-windows-menu], body > .dshwv-root {\n  visibility: hidden !important;\n  pointer-events: none !important;\n}\nhtml, body {\n  app-region: no-drag !important;\n  -webkit-app-region: no-drag !important;\n}\n/* The Windows preload samples this probe and forwards its colors to Electron. */\nhtml[data-windows-titlebar] body > span[style*=\"visibility\"][style*=\"--dsw-specific-sidebar-fill\"][style*=\"--dsw-alias-label-primary\"] {\n  background-color: transparent !important;\n  color: transparent !important;\n  transition: none !important;\n  animation: none !important;\n}\n";
    const handoffImages = {"film":"data:image/webp;base64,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","app":"data:image/webp;base64,UklGRsgTAABXRUJQVlA4ILwTAACQWgCdASqAAdgAPkUijUWioiERO4S0KAREtLdwYQDtl04qWnE8qPwN8B6ZdvvzxD6h+KHaN/cfyo85/Cf4E9kP69/3fdw/tfBN0V/qvQb+OfWX7R/Yf2Y/M/5I/ungr8EP7L1AvxT+M/2f8nPzQ9ZntxdF8wL1H+af4T+0fuR/lvTB/m/Qj7Af633AP5P/QP8L/V/3V/t3//+pP9r4Qn3T/m+wD/NP7h/yP89+U/0ufyH/g/0X5Oe1D85/w//V/yvwD/yz+pf7j/C/5b/4/4z/////70fY1+6fsxfukLTQ6CW0FUvGmFUXQrNS9uH7cuqMxeBQt9RMWUCzYwpgZtNLnH7Jgtb17gwDR+HwMs6PIE9rsCKQKOoGm/exevlNWjULx0gw4ouOvTfPhiIYFvkmtQ+hcY7cHp2fF4FfKWC9OziBjI8uBBu4XeLSemz7ralVhwQTcPecel/C0gByvck8Cadtd0gDENGVW0p2yyql8i5/lV2gVVAP+ws9DVa9liKmahkGMNQa1LTio2qmeji0IHIMSSoqn/b4taY0+nNiE9sy1QpGPN74Fx6DugUwTGp+QySvOaMLbCJBFG+95fxDacaWWJaBb6NdBuwOm5FUWjhDkb4TbE8fhUsfhy58roZIlopqFfWUjC7zOH3I5RSjO4uRpBbx4n/eYAU/03FbLtGzamMG+Po5hqfAo4uRqTtMCUZ1QgEhHoaN0+tkIZJo+8sHq8I0DGYX0fMZpQbJfJLUiNdRC5GjzQwGXQ6RUCzyi201FeteU+u0Etl0KAxJ/hQvNiJg0tmeOtEUfo+2x36L0xvVWJ4/et80aeql40reglujgLCkllU1/L07ggPzX9n7gpQxwRJbxgzLQt1ckR39KDAJraFwdj3I+1xMqlggIf5H3TmR9JIj78YG3KJwEDzV8pguaUlX6fPJb2LGur7DQ/OyztoP52eyvcMxw8Eql40refmaFqYzyLwIAP7YKjbJ4LTfgSVq1lFmGk9Y/xAPxRJMIdVaalxq7O+UD3nk47OQAFdia+QMpyK6LGQQ0qdjVgsvTXfe2kxoPQWvtHGjA8UKi4kDOdeLtqOQ0VK8GnPe3xH3ZcHROEAZ3Ze6j/kej6fpfq2MMRqcU82vSaHmmWiOrGA5gvMiVCvq7aTwuDX+g1GKKeU9Rh33drrgbn9BSOIdR4hcPBpu5D7wZEBi4O/6obENHvR/kr7YA6ElHfBf18pYnMv1xn4F7DryfEzQI9s+9/z3pihHM1/aXtMPI2QV8ZJLuh3KYeiIHF0otqs1xIQ9t9PhUTQEtrpVf4ifWLD+7qEf5pc+vRDsNvcB1Hspmkl4oiFPgwF3py1q2odOK2l0W04cZzEZxnkr86Pvf+d5OGcHsXqMdrwN8dXKTfzopoxU1tc/fJKPSw1IBE53pBUDJLJ6w/WsFb+5XH3UvM43CSvcSjoDaUrrsR8p7XMyMJCav8JUKhjiqapRmVE7lai8KWOA9Qlxu1p/v+n219wjwjEgKOHdtnejpDoM60PffrG3+gaGOZEwEE8yE115vKghdefrOVLE20woKtSGq7RnK9AkhtQ0weklttIvFLNXtBsHRAfi0HtQHtQtGInHBa8ZuaAyBTF2H2lhRY/YQUvZykkjrneefaTymISmTs2t+jpsv9yY83Tm0VXaH1l74a4NGt0lT+/uAky/oJZtFf1XcVrsMsMvdnxP4ttqnKpLhe0ps+oYK9EEmnqmEKFfQ/+ynxBN43dn+C7zT1+b32Yvdo60BjMhX9Rmkp4aLZgTEK2cTO5DSPOs/1b4RZhb9oTiUr986cKLAX59LtCFCuCoIC9WZQVzbWID2vZn9+hDpkQhZJ/AEB/MkwgO8h9j5KZkgCbwZExAKl+5hsnbaKHM+qPypWZYw+7zKhIHnOncYPafErCEW5niU1tVAwaduJtHa9K1vU0GkaL324J28wjsavHLnNbLW2Ndjzgekaheq2005IUe8cVuY6Uai4WxbCszlKMU7CzFptKYQgw+8DQb+dRb0nOXqbWXTV5oVwmzTzIfMTfq0bUkXfXKw/AtiQTabqNCxItzUf/qKhYN0eaBDOeDyEgNCFQ5kOtG0jTxg8P7493q9qRbic8SIMO3DtnYZhNH/f6dO1a2+ABNy3If5B3Qe+fhVZ6SSpm22PfUorJZORgEG83T0xPbWF3p3Da+7BUdfHW80kLZgUedefFv+hzimsCabx7YUAETTFyoUC3QTARO+gvzpTZQ02ptQbvWrH/9lMbh4lDM326YNhRrZZB2GKyEc703z4WntRpHr9PAH57g1wzR/n34HNpkvg7DHTovxsedHEQY9lhS8TIeun3nPNmLGXcECX+kOEmkdr4EZ2tWPvQMcZFN61x2hxRP24W/d1sDIZpVWDiIuMiJMSFDbqVp6NPdHcfcyTfrNi1/gGvzKRsZg2WKbmuAK5gf9tPIyaKp5ou+hAPQL4IS5s93vlNTblGqgr9gvRSAsP2R3/+Xgu2WLuMrf+Y8GKfq3oGI+Xg8J3bfk4oN4VIPDMLW8OmGZ052G5Bnbp0wAy5Iz4Kjw7FkDkH69cFSBSEz1VTeRG2GIFqbkMv9zXXDSk8sBWgjXM5rZ58jfZcRe7AmQx/2YbTjLKJv1ZGzaqUKWk/1bUXTOByTeZq+CQGxWmbSJrvc0UlUHr0eIhqv1RvSxUNCqe9DYH3HxXVhmcWm6sI9dBXuQRjaiakouNQ7yAi5NJRzO00fdFFuRNyEFoBarK0Mgkg+JzXSnJ57+DCEmuBfz3B6W8tHMHAy9G1W21WtwF4vWK5ZebfSYMRlNzWSO21/5ADS+HHCe0ZbsYKXIaBWoxGg/jibQpFdj3BgFkhsaZGSlPv1FckkKSNGQacF85U1UHhEkwPc1zUmkVkySjp/zsVajl/F23Yu/FPI4DSvjmGiurZujJ03xMvTDPeRL1DUgsNIp5hX8+yN91oE1apgLCGTqNpkq+UupiuSsyix2yqk3ji1mh8bT1cJtW35P4F3Zfxm19bMnc9qFiTJbHuVVPw9VrLM0SBJ8DKbIrXyPcvwkfk8v7bP2mc7E3WZ+HQqAYdylQQvOzbWQ2AvAz8+ULlZjfXbR1lQB+wQ/lc1N6wuyoC3qR7B5eXZavjM6+t9BQf9HdHp7/upTxVSxC20s5wEXzGYuN26ljmA8RQKlYoWm4uvnL2cKYB1x0Lk1uHGCg/9gyU2til5gybf7T/aUJNtIAmyD5KVkJFRu/FMYag3nsdskZeGyPLfp9qPdf/6QgmwHcacf86WUDhrd6IcX/gFnbWGQOaXxkT9I4zfgc4yYw99KeUuCvs/e4OFIHMWK/gRTndI7/MDULFOXG67wSGErZDjcOn3N4JIwCKK2B+H8ANvJ+Ea2gthRZjhvPZm+NFLLNf0Lbpf8rg8wqQiXGUjUNhiQ/ba8Ad7AFye3aFPcH8ACVEY37Ap+yaF9xSCQ1TjNhdrvcV1/BJazWrM5qnUsC69m+6yHC0PIfNoWUuyX+exdZc8n/AgPsVa3WnW12GGwE28sRD9Mu86oeghL4hNqjAX5Jb3c+N4kSP+4eShqJI17ja2UMVywph3W72uMFasNGEu9+PiKSdQEmP4NxDpPRMmqiI/LZKn2cX1JRV+GJwQmjKj3DFllhwhSKhri8D/wpJ6kzbVOZx8BGCCKQ7id7JLszB7Ik7eMUBTDFqkSi9DejvzokqW379ooS4+6keCvt3XIXQgkZp1W4DV29dWryddfM8e6PARgGrFnXA1uW5SWI0B18sK/uzPtcZ5e4MZDOlHa+G5JJPmA5pUgE6cT+OCRrtCWoCc/RcFL6tsYjIP9obMWYMnRW62zgG1fAeXaJhHaTdMr4tL5POBM0dQFQZa5VXmofZ0WqGg8G8NKAaIIRUKP3TiKOM/8uDSfltyA9VqV8dirjVzg8FsuQO3vLmjfKmNcJ6KylGbHf/Y9T4i7V/Y5RYwfUWWLyfi+bwM3tELE/XTsKNcWCCL0IomSRwdjEYyLWWSCT9ZgJH4pHwUbUMxJ5NgsJmO1nqXb+kRiTKmIVG/CGO2/omHHxP+/s2qA/M9gEHWW7cqpYSPzTexn8jFryU8Y2if/kUsXTXOi4/6MmD9fyVpObk2wtZ5vOyDrkcMGVGFFzxPVOAPXXp92m6fRGfE70scbYq/jikkgMNlWTDfTfFtP0BZyWrDPaAv5VMgJED4T+aTRyq6ALe1KiREQqKYQUTsix3TVKXMGngr6w1m0Hiu6ktLUvMtj4mvG1aJwPYoS8AKtLbqiGBPQ2YDfKfYB7AYBHF/OqiOTD1PZwasFVH3mhNN9+jMyC3Rv/kbLqWeTncl8GkuUsYtDw7ewtecMrneUEaq+5qtyvwKKRCS4YUyFUAGkxqZMbboLj/b8xRmUXJA847zmu1WMB1X6synFMZGjd/UUJLK0rCN/961ZyaoCdyWUwVAKfidIVyCsIHxNr2/XwA5RCUH0F+mznAqPk52Nh/ENQH9uuPpMmO6K/HIsr5i1Gxh2yy7B5D0rUAhs/RBKmFN7Dfkf7v9Nd4L7cGz3gpLDPKrop2i0KIxG/8QISwdiIzTz4YqRDodY8MhYf2JbGuBp+RKz5k252PRvFOOoTmIC1YZcurti0d2R7UzTAGnNOpFwW9vr9Y0Jw4s6GjY2lXC+avrjDmc6T1GXnJbF7GmPlLjHq8krneGgo5ZNL08NilI4wVAXDLFyO4cmy3u6YY076BIpLmbVmIQmI9vaH3BgDBSeFzFrt+lnNDHzw5JHz+8BIZXxXoFXaP+Qi32TnyhpHNairvA+r3SzwDktwp5xeGZheZS5fKqfzsT5/1Z0jH7ix0FsbqVE4xOBpSDaZW/t7+zZXxA4YS2p55JmxDPH/VLGiOAUPjldxuJ7uNaS7k/TaOXlOCV9nphoWnl2BIoKmzywkFn1NWbnUjvkDFixzNFFENRriG7Voc7uT99sBdoKGBAifK+pEwUHPNJZptNGKg4GJ03lqMWQqkUD2R49ctWuOqYJYOBYnF1GoV4BtZx/U5t/RvhGNRMiCS2jiUJTyy6/OiMyURvtJJZ4aT6sS88mFhXxr74u6b59E7MAW7SeAiqc59SMi7ohl2Ku0ezemPI2B0iflKmfqU8ImVVPqnIXiSLJAH/xCb5fENcvPdDEJrADWGU71NMqrisTg/Cn2VCxRNP4DBLPJYY1dKHg+3POzopsY/UvtH96ox3JL4WFdhpznW8/HtKmT8hdiAGhv6bgYvl1xp1mBAdaMSr/Uaa3EbW4bsQTrzq3wtANW4jDaW8zkSq6U642n9hcrIo6ovlPMeru3+37oKYD4ReDgF+zIw3T/UVCbzhcnrbq6AY+IiZ+dvjU0fbVt5prayBd5hQMv/HQ8Smdh0Xyv1iBrRcswB1hkiZ3vByTzuSxYmJrWRXTaQL5eJcQBcetp5rdKrlZ5yHeVa9CEqB79NHdpqX8fkgUbTKHuGJYlU1IbugDRdulyud3jHZ2LpD1Td6srIWK355lP/eV5F1/boLI8FsA8KRHVh5G9uSoJvp/KXHQa+TEryr1RrEH3YJQT++3V9LmRNcIswrlGygQAGl9ETAlumdlbPtGw4odJG7AB/yZAUbgPUbpqQFlv1+1hUZrHB/VLD/4xSyK7DJuwRwnKCswqvzdQyoWeplKzpgby7JVoyl4ki+ZaYblPR3DUHKbSXNSzQ2m4ZlIjN8qF+h332lHYAGkYLvqqrhFX4R4C6cEMr/Lad0GBau7QmcDyrNJYbH2mg8Kk7D58th6BjHHt8din+0RjYc7g0wRzm2GE6FKBzeud21LgyFFNettbzWwyVFKQrxEZc4FFJddxGIVniikeW1hQfV89Uroa1hbdwR83DjZlB1bnG9+f9dXZXuWcWZGc93P4uHpgv/PuZN0CePYW3PJ67PoQEiQMuHrXiHunRli2QwWRTkIRNsZeqBBXrP9IdS/wkMJWrz3NXV9nrzhaJxEtVozLG3f67EbsNtYuOd3IRu2U35KhCgiD3vB4Z8SUYtUCidGGzegDM0ugFwkG2hVC4rxiiwf0B8OUBXUesBwHyDTphTW+/F242LUAsl1ZlMX32DzRRVGTWZ34PPm6um+/tRwotZYGz3YFkUBpEyMkearBbl5kyh6bFK+dh+1xKyDBDIC8vld38159MGyo8XwghX1nFBrZGX5SVEhCd6tTxnBEX6BmdqrklI4YwwePdv86O+bosEALfG0mFT3Tt7/xFKO6XZGzo/auHvHUNhLR84943pVxB8cCMv4lLag1ePhHSyoWogiy4OjRfhuNOdqNZfDW8t1/QLhT6qCDOI7qBGgIoSPOLsbTOzRTWQgnFrOuU5YSTLsEmStSlSu6lqEgTgZ1cZbrqKrzVavZUmu8lbsPGSAvsXGzA9z17kRTJoPz/Jqmt9W9alnJ/hPyMwFQ6L/51LIDIhibFHu3ssJ/aWGKFBTZqVg/lh8U9Cj2Ui2fC7HvGalhDenCpVgAp1TRii+31oGjU2cXMnE8ky27hMvoYPtArBvhlfB1wJbghzMxvWW1UuSloHdZ5mswfc8YpUeKxOflb7JTBPnhHuYoe07RzYZTuOqgqb61Be+qOlsGe8d6saIb0iduaxwyA3hW7IrWg2F39fi3ykJIpJ9CJl1mbBLtMvKuRUWtmDqWlcKrZrp1qEDVXYLVYj5cmsuSjW6b4u4zAV2uTz9U8Ss81wUA0yRQ4SzYJkMuy9iybL/9rwQYPM5CqJbpX1UdIf4LjcOYQBTjNUAAA="};
// Shared by the installed DSH host and its browser bundle.
const pluginId = 'dsh-gundam-startup';
const baseRoute = '/dsh-gundam-startup';
// Stable settings key for the built-in slot, independent of the video revision.
const builtinClip = 'builtin:zaft-v35';
const builtinDuration = 19.55;
const builtinSplit = 9.88;
const builtinEnd = 16;
const firstHoldSeconds = 1.25;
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
const validClipId = id => typeof id === 'string' && idPattern.test(id);
const validSessionId = id => typeof id === 'string' && sessionPattern.test(id);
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

function normalizeSettings(input = {}) {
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

function updateSettings(current, patch, catalog) {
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

function playbackRange(duration, split, mode, end) {
  if (!Number.isFinite(duration) || duration <= 0) throw new Error('视频时长不可用');
  const stop = numeric(end, Math.min(.20, duration), duration, duration);
  const midpoint = Number.isFinite(split) ? split : stop / 2;
  const margin = Math.min(.10, stop / 2);
  const point = Math.min(stop - margin, Math.max(margin, midpoint));
  if (mode === 'first') return { start: 0, end: point, split: point };
  if (mode === 'second') return { start: point, end: stop, split: point };
  return { start: 0, end: stop, split: point };
}

function resolvePlayback(clip, settings, duration, tailOnly = false) {
  const range = playbackRange(duration, settings.splits[clip.id] ?? clip.defaultSplit, settings.mode,
    settings.ends[clip.id] ?? (clip.id === builtinClip ? builtinEnd : undefined));
  return { ...range, start: tailOnly ? Math.max(range.start, range.end - 3) : range.start };
}

function chooseClip(clips, settings, sessionId, random = Math.random) {
  const override = settings.conversations[sessionId]?.selectedClipId;
  const pinned = clips.find(clip => clip.id === override);
  if (pinned) return pinned;
  if (settings.random && clips.length) return clips[Math.min(clips.length - 1, Math.floor(random() * clips.length))];
  return clips.find(clip => clip.id === settings.selectedClipId) ?? clips[0] ?? null;
}

const paletteNames = { auto: '跟随 DSH', navy: '深海蓝', graphite: '石墨灰', warm: '暖棕', paper: '浅色' };
const presetSeeds = { navy: [60, 121, 184], graphite: [109, 117, 126], warm: [169, 106, 71], paper: [60, 105, 157] };
const mix = (a, b, amount) => a.map((channel, i) => Math.round(channel + (b[i] - channel) * amount));
const rgb = value => 'rgb(' + value.join(', ') + ')';
const chroma = c => Math.max(...c) - Math.min(...c);

function luminance(color) {
  return color.map(value => value / 255).map(value => value <= .04045 ?
    value / 12.92 : ((value + .055) / 1.055) ** 2.4)
    .reduce((sum, value, i) => sum + value * [.2126, .7152, .0722][i], 0);
}

function contrast(a, b) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + .05) / (dark + .05);
}

function paletteTokens(name, sample) {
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

    return { apply };
  }
});
