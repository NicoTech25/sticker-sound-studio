// Creador de stickers con sonido — panel lateral dentro de WhatsApp Web.
// Copyright (c) 2026 dev.luna.pe (https://dev.luna.pe). Todos los derechos reservados. Licencia doble: ver LICENSE.md.
// Se dibuja en un Shadow DOM para que los estilos de WhatsApp no lo afecten (y viceversa).
// Sin innerHTML: WhatsApp Web usa Trusted Types.
(() => {
  const Creador = (window.Creador = window.Creador || {});
  const ICON = "data:image/png;base64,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";
  const MAX = () => Creador.LIMITS.maxSeconds;
  const DEFAULT_CLIP = 5;
  const FRAME = 1 / 30;

  // ------------------------------------------------------------------ utilidades
  function el(tag, props, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "style") n.style.cssText = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k in n) n[k] = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat()) if (k != null && k !== false) n.append(k.nodeType ? k : document.createTextNode(String(k)));
    return n;
  }
  // Íconos SVG de trazo (24 × 24).
  const ICONS = {
    chevron: ["M9 6l6 6-6 6"],
    film: ["M4 4h16v16H4z", "M8 4v16", "M16 4v16", "M4 9h4", "M4 15h4", "M16 9h4", "M16 15h4"],
    music: ["M9 18V5l12-2v13", "M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M18 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
    edit: ["M12 20h9", "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"],
    grid: ["M3 3h7v7H3z", "M14 3h7v7h-7z", "M3 14h7v7H3z", "M14 14h7v7h-7z"],
    send: ["M22 2L11 13", "M22 2l-7 20-4-9-9-4z"],
    text: ["M4 7V5h16v2", "M12 5v14", "M9 19h6"],
    shape: ["M12 3l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6L3.3 9.2l6.1-.6z"],
    magic: ["M15 4V2", "M15 16v-2", "M8 9h2", "M20 9h2", "M17.8 11.8L19 13", "M17.8 6.2L19 5", "M3 21l9-9", "M12.2 6.2L11 5"],
    smile: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M8 14s1.5 2 4 2 4-2 4-2", "M9 9h.01", "M15 9h.01"],
    center: ["M12 2v4", "M12 18v4", "M2 12h4", "M18 12h4", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
    reset: ["M3 12a9 9 0 1 0 3-6.7", "M3 4v5h5"],
    trash: ["M3 6h18", "M8 6V4h8v2", "M19 6l-1 14H6L5 6", "M10 11v6", "M14 11v6"],
    play: ["M7 4.5v15l12.5-7.5z"],
    pause: ["M7 5h3.5v14H7z", "M13.5 5H17v14h-3.5z"],
  };
  function svg(name, size = 16) {
    const NS = "http://www.w3.org/2000/svg";
    const s = document.createElementNS(NS, "svg");
    for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" })) s.setAttribute(k, v);
    for (const d of ICONS[name] || []) { const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.append(p); }
    if (name === "play" || name === "pause") { s.setAttribute("fill", "currentColor"); s.setAttribute("stroke-width", 1); }
    return s;
  }
  const secs = (t) => (t >= 60 ? `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, "0")}` : `${t.toFixed(2)} s`);
  const kb = (b) => (b >= 1e6 ? (b / 1e6).toFixed(2) + " MB" : Math.round(b / 1000) + " KB");
  const saved = {
    get: (k, d) => { try { const v = localStorage.getItem("creador:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem("creador:" + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } },
  };
  const darkMode = () => {
    try { return document.body.classList.contains("dark") || matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) { return false; }
  };
  function saveFile(blob, name) {
    const a = el("a", { href: URL.createObjectURL(blob), download: name });
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 3000);
  }

  // Deslizador con etiqueta y valor.
  function makeSlider(label, min, max, step, value, fmt, onInput) {
    const input = el("input", { type: "range", min, max, step, value });
    const out = el("span", { textContent: fmt(+value) });
    input.addEventListener("input", () => { out.textContent = fmt(+input.value); onInput(+input.value); });
    return { root: el("div", { class: "sl" }, el("span", null, label), input, out), set(v) { input.value = v; out.textContent = fmt(+v); } };
  }
  // Muestras de color + selector libre.
  function makeColors(list, value, onPick) {
    const custom = el("input", { type: "color", value: /^#[0-9a-f]{6}$/i.test(value) ? value : "#ffffff", title: "Otro color" });
    const sws = list.map((c) => el("button", { class: "sw", title: c, style: `background:${c}`, onclick: () => { set(c); onPick(c); } }));
    custom.addEventListener("input", () => { set(custom.value); onPick(custom.value); });
    const set = (c) => { sws.forEach((b, i) => b.classList.toggle("on", list[i].toLowerCase() === String(c).toLowerCase())); if (/^#[0-9a-f]{6}$/i.test(c)) custom.value = c; };
    set(value);
    return { root: el("div", { class: "colors" }, sws, custom), set };
  }

  // ------------------------------------------------------------------ estilos
  const CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; font-family: system-ui, "Segoe UI", Roboto, sans-serif; }
  .ln { --bg:#f0f2f5; --fg:#111b21; --sub:#667781; --soft:#ffffff; --edge:#e9edef; --edge2:#d1d7db; --page:#efeae2; --g:#00a884; --g2:#008069; --gs:rgba(0,168,132,.12);
        --err:#d23f3f; --amber:#b97f00; --okbg:rgba(37,211,102,.2); --lowbg:rgba(240,180,0,.22);
        color: var(--fg); font-size: 13px; line-height: 1.4; }
  .ln.dark { --bg:#202c33; --fg:#e9edef; --sub:#8696a0; --soft:#111b21; --edge:#222e35; --edge2:#2a3942; --page:#0b141a; --gs:rgba(0,168,132,.2); --okbg:rgba(37,211,102,.24); --lowbg:rgba(240,180,0,.24); }

  .tab { position: fixed; right: 0; top: 46%; z-index: 2147483000; display: flex; flex-direction: column; align-items: center; gap: 8px;
         padding: 10px 8px 12px 10px; border: 0; border-radius: 16px 0 0 16px; background: linear-gradient(160deg, #25d366, #00a884 55%, #008069); color: #fff;
         cursor: pointer; box-shadow: -3px 4px 16px rgba(0,0,0,.25); transition: transform .15s; }
  .tab:hover { transform: translateX(-3px); }
  .tab img { width: 30px; height: 30px; border-radius: 8px; }
  .tab b { writing-mode: vertical-rl; transform: rotate(180deg); font-size: 11px; letter-spacing: .6px; }

  .drawer { position: fixed; top: 10px; right: 10px; z-index: 2147483001; width: min(1340px, calc(100vw - 20px)); max-height: calc(100vh - 20px);
            display: flex; flex-direction: column; background: var(--bg); border: 1px solid var(--edge); border-radius: 18px;
            box-shadow: -10px 0 44px rgba(0,0,0,.28); overflow: hidden; animation: in .18s ease-out; }
  @keyframes in { from { opacity: 0; transform: translateX(28px); } }
  .top { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--edge); }
  .top img { width: 36px; height: 36px; border-radius: 10px; }
  .top h1 { margin: 0; font-size: 16px; }
  .top p { margin: 0; color: var(--sub); font-size: 11.5px; }
  .top .sp { flex: 1; }
  .site { height: 28px; padding: 0 12px; display: inline-flex; align-items: center; border-radius: 14px; background: var(--gs); color: var(--g2); font-weight: 700; font-size: 12px; text-decoration: none; }
  .ln.dark .site { color: #45d6a6; }
  .site::after { content: "↗"; margin-left: 5px; font-size: 11px; }
  .more { width: 32px; height: 32px; flex: none; display: inline-flex; align-items: center; justify-content: center; border-radius: 16px; border: 1px solid var(--edge2); background: var(--bg); color: var(--fg); text-decoration: none; }
  .more:hover { border-color: var(--g); color: var(--g2); }
  .collapse { display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px 0 14px; border-radius: 16px; border: 1px solid var(--edge2); background: var(--bg); color: var(--fg); font-weight: 600; font-size: 12.5px; cursor: pointer; }
  .collapse:hover { border-color: var(--g); color: var(--g2); }
  .restart { margin-left: auto; display: inline-flex; align-items: center; gap: 5px; border: 0; background: none; padding: 2px 4px; color: var(--sub); font-size: 11.5px; font-weight: 600; cursor: pointer; border-radius: 6px; }
  .restart:hover { color: var(--err); }
  .confirm { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: -2px 0 10px; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--err); background: color-mix(in srgb, var(--err) 8%, transparent); font-size: 12.5px; font-weight: 600; }
  .confirm span { flex: 1; min-width: 120px; }
  .btn.danger { background: var(--err); border-color: var(--err); color: #fff; font-weight: 600; }
  .another { display: flex; margin: 10px auto 0; align-items: center; gap: 6px; }
  @media (max-width: 760px) { .top p, .site { display: none; } }

  .body { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(300px, 1fr) minmax(340px, 1.12fr) minmax(320px, 1fr); gap: 14px; padding: 14px 16px; overflow: hidden; }
  .body { background-color: var(--page); background-image: radial-gradient(rgba(0,0,0,.045) 1px, transparent 1.2px); background-size: 18px 18px; }
  .ln.dark .body { background-image: radial-gradient(rgba(255,255,255,.035) 1px, transparent 1.2px); }
  .col { min-height: 0; overflow: auto; display: flex; flex-direction: column; gap: 12px; padding-right: 2px; }
  .card { background: var(--soft); border: 1px solid var(--edge); border-radius: 14px; padding: 12px 14px; transition: opacity .2s; box-shadow: 0 1px 3px rgba(11,20,26,.08); }
  .card.dim { opacity: .45; pointer-events: none; }
  /* Cada paso con su color, para ubicarlo de un vistazo */
  /* De azul a verde, como la paleta de WhatsApp */
  .card.k1 { --k: #1f7ae0; } .card.k2 { --k: #1ba1d8; } .card.k3 { --k: #00a5a0; } .card.k4 { --k: #0b7a68; } .card.k5 { --k: #1daa61; }
  .card[class*=" k"] { background: color-mix(in srgb, var(--k) 5%, var(--soft));
    --g: var(--k); --g2: color-mix(in srgb, var(--k) 82%, #000); --gs: color-mix(in srgb, var(--k) 15%, transparent); }
  .ln.dark .card[class*=" k"] .btn.play:not(.on), .ln.dark .card[class*=" k"] .drop .ic { color: color-mix(in srgb, var(--k) 65%, #fff); }
  .card[class*=" k"] .rail .fill { background: color-mix(in srgb, var(--k) 18%, transparent); }
  .card[class*=" k"] h2 i { background: var(--k); }
  .card[class*=" k"] h2 { color: color-mix(in srgb, var(--k) 70%, var(--fg)); }
  .ln.dark .card[class*=" k"] h2 { color: color-mix(in srgb, var(--k) 55%, var(--fg)); }
  .card h2 { margin: 0 0 10px; font-size: 13px; display: flex; align-items: center; gap: 8px; }
  .card h2 i { font-style: normal; width: 22px; height: 22px; border-radius: 7px; background: var(--g); color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 11.5px; }
  .card h2 small { margin-left: auto; font-weight: 400; color: var(--sub); font-size: 11.5px; }

  .drop { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border: 1.5px dashed var(--edge2); border-radius: 12px; background: var(--bg); cursor: pointer; transition: border-color .15s, background .15s; }
  .drop:hover, .drop.over { border-color: var(--g); background: var(--gs); }
  .drop .ic { width: 36px; height: 36px; flex: none; border-radius: 10px; background: var(--gs); color: var(--g2); display: flex; align-items: center; justify-content: center; }
  .ln.dark .drop .ic { color: #45d6a6; }
  .drop strong { display: block; font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .drop span { color: var(--sub); font-size: 11.5px; }
  .drop > div { min-width: 0; }

  .btn.play { border-color: var(--g); color: var(--g2); font-weight: 600; display: inline-flex; align-items: center; gap: 5px; }
  .ln.dark .btn.play { color: #45d6a6; }
  .btn.play.on { background: var(--g); color: #fff; }
  .go.sm { height: 32px; padding: 0 14px; font-size: 12.5px; display: inline-flex; align-items: center; gap: 6px; }
  .stage { position: relative; margin-top: 10px; border-radius: 12px; overflow: hidden; background: repeating-conic-gradient(#d7ddd9 0 25%, #eef2ef 0 50%) 50% / 16px 16px; display: flex; justify-content: center; }
  .ln.dark .stage { background: repeating-conic-gradient(#1d2824 0 25%, #16201c 0 50%) 50% / 16px 16px; }
  .stage video, .stage img { display: block; max-width: 100%; max-height: 210px; }

  .rng { margin-top: 10px; }
  .rail { position: relative; height: 34px; cursor: pointer; }
  .rail.wave { height: 50px; }
  .rail canvas { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: 8px; background: var(--edge); }
  .rail .fill { position: absolute; top: 0; bottom: 0; background: rgba(15,165,122,.16); border: 2px solid var(--g); border-radius: 8px; pointer-events: none; }
  .rail .head { position: absolute; top: -5px; bottom: -5px; width: 2px; margin-left: -1px; background: var(--fg); pointer-events: none; }
  .rail input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; background: none; pointer-events: none; -webkit-appearance: none; appearance: none; }
  .rail input::-webkit-slider-runnable-track { background: none; height: 100%; }
  .rail input::-webkit-slider-thumb { -webkit-appearance: none; pointer-events: auto; width: 14px; height: calc(100% + 8px); margin-top: -4px; border-radius: 5px; background: var(--g); border: 2px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.3); cursor: ew-resize; }
  .ticks { display: flex; justify-content: space-between; color: var(--sub); font-size: 11px; margin-top: 4px; font-variant-numeric: tabular-nums; }
  .ends { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 8px; }
  .end { display: flex; align-items: center; justify-content: center; gap: 4px; padding: 6px; background: var(--bg); border: 1px solid var(--edge); border-radius: 10px; flex-wrap: wrap; }
  .end b { font-size: 12px; margin-right: 4px; }
  .num { width: 64px; height: 28px; border-radius: 8px; border: 1px solid var(--edge2); background: var(--bg); color: var(--fg); text-align: center; font: inherit; }
  .plays { display: flex; align-items: center; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
  .plays .info { flex: 1; text-align: right; color: var(--sub); font-size: 11.5px; font-variant-numeric: tabular-nums; }

  button { font: inherit; cursor: pointer; }
  button:disabled { opacity: .45; cursor: default; }
  .btn { height: 28px; padding: 0 11px; border-radius: 14px; border: 1px solid var(--edge2); background: var(--bg); color: var(--fg); font-size: 12px; white-space: nowrap; }
  .btn:hover:not(:disabled) { border-color: var(--g); }
  .btn.sq { width: 28px; padding: 0; }
  .go { height: 38px; padding: 0 18px; border-radius: 19px; border: 0; background: var(--g); color: #fff; font-weight: 700; font-size: 13px; white-space: nowrap; }
  .go:hover:not(:disabled) { background: var(--g2); }
  .go.full { width: 100%; }

  .pick { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 3px; padding: 3px; background: var(--bg); border: 1px solid var(--edge2); border-radius: 11px; }
  .pick button { height: 28px; border: 0; border-radius: 8px; background: none; color: var(--fg); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .pick button.on { background: var(--g); color: #fff; font-weight: 600; }
  .field { display: grid; grid-template-columns: 92px 1fr; align-items: center; gap: 10px; margin: 8px 0; }
  .field > span { font-weight: 600; font-size: 12px; }
  select { height: 32px; padding: 0 8px; border-radius: 9px; border: 1px solid var(--edge2); background: var(--bg); color: var(--fg); font: inherit; min-width: 0; width: 100%; }
  .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .pair label { min-width: 0; display: flex; flex-direction: column; gap: 4px; font-weight: 600; font-size: 12px; }
  .pair input { width: 100%; min-width: 0; height: 32px; padding: 0 10px; border-radius: 9px; border: 1px solid var(--edge2); background: var(--bg); color: var(--fg); font: inherit; font-weight: 400; }
  input:focus, select:focus { outline: none; border-color: var(--g); box-shadow: 0 0 0 3px var(--gs); }
  .hint { color: var(--sub); font-size: 11.5px; margin-top: 6px; }
  .note { background: var(--bg); border: 1px solid var(--edge); border-radius: 10px; padding: 8px 10px; font-size: 12px; margin-bottom: 8px; }

  .calc { display: flex; align-items: center; gap: 10px; margin-top: 10px; }
  .calc .hint { flex: 1; margin: 0; }
  table.grid { border-collapse: separate; border-spacing: 3px; margin: 8px auto 0; font-size: 11px; }
  table.grid th { color: var(--sub); font-weight: 600; padding: 1px 3px; }
  table.grid th.side { text-align: right; padding-right: 6px; }
  table.grid button { width: 50px; height: 26px; border-radius: 7px; border: 1px solid transparent; background: transparent; color: var(--sub); font-size: 11px; }
  table.grid button.ok { background: var(--okbg); color: var(--fg); }
  table.grid button.low { background: var(--lowbg); color: var(--fg); }
  table.grid button.no { opacity: .55; cursor: default; }
  table.grid button.sel { border-color: var(--fg); font-weight: 700; }
  .chosen { text-align: center; font-weight: 600; font-size: 12px; margin-top: 6px; }
  .legend { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 12px; color: var(--sub); font-size: 11px; margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--edge); }
  .legend i { display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: 4px; vertical-align: -1px; }
  details { margin-top: 10px; }
  summary { cursor: pointer; color: var(--sub); font-size: 12px; user-select: none; }
  summary:hover { color: var(--fg); }
  label.chk { display: flex; gap: 8px; align-items: flex-start; margin-top: 8px; font-size: 12px; }

  .bar { height: 5px; border-radius: 3px; background: var(--edge); overflow: hidden; margin-top: 10px; }
  .bar div { height: 100%; width: 0; background: var(--g); transition: width .2s; }
  .msg { text-align: center; margin-top: 8px; min-height: 18px; font-size: 12.5px; }
  .msg.err { color: var(--err); font-weight: 600; }
  .msg.warn { color: var(--amber); font-weight: 600; }
  .out { display: grid; grid-template-columns: 120px 1fr; gap: 12px; align-items: center; margin-top: 10px; padding: 10px; background: var(--bg); border: 1px solid var(--edge); border-radius: 12px; }
  .out img { width: 120px; height: 120px; object-fit: contain; border-radius: 10px; background: repeating-conic-gradient(#d7ddd9 0 25%, #eef2ef 0 50%) 50% / 14px 14px; }
  .out audio { width: 100%; height: 34px; }
  .out .facts { color: var(--sub); font-size: 11.5px; margin-top: 6px; }
  .send { display: grid; grid-template-columns: 1fr auto; gap: 8px; margin-top: 10px; }
  .send .row2 { grid-column: 1 / -1; display: flex; justify-content: space-between; align-items: center; gap: 8px; color: var(--sub); font-size: 11.5px; }
  .foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 16px; border-top: 1px solid var(--edge); color: var(--sub); font-size: 11px; }
  .foot button { border: 0; background: none; color: var(--sub); font-size: 11px; text-decoration: underline; padding: 0; }
  .diag { margin: 0 16px 10px; padding: 8px 10px; max-height: 160px; overflow: auto; background: var(--soft); border-radius: 10px; font: 11px/1.45 ui-monospace, Menlo, Consolas, monospace; white-space: pre-wrap; }
  ::-webkit-scrollbar { width: 8px; } ::-webkit-scrollbar-thumb { background: var(--edge2); border-radius: 8px; }
  .card h2 svg { color: var(--g); }
  /* Editor */
  .canvasbox { position: relative; border-radius: 14px; overflow: hidden; border: 1px solid var(--edge); background: repeating-conic-gradient(#d7ddd9 0 25%, #eef2ef 0 50%) 50% / 18px 18px; }
  .ln.dark .canvasbox { background: repeating-conic-gradient(#1d2824 0 25%, #16201c 0 50%) 50% / 18px 18px; }
  .canvasbox canvas { display: block; width: 100%; aspect-ratio: 1; cursor: grab; touch-action: none; }
  .canvasbox canvas:active { cursor: grabbing; }
  .canvasbox .empty { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; text-align: center; padding: 20px; color: var(--sub); font-size: 12.5px; pointer-events: none; }
  .ptools { display: flex; align-items: center; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
  .ptools .hint { flex: 1; margin: 0; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .chip { display: inline-flex; align-items: center; gap: 6px; height: 28px; max-width: 100%; padding: 0 6px 0 10px; border-radius: 14px; border: 1px solid var(--edge2); background: var(--bg); color: var(--fg); font-size: 12px; cursor: pointer; }
  .chip span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 140px; }
  .chip.on { border-color: var(--g); background: var(--gs); font-weight: 600; }
  .chip b { width: 18px; height: 18px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: var(--sub); font-weight: 400; }
  .chip b:hover { background: var(--edge); color: var(--err); }
  .tabs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3px; padding: 3px; margin-top: 12px; background: var(--bg); border: 1px solid var(--edge2); border-radius: 12px; }
  .tabs button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 32px; border: 0; border-radius: 9px; background: none; color: var(--sub); font-size: 12.5px; font-weight: 600; }
  .tabs button.on { background: var(--g); color: #fff; }
  .pane { margin-top: 10px; }
  .row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin: 8px 0; }
  .row > .grow { flex: 1; }
  textarea { width: 100%; min-height: 54px; resize: vertical; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--edge2); background: var(--bg); color: var(--fg); font: inherit; }
  textarea:focus { outline: none; border-color: var(--g); box-shadow: 0 0 0 3px var(--gs); }
  .sl { display: grid; grid-template-columns: 92px 1fr 46px; align-items: center; gap: 8px; margin: 6px 0; font-size: 12px; }
  .sl > span:first-child { font-weight: 600; }
  .sl > span:last-child { text-align: right; color: var(--sub); font-variant-numeric: tabular-nums; }
  .sl input { width: 100%; accent-color: var(--g); }
  .colors { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
  .sw { width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--edge2); cursor: pointer; padding: 0; }
  .sw.on { border-color: var(--g); box-shadow: 0 0 0 2px var(--gs); }
  input[type=color] { width: 28px; height: 24px; padding: 0; border: 0; background: none; cursor: pointer; }
  .emojis { display: grid; grid-template-columns: repeat(8, 1fr); gap: 4px; }
  .emojis button { height: 34px; border: 1px solid transparent; border-radius: 8px; background: var(--bg); font-size: 19px; font-family: "Apple Color Emoji", "Segoe UI Emoji", sans-serif; }
  .emojis button:hover { border-color: var(--g); }
  .pick.five { grid-auto-columns: 1fr; }
  .sub { font-weight: 700; font-size: 12px; margin: 12px 0 4px; color: var(--sub); text-transform: uppercase; letter-spacing: .4px; }
  .sel-opts { border-top: 1px solid var(--edge); margin-top: 10px; padding-top: 6px; }
  @media (max-width: 1100px) { .body { grid-template-columns: 1fr 1fr; overflow: auto; } .col { overflow: visible; } .col.c3 { grid-column: 1 / -1; } }
  @media (max-width: 760px) { .body { grid-template-columns: 1fr; } }
  `;

  // ------------------------------------------------------------------ selector de tramo
  // Dos asas, cursor de reproducción, ajuste cuadro a cuadro y botones para escuchar el tramo o su final.
  function makeRange({ wave = false, step = FRAME, onChange, onPreview }) {
    const canvas = el("canvas");
    const fill = el("div", { class: "fill" });
    const head = el("div", { class: "head", style: "display:none" });
    const a = el("input", { type: "range", min: 0, max: 1, step: 0.01, value: 0, title: "Inicio (arrastra)" });
    const b = el("input", { type: "range", min: 0, max: 1, step: 0.01, value: 1, title: "Fin (arrastra)" });
    const t1 = el("span");
    const numA = el("input", { class: "num", type: "number", min: 0, step: 0.01 });
    const numB = el("input", { class: "num", type: "number", min: 0, step: 0.01 });
    const info = el("span", { class: "info" });
    const playAll = el("button", { class: "btn play", title: "Reproduce el tramo elegido" }, svg("play", 12), "Reproducir tramo");
    const playEnd = el("button", { class: "btn", textContent: "▶ Final", title: "Reproduce los últimos 2 segundos del tramo" });
    const s = { dur: 0, a: 0, b: 0, peaks: null };
    const rail = el("div", { class: "rail" + (wave ? " wave" : ""), title: "Haz clic para escuchar desde ahí" }, canvas, fill, head, a, b);

    const draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w) return;
      const k = window.devicePixelRatio || 1;
      canvas.width = w * k; canvas.height = h * k;
      const g = canvas.getContext("2d");
      g.clearRect(0, 0, canvas.width, canvas.height);
      if (!s.peaks) return;
      g.fillStyle = getComputedStyle(canvas).color || "#64746d";
      const { values, max } = s.peaks;
      for (let x = 0; x < canvas.width; x++) {
        const v = values[Math.floor((x / canvas.width) * values.length)] / max;
        const bar = Math.max(1, v * (canvas.height - 6));
        g.fillRect(x, (canvas.height - bar) / 2, 1, bar);
      }
    };
    canvas.style.color = "var(--sub)";
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(draw).observe(canvas);

    const paint = () => {
      const d = s.dur || 1;
      fill.style.left = (s.a / d) * 100 + "%";
      fill.style.width = ((s.b - s.a) / d) * 100 + "%";
      a.value = s.a; b.value = s.b;
      const active = rail.getRootNode().activeElement;
      if (active !== numA) numA.value = s.a.toFixed(2);
      if (active !== numB) numB.value = s.b.toFixed(2);
      t1.textContent = secs(s.dur);
      info.textContent = "dura " + secs(s.b - s.a) + (s.b - s.a >= MAX() - 0.01 ? " (máx.)" : "");
    };
    // Mantiene inicio < fin y la duración dentro del máximo, moviendo la otra asa si hace falta.
    const setRange = (na, nb, moved) => {
      const min = 0.3, max = MAX();
      na = Math.max(0, Math.min(na, s.dur)); nb = Math.max(0, Math.min(nb, s.dur));
      if (moved === "a") { if (nb - na < min) nb = Math.min(s.dur, na + min); if (nb - na > max) nb = na + max; if (nb - na < min) na = nb - min; }
      else { if (nb - na < min) na = Math.max(0, nb - min); if (nb - na > max) na = nb - max; if (nb - na < min) nb = na + min; }
      s.a = Math.max(0, na); s.b = Math.min(s.dur, nb);
      paint();
      onChange && onChange(moved);
    };
    a.addEventListener("input", () => setRange(+a.value, s.b, "a"));
    b.addEventListener("input", () => setRange(s.a, +b.value, "b"));
    numA.addEventListener("change", () => setRange(+numA.value || 0, s.b, "a"));
    numB.addEventListener("change", () => setRange(s.a, +numB.value || 0, "b"));
    // Clic en la barra (fuera de las asas): escuchar desde ese punto.
    rail.addEventListener("pointerdown", (e) => {
      if (e.target === a || e.target === b) return;
      const r = rail.getBoundingClientRect();
      const t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * s.dur;
      onPreview && onPreview(t, s.b);
    });
    const stepBtn = (txt, title, fn) => el("button", { class: "btn sq", textContent: txt, title, onclick: fn });
    const unit = step < 0.05 ? "Un cuadro" : "Un poco";
    const root = el("div", { class: "rng" },
      rail, el("div", { class: "ticks" }, el("span", null, "0 s"), t1),
      el("div", { class: "ends" },
        el("div", { class: "end" }, el("b", null, "Inicio"), stepBtn("−", unit + " antes", () => setRange(s.a - step, s.b, "a")), numA, stepBtn("+", unit + " después", () => setRange(s.a + step, s.b, "a"))),
        el("div", { class: "end" }, el("b", null, "Fin"), stepBtn("−", unit + " antes", () => setRange(s.a, s.b - step, "b")), numB, stepBtn("+", unit + " después", () => setRange(s.a, s.b + step, "b")))),
      el("div", { class: "plays" }, playAll, playEnd, info));

    return {
      root, playAll, playEnd,
      load(dur, peaks = null) {
        s.dur = dur; s.peaks = peaks;
        for (const i of [a, b]) i.max = dur;
        s.a = 0; s.b = Math.min(dur, DEFAULT_CLIP);
        paint(); requestAnimationFrame(draw);
      },
      head(t) { head.style.display = t == null ? "none" : ""; if (t != null) head.style.left = (t / (s.dur || 1)) * 100 + "%"; },
      get start() { return s.a; },
      get end() { return s.b; },
      get length() { return s.b - s.a; },
      get key() { return s.a.toFixed(3) + "-" + s.b.toFixed(3); },
    };
  }

  function makePick(options, value, onPick) {
    const btns = options.map(([v, label, title]) => el("button", { textContent: label, title, onclick: () => { set(v); onPick(v); } }));
    const set = (v) => { value = v; btns.forEach((x, i) => x.classList.toggle("on", options[i][0] === v)); };
    set(value);
    return { root: el("div", { class: "pick" }, btns), set, btns, get value() { return value; } };
  }

  function makeDrop({ icon, title, hint, accept, onFile }) {
    const input = el("input", { type: "file", accept, style: "display:none" });
    const name = el("strong", { textContent: title });
    const sub = el("span", { textContent: hint });
    const zone = el("div", { class: "drop", role: "button", tabIndex: 0 }, el("div", { class: "ic" }, svg(icon, 20)), el("div", null, name, sub), input);
    zone.addEventListener("click", () => input.click());
    zone.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); } });
    zone.addEventListener("dragover", (e) => { e.preventDefault(); e.stopPropagation(); zone.classList.add("over"); });
    zone.addEventListener("dragleave", () => zone.classList.remove("over"));
    zone.addEventListener("drop", (e) => {
      e.preventDefault(); e.stopPropagation(); zone.classList.remove("over");
      const f = e.dataTransfer && e.dataTransfer.files[0];
      if (f) onFile(f);
    });
    input.addEventListener("change", () => { const f = input.files[0]; input.value = ""; if (f) onFile(f); });
    return { root: zone, show(t, h) { name.textContent = t; sub.textContent = h; } };
  }

  // ------------------------------------------------------------------ panel
  const EMOJIS = ["😂", "🤣", "😭", "😍", "🥰", "😎", "🤔", "😡", "😱", "🥳", "😴", "🤡", "💀", "👀", "🙏", "👍",
    "👏", "🔥", "💯", "❤️", "💔", "✨", "🎉", "🎵", "🔊", "💩", "🐶", "🐱", "🌚", "⭐", "⚡", "🍕"];
  const TEXT_COLORS = ["#ffffff", "#111111", "#ffd400", "#ff3b30", "#25d366", "#1e90ff", "#ff4fb3"];
  const DEFAULT_STYLE = { zoom: 1, panX: 0, panY: 0, shape: "none", outline: 0, outlineColor: "#ffffff", filter: "none", brightness: 1, contrast: 1, saturate: 1, layers: [] };

  const I18N_CSS = Creador.i18n ? Creador.i18n.CSS : "";
  const tt = (s) => (Creador.t ? Creador.t(s) : s);

  function mount(openNow) {
    if (document.getElementById("creador-stickers")) return;
    const host = el("div", { id: "creador-stickers" });
    document.documentElement.append(host);
    const shadow = host.attachShadow({ mode: "open" });
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(CSS + I18N_CSS);
      shadow.adoptedStyleSheets = [sheet];
    } catch (e) {
      shadow.append(el("style", { textContent: CSS + I18N_CSS }));
    }

    const S = {
      visual: null, videoSound: null, sound: null, source: "video",
      est: null, estKey: null, cell: null,
      result: null, resultKey: null, urls: [],
      busy: false, abort: null,
      style: { ...DEFAULT_STYLE, ...saved.get("style", {}), layers: [] },
      selected: null,                       // id de la capa seleccionada
      speed: 1, motion: "normal",
      afx: { volume: 1, fadeIn: 0, fadeOut: 0, ...saved.get("afx", {}) },
    };
    const keepStyle = () => { const { layers, panX, panY, ...rest } = S.style; saved.set("style", rest); };

    // ================================================================ 1. archivo
    const visualDrop = makeDrop({
      icon: "film", title: "Elegir video, GIF o imagen", hint: "Clic, soltar aquí o pegar con ⌘V / Ctrl+V",
      accept: "video/*,image/*,.gif,.mp4,.mov,.webm,.mkv", onFile: (f) => pickVisual(f),
    });
    const stage = el("div", { class: "stage", style: "display:none" });
    const previewPlay = el("button", { class: "go sm", title: "Reproduce la vista previa del sticker con su sonido" }, svg("play", 13), "Reproducir vista previa");
    const vRange = makeRange({ step: FRAME, onChange: (moved) => { showFrame(moved); refresh(); }, onPreview: (t, to) => playFrom(t, to) });
    const vRangeBox = el("div", { style: "display:none" }, vRange.root);
    // «Empezar de nuevo»: solo se ve cuando hay algo cargado; pide confirmar dentro del panel.
    const restartBtn = el("button", { class: "restart", title: "Borra la imagen, el sonido y el texto para empezar otro sticker", style: "display:none" }, svg("trash", 13), "Empezar de nuevo");
    const confirmYes = el("button", { class: "btn danger", textContent: "Sí, borrar" });
    const confirmNo = el("button", { class: "btn", textContent: "Cancelar" });
    const confirmBox = el("div", { class: "confirm", style: "display:none" }, el("span", null, "¿Borrar este sticker?"), confirmNo, confirmYes);
    const cardVisual = el("section", { class: "card k1" }, el("h2", null, el("i", null, "1"), "Imagen o video", restartBtn), confirmBox, visualDrop.root, stage, vRangeBox);
    let videoEl = null, gifEl = null;

    // ================================================================ 2. sonido
    const sourcePick = makePick([["video", "Sonido del video", "Sonido del video"], ["file", "Otro audio", "Otro audio"], ["none", "Sin sonido", "Sin sonido"]], "video", (v) => { S.source = v; refresh(); });
    const soundDrop = makeDrop({
      icon: "music", title: "Elegir audio", hint: "MP3, M4A, WAV, OGG… o un video del que tomar el sonido",
      accept: "audio/*,video/*,.mp3,.m4a,.aac,.wav,.ogg,.opus,.flac,.mp4,.mov,.webm", onFile: (f) => pickSound(f),
    });
    const aRange = makeRange({ wave: true, step: 0.05, onChange: () => refresh(), onPreview: (t, to) => playSoundFrom(t, to) });
    aRange.playAll.style.display = "none"; // el audio se reproduce con el botón «Reproducir audio»
    const aRangeBox = el("div", { style: "display:none" }, aRange.root);
    const soundOther = el("div", { style: "margin-top:10px" }, soundDrop.root, aRangeBox);
    const soundNote = el("div", { class: "hint" });
    const setAfx = (k, v) => { S.afx[k] = v; saved.set("afx", S.afx); refresh(); };
    const volSl = makeSlider("Volumen", 0, 2, 0.05, S.afx.volume, (v) => Math.round(v * 100) + "%", (v) => setAfx("volume", v));
    const fadeInSl = makeSlider("Entrada suave", 0, 1.5, 0.1, S.afx.fadeIn, (v) => v.toFixed(1) + " s", (v) => setAfx("fadeIn", v));
    const fadeOutSl = makeSlider("Salida suave", 0, 1.5, 0.1, S.afx.fadeOut, (v) => v.toFixed(1) + " s", (v) => setAfx("fadeOut", v));
    const audioPlay = el("button", { class: "btn play", title: "Escucha el sonido tal como quedará (con volumen y desvanecido)" }, svg("play", 12), "Reproducir audio");
    const audioRow = el("div", { class: "row" }, audioPlay, el("span", { class: "hint grow", style: "margin:0;text-align:right" }));
    const afxBox = el("details", null, el("summary", null, "Volumen y desvanecido"), volSl.root, fadeInSl.root, fadeOutSl.root);
    const cardSound = el("section", { class: "card k2" }, el("h2", null, el("i", null, "2"), "Sonido"), sourcePick.root, soundOther, soundNote, audioRow, afxBox);

    // ================================================================ editor (vista previa + herramientas)
    const preview = el("canvas", { width: 512, height: 512 });
    const emptyMsg = el("div", { class: "empty", textContent: "Aquí verás tu sticker mientras lo editas." });
    const chips = el("div", { class: "chips" });
    const centerBtn = el("button", { class: "btn", title: "Volver a centrar la imagen" }, svg("center", 14), " Centrar");
    const ptools = el("div", { class: "ptools" }, previewPlay, el("span", { class: "hint", textContent: "Arrastra para mover la imagen o el texto." }), centerBtn);

    // ---- pestaña Texto
    const textIn = el("textarea", { placeholder: "Agrega un texto con los botones de arriba y escríbelo aquí. Enter = otra línea." });
    const addTop = el("button", { class: "btn", textContent: "+ Arriba" });
    const addMid = el("button", { class: "btn", textContent: "+ Centro" });
    const addBot = el("button", { class: "btn", textContent: "+ Abajo" });
    const fontSel = el("select", null,
      el("option", { value: "meme", textContent: "Meme (Impact)" }), el("option", { value: "redonda", textContent: "Redondeada" }),
      el("option", { value: "mano", textContent: "A mano" }), el("option", { value: "elegante", textContent: "Elegante" }),
      el("option", { value: "maquina", textContent: "Máquina de escribir" }), el("option", { value: "moderna", textContent: "Moderna" }));
    const tSize = makeSlider("Tamaño", 4, 30, 0.5, 12, (v) => Math.round(v), (v) => setLayer({ size: v }));
    const tColor = makeColors(TEXT_COLORS, "#ffffff", (c) => setLayer({ color: c }));
    const strokePick = makePick([["none", "Sin borde"], ["#111111", "Borde negro"], ["#ffffff", "Borde blanco"]], "#111111", (v) => setLayer(v === "none" ? { stroke: 0 } : { strokeColor: v, stroke: Math.max(4, curLayer()?.stroke || 8) }));
    const tStroke = makeSlider("Grosor borde", 0, 20, 1, 8, (v) => Math.round(v), (v) => setLayer({ stroke: v }));
    const tShadow = el("input", { type: "checkbox", checked: true });
    tShadow.addEventListener("change", () => setLayer({ shadow: tShadow.checked }));
    const tRot = makeSlider("Giro", -45, 45, 1, 0, (v) => v + "°", (v) => setLayer({ rot: v }));
    const textOpts = el("div", { class: "sel-opts" },
      el("div", { class: "field" }, el("span", null, "Letra"), fontSel), tSize.root,
      el("div", { class: "field" }, el("span", null, "Color"), tColor.root),
      el("div", { class: "field" }, el("span", null, "Contorno"), strokePick.root), tStroke.root,
      el("label", { class: "chk" }, tShadow, el("span", null, "Sombra")), tRot.root);
    fontSel.addEventListener("change", () => setLayer({ font: fontSel.value }));
    textIn.addEventListener("input", () => {
      const L = curLayer();
      if (L && L.type === "text") { setLayer({ text: textIn.value || " " }); syncChips(); }
      else if (textIn.value.trim()) addLayer({ type: "text", text: textIn.value, size: 12, x: 0.5, y: 0.88, rot: 0 }, false);
    });
    const paneText = el("div", { class: "pane" }, el("div", { class: "row", style: "margin-top:0" }, el("span", { class: "hint grow", style: "margin:0" }, "Nuevo texto:"), addTop, addMid, addBot), textIn, textOpts);

    // ---- pestaña Forma
    const fitPick = makePick([["contain", "Ajustar", "Se ve toda la imagen; sobra borde transparente"], ["cover", "Recortar", "Llena el cuadro recortando los bordes"]],
      saved.get("fit", "contain"), (v) => { saved.set("fit", v); refresh(); });
    const shapePick = makePick([["none", "Normal"], ["circle", "Círculo"], ["rounded", "Redondo"], ["heart", "Corazón"], ["star", "Estrella"]],
      S.style.shape, (v) => setStyle({ shape: v }));
    shapePick.root.classList.add("five");
    const outSl = makeSlider("Borde", 0, 8, 0.5, S.style.outline, (v) => (v ? v + "%" : "no"), (v) => setStyle({ outline: v }));
    const outColor = makeColors(["#ffffff", "#111111", "#25d366", "#ffd400", "#ff4fb3"], S.style.outlineColor, (c) => setStyle({ outlineColor: c }));
    const zoomSl = makeSlider("Zoom", 1, 3, 0.05, S.style.zoom, (v) => v.toFixed(2) + "×", (v) => setStyle({ zoom: v }));
    const paneShape = el("div", { class: "pane", style: "display:none" },
      el("div", { class: "field" }, el("span", null, "Encuadre"), fitPick.root),
      el("div", { class: "sub" }, "Forma"), shapePick.root,
      el("div", { class: "sub" }, "Borde tipo sticker"), outSl.root, el("div", { class: "field" }, el("span", null, "Color del borde"), outColor.root),
      el("div", { class: "sub" }, "Acercar"), zoomSl.root, el("div", { class: "hint" }, "Con zoom, arrastra la vista previa para elegir qué parte se ve."));

    // ---- pestaña Efectos
    const filterPick = makePick([["none", "Ninguno"], ["bw", "B/N"], ["vintage", "Vintage"], ["vivid", "Vívido"], ["cold", "Frío"], ["warm", "Cálido"]],
      S.style.filter, (v) => setStyle({ filter: v }));
    const briSl = makeSlider("Brillo", 0.5, 1.5, 0.05, S.style.brightness, (v) => Math.round(v * 100) + "%", (v) => setStyle({ brightness: v }));
    const conSl = makeSlider("Contraste", 0.5, 1.5, 0.05, S.style.contrast, (v) => Math.round(v * 100) + "%", (v) => setStyle({ contrast: v }));
    const satSl = makeSlider("Saturación", 0, 2, 0.05, S.style.saturate, (v) => Math.round(v * 100) + "%", (v) => setStyle({ saturate: v }));
    const speedPick = makePick([[0.5, "0,5×"], [0.75, "0,75×"], [1, "1×"], [1.5, "1,5×"], [2, "2×"]], 1, (v) => { S.speed = v; refresh(); });
    const motionPick = makePick([["normal", "Normal"], ["reverse", "Al revés"], ["boomerang", "Ida y vuelta"]], "normal", (v) => { S.motion = v; refresh(); });
    const speedNote = el("div", { class: "hint" });
    const motionBox = el("div", null, el("div", { class: "sub" }, "Velocidad"), speedPick.root, speedNote, el("div", { class: "sub" }, "Movimiento"), motionPick.root);
    const resetFx = el("button", { class: "btn", style: "margin-top:10px" }, svg("reset", 14), " Quitar efectos");
    resetFx.addEventListener("click", () => {
      setStyle({ filter: "none", brightness: 1, contrast: 1, saturate: 1 });
      filterPick.set("none"); briSl.set(1); conSl.set(1); satSl.set(1);
    });
    const paneFx = el("div", { class: "pane", style: "display:none" },
      el("div", { class: "sub", style: "margin-top:0" }, "Filtro"), filterPick.root, briSl.root, conSl.root, satSl.root, motionBox, resetFx);

    // ---- pestaña Emojis
    const emojiGrid = el("div", { class: "emojis" }, EMOJIS.map((e) => el("button", { textContent: e, title: "Agregar " + e, onclick: () => addLayer({ type: "emoji", text: e, size: 22, x: 0.78, y: 0.22, rot: 0 }) })));
    const emojiIn = el("input", { type: "text", maxLength: 8, placeholder: "Otro emoji…", style: "width:110px;height:30px;padding:0 8px;border-radius:9px;border:1px solid var(--edge2);background:var(--bg);color:var(--fg)" });
    const emojiAdd = el("button", { class: "btn", textContent: "Agregar" });
    emojiAdd.addEventListener("click", () => { const t = emojiIn.value.trim(); if (t) { addLayer({ type: "emoji", text: t, size: 22, x: 0.5, y: 0.5, rot: 0 }); emojiIn.value = ""; } });
    const eSize = makeSlider("Tamaño", 6, 60, 1, 22, (v) => Math.round(v), (v) => setLayer({ size: v }));
    const eRot = makeSlider("Giro", -90, 90, 1, 0, (v) => v + "°", (v) => setLayer({ rot: v }));
    const emojiOpts = el("div", { class: "sel-opts" }, eSize.root, eRot.root);
    const paneEmoji = el("div", { class: "pane", style: "display:none" }, emojiGrid, el("div", { class: "row" }, emojiIn, emojiAdd), emojiOpts);

    const panes = { text: paneText, shape: paneShape, fx: paneFx, emoji: paneEmoji };
    const tabDefs = [["text", "Texto", "text"], ["shape", "Forma", "shape"], ["fx", "Efectos", "magic"], ["emoji", "Emojis", "smile"]];
    let activeTab = "text";
    const tabBtns = tabDefs.map(([id, label, ic]) => el("button", { onclick: () => showTab(id) }, svg(ic, 14), label));
    function showTab(id) {
      activeTab = id;
      tabDefs.forEach(([t], i) => { tabBtns[i].classList.toggle("on", t === id); panes[t].style.display = t === id ? "" : "none"; });
    }
    showTab("text");
    const cardEdit = el("section", { class: "card k3" }, el("h2", null, el("i", null, "3"), "Editar", el("small", null, "texto, forma y efectos")),
      el("div", { class: "canvasbox" }, preview, emptyMsg), ptools, chips, el("div", { class: "tabs" }, tabBtns), paneText, paneShape, paneFx, paneEmoji);

    // ================================================================ 3. formato
    const lenSel = el("select", null,
      el("option", { value: "once", textContent: "Que cada uno dure lo suyo" }),
      el("option", { value: "loop", textContent: "Repetir la animación hasta que acabe el audio" }),
      el("option", { value: "hold", textContent: "Dejar quieto el último cuadro hasta que acabe el audio" }));
    lenSel.value = saved.get("len", "loop");
    lenSel.addEventListener("change", () => { saved.set("len", lenSel.value); refresh(); });
    const summary = el("div", { class: "note" });
    const lenRow = el("div", { class: "field" }, el("span", null, "Si duran distinto"), lenSel);
    const calcBtn = el("button", { class: "go", textContent: "Calcular opciones" });
    const calcInfo = el("span", { class: "hint", textContent: "Estima el peso de cada resolución y fps." });
    const gridHost = el("div");
    const chosen = el("div", { class: "chosen" });
    const legend = el("div", { class: "legend" },
      el("span", null, el("i", { style: "background:var(--okbg);border:1px solid #25d366" }), "cabe"),
      el("span", null, el("i", { style: "background:var(--lowbg);border:1px solid #d29a00" }), "cabe bajando calidad"),
      el("span", null, el("i", { style: "border:1px solid var(--edge2)" }), "✕ supera 1 MB"),
      el("span", null, "★ recomendada · KB aprox."));
    const delayIn = el("input", { class: "num", type: "number", min: 0, max: 1000, step: 10, value: saved.get("delay", 0) });
    delayIn.addEventListener("change", () => { saved.set("delay", Math.max(0, +delayIn.value || 0)); refresh(); });
    const stillChk = el("input", { type: "checkbox", checked: saved.get("still", false) });
    stillChk.addEventListener("change", () => { saved.set("still", stillChk.checked); refresh(); });
    const stillRow = el("label", { class: "chk" }, stillChk, el("span", null, "Enviar la imagen como sticker fijo (experimental)",
      el("div", { class: "hint", style: "margin-top:2px" }, "Por defecto una imagen se envía como sticker animado de un solo cuadro, que es lo que mejor funciona con sonido.")));
    const advanced = el("details", null, el("summary", null, "Avanzado"),
      el("div", { class: "field" }, el("span", null, "Retraso (ms)"), el("div", null, delayIn,
        el("div", { class: "hint", style: "margin-top:4px" }, "Normalmente 0. Si en algún celular el audio va atrasado, la imagen espera este tiempo."))),
      stillRow);
    const cardFormat = el("section", { class: "card k4" }, el("h2", null, el("i", null, "4"), "Formato"),
      summary, lenRow, el("div", { class: "calc" }, calcBtn, calcInfo), gridHost, chosen, legend, advanced);

    // ================================================================ 4. crear y enviar
    const packIn = el("input", { type: "text", maxLength: 100, placeholder: "Ej.: Mis memes", value: saved.get("pack", "") });
    const authorIn = el("input", { type: "text", maxLength: 100, placeholder: "Ej.: tu nombre", value: saved.get("author", "") });
    packIn.addEventListener("change", () => saved.set("pack", packIn.value));
    authorIn.addEventListener("change", () => saved.set("author", authorIn.value));
    const makeBtn = el("button", { class: "go full", textContent: "Crear sticker" });
    const cancelBtn = el("button", { class: "btn", textContent: "Cancelar", style: "display:none;margin:8px auto 0" });
    const barIn = el("div");
    const msg = el("div", { class: "msg" });
    const outImg = el("img", { alt: "Vista previa" });
    const outAudio = el("audio", { controls: true });
    const facts = el("div", { class: "facts" });
    const bothBtn = el("button", { class: "btn", textContent: "▶ Ver y oír juntos", style: "margin-top:6px" });
    const out = el("div", { class: "out", style: "display:none" }, outImg, el("div", null, outAudio, bothBtn, facts));
    const destSel = el("select", null,
      el("option", { value: "self+forward", textContent: "Guardar en mi chat (Tú) y abrir Reenviar" }),
      el("option", { value: "open+forward", textContent: "Enviar al chat abierto y abrir Reenviar" }),
      el("option", { value: "open", textContent: "Enviar solo al chat abierto" }));
    destSel.value = saved.get("dest", "self+forward");
    destSel.addEventListener("change", () => { saved.set("dest", destSel.value); refresh(); });
    const sendBtn = el("button", { class: "go", textContent: "Enviar" });
    const saveBtn = el("button", { class: "btn", textContent: "Descargar .webp y .ogg" });
    const destInfo = el("span");
    const send = el("div", { class: "send", style: "display:none" }, destSel, sendBtn, el("div", { class: "row2" }, destInfo, saveBtn));
    const anotherBtn = el("button", { class: "btn another", style: "display:none" }, svg("reset", 13), "Crear otro sticker");
    const cardMake = el("section", { class: "card k5" }, el("h2", null, el("i", null, "5"), "Crear y enviar", el("small", null, "máx. 1 MB · " + MAX() + " s")),
      el("div", { class: "pair" }, el("label", null, "Paquete", packIn), el("label", null, "Autor", authorIn)),
      el("div", { class: "hint", style: "margin-bottom:10px" }, "Opcional: WhatsApp los muestra al tocar el sticker. Se recuerdan."),
      makeBtn, cancelBtn, el("div", { class: "bar" }, barIn), msg, out, send, anotherBtn);

    // ================================================================ armazón
    const closeBtn = el("button", { class: "collapse", title: "Ocultar el panel" }, "Contraer", svg("chevron", 16));
    const diagBtn = el("button", { textContent: "Diagnóstico", style: "display:none" }); // oculto: se muestra con 5 clics en el logo
    const logo = el("img", { src: ICON, alt: "" });
    const diagBox = el("div", { class: "diag", style: "display:none" });
    const theme = el("div", { class: "ln" });
    const drawer = el("div", { class: "drawer", style: "display:none" },
      el("div", { class: "top" }, logo,
        el("div", null, el("h1", null, "Sticker Sound Studio"), el("p", null, "para WhatsApp · todo se procesa en tu navegador")),
        el("div", { class: "sp" }), Creador.i18n ? Creador.i18n.picker() : "", el("a", { class: "site", href: "https://dev.luna.pe", target: "_blank", rel: "noopener", title: "Visitar dev.luna.pe", textContent: "Hecho por dev.luna.pe" }), el("a", { class: "more", href: "https://dev.luna.pe", target: "_blank", rel: "noopener", title: "Más herramientas gratis de dev.luna.pe", "aria-label": "Más herramientas" }, svg("grid", 15)), closeBtn),
      el("div", { class: "body" },
        el("div", { class: "col" }, cardVisual, cardSound),
        el("div", { class: "col" }, cardEdit),
        el("div", { class: "col c3" }, cardFormat, cardMake)),
      diagBox,
      el("div", { class: "foot" }, el("span", null, "© 2026 dev.luna.pe · Gratis para uso no comercial; uso comercial con licencia de dev.luna.pe · Extensión no oficial, sin afiliación con WhatsApp ni Meta."), diagBtn));
    const tab = el("button", { class: "tab", title: "Sticker Sound Studio – para WhatsApp" }, el("img", { src: ICON, alt: "" }), el("b", null, "Stickers"));
    theme.append(tab, drawer);
    shadow.append(theme);
    if (Creador.i18n) {
      const setLang = (code) => { theme.lang = code; };
      setLang(Creador.i18n.lang);
      Creador.i18n.onChange(setLang);
      Creador.i18n.attach(shadow);
    }

    // ================================================================ capas (texto y emojis)
    let nextId = 1;
    const curLayer = () => S.style.layers.find((l) => l.id === S.selected) || null;
    function addLayer(L, focus = true) {
      const layer = { id: nextId++, ...L };
      if (layer.type === "text") Object.assign(layer, { font: fontSel.value || "meme", color: "#ffffff", stroke: 8, strokeColor: "#111111", shadow: true, ...L });
      S.style.layers = [...S.style.layers, layer];
      S.selected = layer.id;
      showTab(layer.type === "emoji" ? "emoji" : "text");
      syncLayerUI(); styleChanged();
      if (layer.type === "text" && focus) { textIn.value = layer.text; textIn.focus(); textIn.select(); }
    }
    function setLayer(patch) {
      const L = curLayer();
      if (!L) return;
      S.style.layers = S.style.layers.map((l) => (l.id === L.id ? { ...l, ...patch } : l));
      if (patch.stroke !== undefined || patch.strokeColor !== undefined) syncLayerUI();
      styleChanged();
    }
    function removeLayer(id) {
      S.style.layers = S.style.layers.filter((l) => l.id !== id);
      if (S.selected === id) S.selected = null;
      syncLayerUI(); styleChanged();
    }
    // Solo los nombres de las capas (sin tocar los controles, para no interrumpir lo que se escribe).
    function syncChips() {
      chips.textContent = "";
      for (const L of S.style.layers) {
        const chip = el("button", { class: "chip" + (L.id === S.selected ? " on" : ""), onclick: () => { S.selected = L.id; showTab(L.type === "emoji" ? "emoji" : "text"); syncLayerUI(); } },
          el("span", null, L.type === "emoji" ? L.text : "“" + L.text.replace(/\n/g, " ") + "”"),
          el("b", { title: "Quitar", textContent: "×", onclick: (e) => { e.stopPropagation(); removeLayer(L.id); } }));
        chips.append(chip);
      }
    }
    function syncLayerUI() {
      syncChips();
      const L = curLayer();
      textOpts.style.display = L && L.type === "text" ? "" : "none";
      emojiOpts.style.display = L && L.type === "emoji" ? "" : "none";
      if (L && L.type === "text") {
        if (shadow.activeElement !== textIn) textIn.value = L.text;
        fontSel.value = L.font; tSize.set(L.size); tColor.set(L.color); tStroke.set(L.stroke); tRot.set(L.rot || 0);
        strokePick.set(L.stroke > 0 ? L.strokeColor : "none"); tShadow.checked = !!L.shadow;
      }
      if (!L || L.type !== "text") { if (shadow.activeElement !== textIn) textIn.value = ""; }
      if (L && L.type === "emoji") { eSize.set(L.size); eRot.set(L.rot || 0); }
    }
    const addText = (y) => addLayer({ type: "text", text: tt("TU TEXTO"), size: 12, x: 0.5, y, rot: 0 });
    addTop.addEventListener("click", () => addText(0.12));
    addMid.addEventListener("click", () => addText(0.5));
    addBot.addEventListener("click", () => addText(0.88));
    function setStyle(patch) { Object.assign(S.style, patch); keepStyle(); styleChanged(); }
    centerBtn.addEventListener("click", () => { setStyle({ panX: 0, panY: 0, zoom: 1 }); zoomSl.set(1); });

    // ================================================================ vista previa en vivo
    let drawQueued = false;
    function drawPreview() {
      if (drawQueued) return;
      drawQueued = true;
      requestAnimationFrame(() => {
        drawQueued = false;
        const g = preview.getContext("2d");
        g.clearRect(0, 0, 512, 512);
        const src = videoEl && videoEl.readyState >= 2 ? [videoEl, videoEl.videoWidth, videoEl.videoHeight]
          : gifEl && gifEl.complete && gifEl.naturalWidth ? [gifEl, gifEl.naturalWidth, gifEl.naturalHeight] : null;
        emptyMsg.style.display = src ? "none" : "";
        if (!src) return;
        try { g.drawImage(Creador.compose(src[0], src[1], src[2], fitPick.value, 512, S.style), 0, 0); } catch (e) { /* cuadro aún no listo */ }
      });
    }
    function styleChanged() { drawPreview(); refresh(); }

    // Arrastrar: mueve la capa tocada (o la seleccionada) o, si no hay, la imagen.
    let drag = null;
    preview.addEventListener("pointerdown", (e) => {
      if (!S.visual) return;
      const r = preview.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      let hit = null, best = Infinity;
      for (const L of S.style.layers) {
        const d = Math.hypot(L.x - px, L.y - py);
        const reach = Math.max(0.08, (L.size / 100) * (L.type === "text" ? Math.max(1.5, L.text.length * 0.3) : 0.8));
        if (d < reach && d < best) { best = d; hit = L; }
      }
      // Tocar una capa la selecciona; tocar fuera quita la selección y mueve la imagen.
      if (hit) { S.selected = hit.id; showTab(hit.type === "emoji" ? "emoji" : "text"); syncLayerUI(); }
      else if (S.selected != null) { S.selected = null; syncLayerUI(); }
      drag = { kind: hit ? "layer" : "pan", id: hit && hit.id, x: px, y: py, ox: hit ? hit.x : S.style.panX, oy: hit ? hit.y : S.style.panY, w: r.width, h: r.height };
      preview.setPointerCapture(e.pointerId);
    });
    preview.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const r = preview.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - drag.x, dy = (e.clientY - r.top) / r.height - drag.y;
      if (drag.kind === "layer") {
        S.style.layers = S.style.layers.map((l) => (l.id === drag.id ? { ...l, x: Math.min(1, Math.max(0, drag.ox + dx)), y: Math.min(1, Math.max(0, drag.oy + dy)) } : l));
      } else {
        S.style.panX = Math.max(-1.5, Math.min(1.5, drag.ox + dx * 2));
        S.style.panY = Math.max(-1.5, Math.min(1.5, drag.oy + dy * 2));
      }
      drawPreview();
    });
    const endDrag = () => { if (drag) { drag = null; refresh(); } };
    preview.addEventListener("pointerup", endDrag);
    preview.addEventListener("pointercancel", endDrag);

    // ================================================================ estado
    const status = (text, frac, kind) => {
      msg.textContent = text || "";
      msg.className = "msg" + (kind ? " " + kind : "");
      if (frac != null) barIn.style.width = Math.round(frac * 100) + "%";
    };
    const mute = () => S.source === "none";
    const soundReady = () => (mute() ? true : S.source === "video" ? !!S.videoSound : !!S.sound);
    const ready = () => !!S.visual && soundReady();
    const moving = () => S.visual && S.visual.kind !== "image";
    const separate = () => moving() && S.source === "file";
    const speed = () => (moving() ? S.speed : 1);
    const audioSeconds = () => (mute() ? animSeconds() : S.source === "video" ? vRange.length / speed() : aRange.length);
    const animSeconds = () => (!S.visual ? 0 : S.visual.kind === "video" ? vRange.length / speed() : S.visual.kind === "anim" ? S.visual.duration / speed() : 0);
    const styleNoLayers = () => { const { layers, ...rest } = S.style; return rest; };
    // Lo que cambia mucho el peso (si cambia, hay que recalcular la tabla).
    const estKey = () => !ready() ? null : JSON.stringify([S.visual.file.name, S.visual.file.size, S.visual.kind === "video" ? vRange.key : "",
      fitPick.value, separate() ? lenSel.value : "", +audioSeconds().toFixed(2), styleNoLayers(), speed(), S.motion]);
    // Todo lo que cambia el sticker o su audio (paquete y autor se aplican al enviar, sin recrear).
    const fullKey = () => !ready() ? null : JSON.stringify([estKey(), S.style.layers, S.source, S.sound && S.sound.file.name, aRange.key, S.afx,
      S.cell && [S.cell.side, S.cell.fps], +delayIn.value || 0, stillChk.checked]);

    function updateSummary() {
      summary.textContent = "";
      const v = S.visual;
      if (!v) { summary.append("Elige la imagen o el video y el sonido."); return; }
      if (!soundReady()) { summary.append("Falta el sonido."); return; }
      if (mute()) { summary.append(v.kind === "image" ? "Imagen fija, sin sonido." : `Animación de ${secs(animSeconds())}, sin sonido.`); return; }
      const A = audioSeconds();
      if (v.kind === "image") { summary.append(`Imagen fija con ${secs(A)} de sonido.`); return; }
      const V = animSeconds();
      if (!separate() || Math.abs(V - A) < 0.05) { summary.append(`Animación y sonido duran ${secs(A)}.`); return; }
      const m = lenSel.value;
      let t = `Animación ${secs(V)} · sonido ${secs(A)}. `;
      if (V > A) t += `La animación se corta a ${secs(A)}.`;
      else if (m === "once") t += "Empiezan juntos y cada uno termina a su tiempo.";
      else if (m === "loop") t += `La animación se repite ${(A / V).toFixed(1).replace(".", ",")} veces.`;
      else t += `La animación se queda quieta desde los ${secs(V)}.`;
      summary.append(t);
    }

    function renderGrid() {
      gridHost.textContent = "";
      chosen.textContent = "";
      const e = S.est;
      if (!e) { chosen.textContent = "Automático: 512 px · 15 fps, con la mejor calidad que quepa."; return; }
      const multi = e.fpsList[0] != null;
      const headRow = el("tr", null, el("th", { class: "side" }, multi ? "px \\ fps" : "px"), e.fpsList.map((f) => el("th", null, f == null ? "peso" : String(f))));
      const rows = Creador.SIDES.map((side) => el("tr", null, el("th", { class: "side" }, String(side)), e.fpsList.map((fps) => {
        const c = e.cells.find((x) => x.side === side && x.fps === fps);
        const isBest = e.best && e.best.side === side && e.best.fps === fps;
        const isSel = S.cell && S.cell.side === side && S.cell.fps === fps;
        return el("td", null, el("button", {
          class: c.state + (isSel ? " sel" : ""), disabled: c.state === "no",
          textContent: c.state === "no" ? "✕" : (isBest ? "★" : "") + Math.round(c.est / 1000),
          title: c.state === "ok" ? `≈ ${kb(c.est)}` : c.state === "low" ? `≈ ${kb(c.est)} con calidad normal; se bajará la calidad para que quepa` : `≈ ${kb(c.estMin)} aun con la calidad mínima`,
          onclick: () => { S.cell = { side, fps }; renderGrid(); refresh(); },
        }));
      })));
      gridHost.append(el("table", { class: "grid" }, headRow, rows));
      const c = S.cell && e.cells.find((x) => x.side === S.cell.side && x.fps === S.cell.fps);
      chosen.textContent = c ? `Elegido: ${c.side} px${c.fps ? " · " + c.fps + " fps" : ""} · ≈ ${kb(c.est)}${c.state === "low" ? " (con menos calidad)" : ""}`
        : "Ninguna combinación cabe en 1 MB: acorta el tramo.";
    }

    function refresh() {
      const v = S.visual;
      const hasWork = !!(v || S.sound || S.result || S.style.layers.length);
      restartBtn.style.display = hasWork && confirmBox.style.display === "none" ? "" : "none";
      if (!hasWork) confirmBox.style.display = "none";
      anotherBtn.style.display = S.result && !S.busy ? "" : "none";
      const hasVideoSound = !!(v && v.kind === "video" && S.videoSound);
      if (v && !hasVideoSound && S.source === "video") { S.source = "file"; sourcePick.set("file"); }
      sourcePick.btns[0].disabled = !hasVideoSound || S.busy;
      sourcePick.btns[1].disabled = S.busy;
      sourcePick.btns[2].disabled = S.busy;
      soundOther.style.display = S.source === "file" ? "" : "none";
      audioRow.style.display = afxBox.style.display = mute() ? "none" : "";
      soundNote.textContent = mute() ? "Se crea un sticker normal, sin sonido."
        : !v ? "Primero elige la imagen o el video."
        : S.source === "video" ? "Se usa el sonido del mismo tramo del video."
        : v.kind === "video" && !S.videoSound ? "Este video no tiene sonido: elige un audio." : "";
      cardVisual.classList.toggle("dim", S.busy);
      cardSound.classList.toggle("dim", !v || S.busy);
      audioPlay.disabled = !audioNow();
      vRange.playAll.disabled = !videoEl;
      previewPlay.disabled = !v;
      cardEdit.classList.toggle("dim", !v || S.busy);
      cardFormat.classList.toggle("dim", !ready() || S.busy);
      motionBox.style.display = moving() ? "" : "none";
      speedNote.textContent = moving() && S.source === "video" && S.speed !== 1 ? "El sonido del video también cambia de velocidad (y de tono)." : "";
      lenRow.style.display = separate() ? "" : "none";
      stillRow.style.display = v && v.kind === "image" && !mute() ? "" : "none";
      saveBtn.textContent = S.result && !S.result.ogg ? "Descargar .webp" : "Descargar .webp y .ogg";
      updateSummary();

      if (S.est && S.estKey !== estKey()) { S.est = null; S.cell = null; calcInfo.textContent = "Algo cambió: vuelve a calcular."; }
      renderGrid();
      calcBtn.disabled = S.busy || !ready();
      legend.style.display = S.est ? "" : "none";

      const fresh = !!S.result && (S.imported || S.resultKey === fullKey());
      makeBtn.textContent = fresh ? "✓ Sticker creado" : S.result ? "Crear de nuevo con los cambios" : "Crear sticker";
      makeBtn.disabled = S.busy || !ready() || fresh || (S.est && !S.cell);
      cancelBtn.style.display = S.busy ? "" : "none";
      out.style.opacity = S.result && !fresh ? ".4" : "";
      send.style.display = S.result ? "" : "none";
      if (S.result && !fresh && !S.busy) status("Cambiaste algo: vuelve a crear el sticker antes de enviarlo.", null, "warn");
      updateSend(fresh);
    }

    // El botón Enviar depende del destino: "mi chat" no necesita un chat abierto.
    function updateSend(fresh = !!S.result && (S.imported || S.resultKey === fullKey())) {
      const wa = Creador.wa;
      const waOk = !!(wa && wa.isReady());
      const chat = waOk ? wa.openChat() : null;
      const needsChat = destSel.value.startsWith("open");
      let why = "";
      if (!waOk) why = "WhatsApp Web aún está cargando…";
      else if (needsChat && !chat) why = "Abre un chat o elige «Guardar en mi chat».";
      destInfo.textContent = why || (needsChat ? "Para: " + wa.chatLabel(chat) : "Se guarda en tu chat y eliges a quién reenviarlo.");
      sendBtn.disabled = S.busy || !fresh || !!why;
      saveBtn.disabled = S.busy || !S.result;
    }

    // ================================================================ elegir archivos
    // Sticker con sonido creado en la app de iPhone: ya está listo, solo falta enviarlo.
    function useImported(file, r) {
      S.urls.forEach((u) => URL.revokeObjectURL(u));
      S.urls = [URL.createObjectURL(r.webp), URL.createObjectURL(r.ogg)];
      outImg.src = S.urls[0]; outAudio.src = S.urls[1];
      facts.textContent = `Hecho en el iPhone · ${secs(r.seconds)} · sticker ${kb(r.webp.size)} · audio ${kb(r.ogg.size)}`;
      out.style.display = "";
      S.result = r; S.imported = true;
      visualDrop.show(file.name, "Sticker con sonido del iPhone · listo para enviar");
      status("Listo: revisa la vista previa y envíalo.", 1);
      refresh();
    }

    async function pickVisual(file) {
      if (S.busy) return;
      stopAll();
      if (/\.webp$/i.test(file.name) || file.type === "image/webp") {
        visualDrop.show(file.name, "Leyendo…");
        try {
          const r = await Creador.importSoundSticker(file);
          if (r) { useImported(file, r); return; }
        } catch (e) {
          visualDrop.show("No se pudo usar " + file.name, e.message);
          return;
        }
      }
      if (S.imported) { S.result = null; S.imported = false; out.style.display = "none"; }
      visualDrop.show(file.name, "Leyendo…");
      try {
        const info = await Creador.probe(file);
        if (S.visual && S.visual.url) URL.revokeObjectURL(S.visual.url);
        S.visual = { file, ...info, url: URL.createObjectURL(file) };
        S.videoSound = null;
        S.style.panX = 0; S.style.panY = 0;
        stage.textContent = "";
        videoEl = gifEl = null;
        if (info.kind === "video") {
          videoEl = el("video", { src: S.visual.url, muted: true, playsInline: true, preload: "auto" });
          for (const ev of ["loadeddata", "seeked", "timeupdate"]) videoEl.addEventListener(ev, drawPreview);
          stage.append(videoEl);
          vRange.load(info.duration);
          try { S.videoSound = await Creador.decodeAudio(file); } catch (e) { S.videoSound = null; }
          if (S.videoSound && !mute()) { S.source = "video"; sourcePick.set("video"); }
        } else {
          gifEl = el("img", { src: S.visual.url, alt: "" });
          gifEl.addEventListener("load", drawPreview);
          stage.append(gifEl);
          if (S.source === "video") { S.source = "file"; sourcePick.set("file"); }
        }
        stage.style.display = "";
        vRangeBox.style.display = info.kind === "video" ? "" : "none";
        const what = info.kind === "video" ? `Video · ${secs(info.duration)} · ${info.width}×${info.height}`
          : info.kind === "anim" ? `Animación · ${info.frames} cuadros · ${secs(info.duration)} · se usa completa` : `Imagen · ${info.width}×${info.height}`;
        visualDrop.show(file.name, what);
      } catch (e) {
        visualDrop.show("No se pudo usar " + file.name, e.message);
        S.visual = null;
        stage.style.display = vRangeBox.style.display = "none";
      }
      drawPreview();
      refresh();
    }

    async function pickSound(file) {
      if (S.busy) return;
      stopAll();
      soundDrop.show(file.name, "Leyendo…");
      try {
        const buffer = await Creador.decodeAudio(file);
        if (S.sound && S.sound.url) URL.revokeObjectURL(S.sound.url);
        S.sound = { file, buffer, url: URL.createObjectURL(file) };
        soundEl = null;
        const peaks = Creador.peaks(buffer);
        aRange.load(buffer.duration, peaks);
        aRangeBox.style.display = "";
        soundDrop.show(file.name, `${secs(buffer.duration)}${peaks.max < 0.001 ? " · parece no tener sonido" : ""}`);
      } catch (e) {
        S.sound = null;
        aRangeBox.style.display = "none";
        soundDrop.show("No se pudo usar " + file.name, e.message);
      }
      refresh();
    }

    // Pegar una imagen copiada (⌘V / Ctrl+V) mientras el panel está abierto.
    document.addEventListener("paste", (e) => {
      if (!host.isConnected || drawer.style.display === "none" || S.busy) return;
      const target = e.composedPath()[0];
      if (target && /^(INPUT|TEXTAREA)$/.test(target.tagName)) return;
      const item = [...(e.clipboardData ? e.clipboardData.items : [])].find((i) => i.kind === "file" && /^(image|video)\//.test(i.type));
      if (!item) return;
      e.preventDefault(); e.stopPropagation();
      const f = item.getAsFile();
      const ext = (f.type.split("/")[1] || "png").replace("jpeg", "jpg");
      pickVisual(new File([f], f.name && f.name !== "image.png" ? f.name : "pegado." + ext, { type: f.type }));
    }, true);

    // ================================================================ reproducción
    // Tres botones: video, audio y vista previa. Solo suena una cosa a la vez; el botón activo pasa a "Pausar".
    let player = null; // { kind, stop }
    function stopAll() { if (player) { const p = player; player = null; p.stop(); } updatePlayUI(); }
    function clip(media, from, to, range, muted, rate, onEnd) {
      media.muted = muted;
      media.playbackRate = rate || 1;
      media.currentTime = from;
      let raf = 0, done = false;
      const stop = (natural) => {
        if (done) return;
        done = true; cancelAnimationFrame(raf); media.pause(); media.playbackRate = 1;
        if (range) range.head(null);
        if (natural === true && onEnd) onEnd();
      };
      const tick = () => {
        if (done) return;
        if (range) range.head(media.currentTime);
        if (media === videoEl) drawPreview();
        if (media.currentTime >= to || media.ended) return stop(true);
        raf = requestAnimationFrame(tick);
      };
      media.play().then(() => { raf = requestAnimationFrame(tick); }).catch(() => stop(true));
      return stop;
    }
    // El audio se reproduce desde lo ya decodificado, con velocidad, volumen y desvanecido: suena como quedará.
    let actx = null;
    function playBuffer(a, range, onEnd) {
      actx = actx || new AudioContext();
      actx.resume();
      const src = actx.createBufferSource();
      src.buffer = a.buffer;
      src.playbackRate.value = a.rate || 1;
      const g = actx.createGain(), gv = g.gain;
      const t0 = actx.currentTime + 0.03, dur = a.seconds / (a.rate || 1), vol = a.volume ?? 1;
      gv.setValueAtTime(a.fadeIn > 0 ? 0 : vol, t0);
      if (a.fadeIn > 0) gv.linearRampToValueAtTime(vol, t0 + Math.min(dur, a.fadeIn));
      if (a.fadeOut > 0) { gv.setValueAtTime(vol, t0 + Math.max(a.fadeIn || 0, dur - a.fadeOut)); gv.linearRampToValueAtTime(0, t0 + dur); }
      src.connect(g).connect(actx.destination);
      src.start(t0, a.start, a.seconds);
      let done = false, raf = 0;
      const tick = () => { if (done) return; if (range) range.head(a.start + Math.max(0, actx.currentTime - t0) * (a.rate || 1)); raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      const finish = () => { done = true; cancelAnimationFrame(raf); if (range) range.head(null); };
      src.onended = () => { if (!done) { finish(); onEnd && onEnd(); } };
      return () => { if (done) return; finish(); try { src.stop(); } catch (e) { /* ya terminó */ } };
    }
    // Arranca varias reproducciones juntas; cuando todas terminan, el botón vuelve a "Reproducir".
    function together(kind, starts) {
      stopAll();
      let left = starts.length;
      const me = { kind, stop: () => stops.forEach((f) => f()) };
      const ended = () => { if (--left <= 0 && player === me) { player = null; updatePlayUI(); } };
      const stops = starts.map((start) => start(ended));
      player = me;
      updatePlayUI();
    }
    const PLAY_BTNS = () => [
      [vRange.playAll, "video", "Reproducir video"], [audioPlay, "audio", "Reproducir audio"],
      [previewPlay, "preview", "Reproducir vista previa"], [vRange.playEnd, "video-end", "Final"], [aRange.playEnd, "audio-end", "Final"]];
    function updatePlayUI() {
      for (const [btn, kind, label] of PLAY_BTNS()) {
        const on = !!player && player.kind === kind;
        btn.replaceChildren(svg(on ? "pause" : "play", btn === previewPlay ? 13 : 12), on ? "Pausar" : label);
        btn.classList.toggle("on", on);
      }
    }
    function showFrame(moved) {
      if (!videoEl) return;
      stopAll();
      videoEl.currentTime = moved === "b" ? Math.max(vRange.start, vRange.end - 0.04) : vRange.start;
    }
    const restartGif = () => { if (gifEl) { const u = gifEl.src; gifEl.src = ""; gifEl.src = u; } };
    // El sonido elegido (del video o el otro archivo), con sus ajustes.
    const audioNow = () => {
      const fx = { volume: S.afx.volume, fadeIn: S.afx.fadeIn, fadeOut: S.afx.fadeOut };
      if (mute()) return null;
      if (S.source === "video" && S.videoSound) return { buffer: S.videoSound, start: vRange.start, seconds: vRange.length, rate: speed(), ...fx, range: vRange };
      if (S.sound) return { buffer: S.sound.buffer, start: aRange.start, seconds: aRange.length, rate: 1, ...fx, range: aRange };
      return null;
    };
    // Video: solo la imagen en movimiento (con su propio sonido si es el que se usa).
    function playVideo(t = vRange.start, kind = "video") {
      if (!videoEl) return;
      together(kind, [(end) => clip(videoEl, t, vRange.end, vRange, !(S.source === "video" && S.videoSound), speed(), end)]);
    }
    function playAudio(kind = "audio", from) {
      const a = audioNow();
      if (!a) return;
      if (from != null) { a.seconds = Math.max(0.05, a.start + a.seconds - from); a.start = from; }
      together(kind, [(end) => playBuffer(a, a.range, end)]);
    }
    // Vista previa: el sticker editado con su sonido final, como se verá en WhatsApp.
    function playPreview() {
      const a = audioNow();
      const starts = [];
      if (videoEl) starts.push((end) => clip(videoEl, vRange.start, vRange.end, null, true, speed(), end));
      else restartGif();
      if (a) starts.push((end) => playBuffer(a, null, end));
      if (starts.length) together("preview", starts);
    }
    const togglePlay = (kind, fn) => () => { if (player && player.kind === kind) stopAll(); else fn(); };
    vRange.playAll.addEventListener("click", togglePlay("video", () => playVideo()));
    vRange.playEnd.addEventListener("click", togglePlay("video-end", () => playVideo(Math.max(vRange.start, vRange.end - 2), "video-end")));
    audioPlay.addEventListener("click", togglePlay("audio", () => playAudio()));
    aRange.playEnd.addEventListener("click", togglePlay("audio-end", () => playAudio("audio-end", Math.max(aRange.start, aRange.end - 2))));
    previewPlay.addEventListener("click", togglePlay("preview", playPreview));
    // Clic en una barra: escuchar desde ese punto.
    function playFrom(t) { playVideo(t); }
    function playSoundFrom(t) { if (S.sound) together("audio", [(end) => playBuffer({ ...audioNow(), start: t, seconds: Math.max(0.05, aRange.end - t) }, aRange, end)]); }

    // ================================================================ calcular y crear
    const params = () => {
      const v = S.visual;
      const visual = { file: v.file, kind: v.kind, start: v.kind === "video" ? vRange.start : 0, end: v.kind === "video" ? vRange.end : 0,
        duration: v.duration, frames: v.frames, speed: speed(), motion: moving() ? S.motion : "normal" };
      const fx = { volume: S.afx.volume, fadeIn: S.afx.fadeIn, fadeOut: S.afx.fadeOut };
      const audio = mute() ? null : S.source === "video"
        ? { buffer: S.videoSound, start: vRange.start, seconds: vRange.length, rate: speed(), ...fx }
        : { buffer: S.sound.buffer, start: aRange.start, seconds: aRange.length, rate: 1, ...fx };
      return { visual, audio, loop: mute() ? "once" : separate() ? lenSel.value : "loop" };
    };
    calcBtn.addEventListener("click", async () => {
      if (!ready() || S.busy) return;
      stopAll();
      const key = estKey();
      const p = params();
      S.busy = true; S.abort = new AbortController(); refresh();
      try {
        const est = await Creador.estimate({ visual: p.visual, fit: fitPick.value, style: S.style, audioSeconds: audioSeconds(), loop: p.loop, signal: S.abort.signal,
          onProgress: (t, f) => { calcInfo.textContent = t; status("", f); } });
        S.est = est; S.estKey = key;
        S.cell = est.best ? { side: est.best.side, fps: est.best.fps } : null;
        calcInfo.textContent = `Listo en ${(est.ms / 1000).toFixed(1)} s. Elige una casilla (★ = recomendada).`;
        status("", 0);
      } catch (e) {
        calcInfo.textContent = e.name === "AbortError" ? "Cancelado." : "Error: " + e.message;
      } finally {
        S.busy = false; S.abort = null; refresh();
      }
    });

    makeBtn.addEventListener("click", async () => {
      if (!ready() || S.busy) return;
      stopAll();
      const key = fullKey();
      const p = params();
      const side = S.cell ? S.cell.side : 512;
      const fps = S.cell && S.cell.fps ? S.cell.fps : 15;
      S.busy = true; S.abort = new AbortController(); refresh();
      try {
        const r = await Creador.build({
          ...p, fit: fitPick.value, fps, side, style: JSON.parse(JSON.stringify(S.style)), delayMs: Math.max(0, +delayIn.value || 0), still: stillChk.checked || mute(),
          pack: packIn.value, author: authorIn.value, signal: S.abort.signal,
          onProgress: (text, frac) => status(text, frac),
        });
        S.urls.forEach((u) => URL.revokeObjectURL(u));
        S.urls = r.ogg ? [URL.createObjectURL(r.webp), URL.createObjectURL(r.ogg)] : [URL.createObjectURL(r.webp)];
        outImg.src = S.urls[0];
        if (r.ogg) outAudio.src = S.urls[1]; else outAudio.removeAttribute("src");
        outAudio.style.display = bothBtn.style.display = r.ogg ? "" : "none";
        facts.textContent = `${r.animated ? secs(r.seconds) + " · " : ""}${r.side} px${r.fps ? " · " + r.fps + " fps" : ""}${r.animated ? "" : " · fijo"} · calidad ${Math.round(r.quality * 100)} · sticker ${kb(r.webp.size)}${r.ogg ? " · audio " + kb(r.ogg.size) : " · sin sonido"}`;
        out.style.display = "";
        S.result = r; S.resultKey = key; S.imported = false;
        status(`Listo en ${(r.ms / 1000).toFixed(1)} s. Revisa la vista previa y envíalo.`, 1);
      } catch (e) {
        status(e.name === "AbortError" ? "Cancelado." : "Error: " + e.message, 0, e.name === "AbortError" ? "" : "err");
      } finally {
        S.busy = false; S.abort = null; refresh();
      }
    });
    cancelBtn.addEventListener("click", () => S.abort && S.abort.abort());
    bothBtn.addEventListener("click", () => {
      const u = outImg.src; outImg.src = ""; outImg.src = u;
      outAudio.currentTime = 0; outAudio.play().catch(() => {});
    });

    // ================================================================ enviar y descargar
    async function withCurrentTags() {
      const r = S.result;
      if (packIn.value.trim() !== r.pack || authorIn.value.trim() !== r.author) {
        r.webp = await Creador.retag(r.webp, packIn.value, authorIn.value);
        r.pack = packIn.value.trim(); r.author = authorIn.value.trim();
      }
      saved.set("pack", packIn.value); saved.set("author", authorIn.value);
      return r;
    }
    const baseName = () => (S.visual ? S.visual.file.name.replace(/\.[^.]+$/, "") : "sticker") + "-sticker";
    saveBtn.addEventListener("click", async () => {
      if (!S.result) return;
      const r = await withCurrentTags();
      saveFile(r.webp, baseName() + ".webp");
      if (r.ogg) saveFile(r.ogg, baseName() + ".ogg");
    });
    sendBtn.addEventListener("click", async () => {
      if (!S.result || S.busy) return;
      const dest = destSel.value;
      S.busy = true; refresh();
      try {
        const r = await withCurrentTags();
        const res = await Creador.wa.send(r, dest, (t) => status(t));
        if (res.forwarded) { status("Guardado. Elige en el diálogo a quién reenviarlo.", 1); close(); }
        else status("Enviado a " + res.label + ".", 1);
      } catch (e) {
        status("No se pudo enviar: " + e.message, 0, "err");
      } finally {
        S.busy = false; refresh();
      }
    });

    // 5 clics seguidos en el logo de la cabecera muestran u ocultan el botón «Diagnóstico».
    let logoClicks = 0, logoTimer = 0;
    logo.addEventListener("click", () => {
      clearTimeout(logoTimer);
      logoTimer = setTimeout(() => { logoClicks = 0; }, 1500);
      if (++logoClicks < 5) return;
      logoClicks = 0;
      const hidden = diagBtn.style.display === "none";
      diagBtn.style.display = hidden ? "" : "none";
      if (hidden) diagBtn.click(); else diagBox.style.display = "none";
    });
    diagBtn.addEventListener("click", () => {
      const showing = diagBox.style.display !== "none";
      diagBox.style.display = showing ? "none" : "";
      if (!showing) diagBox.textContent = Creador.wa ? Creador.wa.diagnose() : "No se cargó la conexión con WhatsApp.";
    });

    // ================================================================ abrir y contraer
    let poll = 0;
    function open() {
      theme.classList.toggle("dark", darkMode());
      drawer.style.display = "";
      tab.style.display = "none";
      refresh(); drawPreview();
      clearInterval(poll);
      poll = setInterval(() => { if (!S.busy) updateSend(); }, 1500);
    }
    function close() {
      stopAll();
      drawer.style.display = "none";
      tab.style.display = "";
      clearInterval(poll);
    }
    const toggle = () => (drawer.style.display === "none" ? open() : close());
    tab.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    // Empezar de nuevo: se para todo y el panel se vuelve a armar vacío (se conservan idioma, estilo guardado, paquete y autor).
    function startOver() {
      if (S.abort) S.abort.abort();
      stopAll();
      clearInterval(poll);
      S.urls.forEach((u) => URL.revokeObjectURL(u));
      [S.visual, S.sound, S.videoSound].forEach((x) => { if (x && typeof x.url === "string" && x.url.startsWith("blob:")) URL.revokeObjectURL(x.url); });
      host.remove();
      mount(true);
    }
    restartBtn.addEventListener("click", () => { confirmBox.style.display = ""; restartBtn.style.display = "none"; confirmNo.focus(); });
    confirmNo.addEventListener("click", () => { confirmBox.style.display = "none"; refresh(); });
    confirmYes.addEventListener("click", startOver);
    anotherBtn.addEventListener("click", startOver);
    window.addEventListener("message", (e) => { if (!host.isConnected) return; if (e.source === window && e.data && e.data.creadorStickers === "toggle") toggle(); });
    Creador.toggle = toggle;
    syncLayerUI();
    refresh();
    if (openNow === true) open();
  }

  Creador.mount = mount;
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount, { once: true });
})();
