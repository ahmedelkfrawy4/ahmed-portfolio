import { html, render, useState, useEffect, useMemo, useRef } from "./vendor/preact-htm.js";
import * as gh from "./github.js";

/* ═════════════════════════ Icons ═════════════════════════ */
const P = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 20h16"/>',
  trash: '<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.1 3.9M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 4.4-1"/>',
  logout: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  dots: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  save: '<path d="M5 3h11l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',
  sort: '<path d="M7 4v16M4 7l3-3 3 3M17 20V4M14 17l3 3 3-3"/>',
};
const Icon = ({ n, s = 18 }) =>
  html`<svg width=${s} height=${s} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" dangerouslySetInnerHTML=${{ __html: P[n] }}></svg>`;

/* ═════════════════════════ Helpers ═════════════════════════ */
const clone = (o) => JSON.parse(JSON.stringify(o ?? null));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function setIn(obj, path, value) {
  const keys = Array.isArray(path) ? path : String(path).split(".");
  const out = Array.isArray(obj) ? [...obj] : { ...(obj ?? {}) };
  let cur = out;
  keys.forEach((k, i) => {
    if (i === keys.length - 1) cur[k] = value;
    else {
      const next = cur[k];
      cur[k] = Array.isArray(next) ? [...next] : { ...(next ?? {}) };
      cur = cur[k];
    }
  });
  return out;
}
const getIn = (obj, path) => (Array.isArray(path) ? path : String(path).split(".")).reduce((o, k) => (o == null ? o : o[k]), obj);
const slugify = (s) => String(s || "").split(" — ")[0].toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
const pad = (n) => String(n).padStart(2, "0");
function relTime(date) {
  if (!date) return "never";
  const s = (Date.now() - new Date(date).getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  if (s < 86400 * 7) return `${Math.floor(s / 86400)} d ago`;
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}
const shortDate = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const cleanMsg = (m) => m.replace(/\[(skip ci|ci skip|skip netlify)\]\s*/gi, "").replace(/^Dashboard( \d+\/\d+)?:\s*/i, "").trim();
const kindOf = (c) => (!c.skipped ? "pub" : /upload/i.test(c.message) ? "upload" : "save");
const STATUS = { live: "Live", "case-study": "Case study", internal: "Internal", hidden: "Hidden" };
const statusOf = (p) => (p.hidden ? "hidden" : p.status || "case-study");
function billingStart() {
  const d = new Date();
  const s = new Date(d.getFullYear(), d.getMonth(), 18);
  if (d.getDate() < 18) s.setMonth(s.getMonth() - 1);
  return s;
}
const firstLine = (s) => String(s || "").split(" — ")[0];

const CHECKS = [
  ["cover", "Cover image", (p) => !!p.hero?.image],
  ["tagline", "One-line summary", (p) => !!p.tagline?.trim()],
  ["overview", "Overview", (p) => !!p.overview?.trim()],
  ["problem", "Problem", (p) => !!p.problem?.trim()],
  ["solution", "Solution", (p) => !!p.solution?.trim()],
  ["role", "Your role", (p) => !!(p.role?.trim() || p.roleTitle?.trim())],
  ["team", "Team", (p) => !!p.team?.trim()],
  ["process", "Process steps", (p) => (p.process || []).filter(Boolean).length > 0],
  ["outcomes", "Outcomes", (p) => (p.outcomes || []).filter(Boolean).length > 0],
  ["decisions", "Key decisions", (p) => (p.decisions || []).length > 0],
  ["screens", "Screens", (p) => (p.mockups || []).some((m) => m.image)],
  ["story", "Problem & solution cards", (p) => !!((p.story?.issues || []).length || (p.story?.callouts || []).length)],
];
const checklist = (p) => CHECKS.map(([key, label, fn]) => ({ key, label, ok: fn(p) }));
const score = (p) => checklist(p).filter((c) => c.ok).length;

const localPreviews = {};
const preview = (path) => localPreviews[path] || gh.rawUrl(path);

let dirtyFlag = false;
const setDirty = (v) => { dirtyFlag = v; };
window.addEventListener("beforeunload", (e) => { if (dirtyFlag) { e.preventDefault(); e.returnValue = ""; } });

/* ═════════════════════════ Router ═════════════════════════ */
const parse = () => (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean);
function useRoute() {
  const [r, setR] = useState(parse());
  useEffect(() => {
    let last = location.hash;
    const on = () => {
      if (dirtyFlag && !confirm("You have unsaved changes. Leave without saving?")) {
        history.replaceState(null, "", last);
        return;
      }
      dirtyFlag = false;
      last = location.hash;
      setR(parse());
      document.querySelector(".main")?.scrollTo?.(0, 0);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return r;
}
const go = (path) => { location.hash = "#/" + path; };

/* ═════════════════════════ Small UI ═════════════════════════ */
function Field({ label, hint, full, children }) {
  return html`<div class=${"field" + (full ? " full" : "")}>
    ${label && html`<label>${label}</label>`}${children}${hint && html`<span class="hint">${hint}</span>`}
  </div>`;
}
const Text = ({ value, onInput, placeholder, readonly, type = "text" }) =>
  html`<input class="input" type=${type} value=${value ?? ""} placeholder=${placeholder || ""} readonly=${readonly} onInput=${(e) => onInput?.(e.target.value)} />`;
const Area = ({ value, onInput, placeholder, rows = 4 }) =>
  html`<textarea class="textarea" rows=${rows} placeholder=${placeholder || ""} value=${value ?? ""} onInput=${(e) => onInput(e.target.value)}></textarea>`;
const Sel = ({ value, onChange, options }) =>
  html`<select class="select" value=${value} onChange=${(e) => onChange(e.target.value)}>
    ${options.map((o) => html`<option value=${o.value} selected=${o.value === value}>${o.label}</option>`)}
  </select>`;
const Toggle = ({ checked, onChange, label }) =>
  html`<label class="toggle"><input type="checkbox" checked=${!!checked} onChange=${(e) => onChange(e.target.checked)} /><span class="sw"></span>${label}</label>`;

function Tags({ value = [], onChange, placeholder = "Type and press Enter" }) {
  const [t, setT] = useState("");
  const add = () => { const v = t.trim(); if (v) { onChange([...(value || []), v]); setT(""); } };
  return html`<div class="tags">
    ${(value || []).map((v, i) => html`<span class="tag">${v}<button type="button" title="Remove" onClick=${() => onChange(value.filter((_, j) => j !== i))}><${Icon} n="x" s=${13} /></button></span>`)}
    <input value=${t} placeholder=${placeholder} onInput=${(e) => setT(e.target.value)}
      onKeyDown=${(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); } else if (e.key === "Backspace" && !t && value?.length) onChange(value.slice(0, -1)); }}
      onBlur=${add} />
  </div>`;
}

const move = (arr, i, d) => { const a = [...arr]; const j = i + d; if (j < 0 || j >= a.length) return a; [a[i], a[j]] = [a[j], a[i]]; return a; };

function RowTools({ i, n, onMove, onRemove }) {
  return html`<div class="row-tools">
    <button type="button" class="btn-ghost" title="Move up" disabled=${i === 0} onClick=${() => onMove(i, -1)}><${Icon} n="up" s=${16} /></button>
    <button type="button" class="btn-ghost" title="Move down" disabled=${i === n - 1} onClick=${() => onMove(i, 1)}><${Icon} n="down" s=${16} /></button>
    <button type="button" class="btn-ghost" title="Remove" onClick=${() => onRemove(i)}><${Icon} n="trash" s=${16} /></button>
  </div>`;
}

function StrList({ value = [], onChange, placeholder, multiline, addLabel = "Add", max }) {
  const items = value || [];
  return html`<div class="list">
    ${items.map((v, i) => html`<div class="list-row">
      <span class="num">${pad(i + 1)}</span>
      ${multiline
        ? html`<textarea class="textarea" rows="2" style="min-height:60px" value=${v} placeholder=${placeholder} onInput=${(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))}></textarea>`
        : html`<input class="input" value=${v} placeholder=${placeholder} onInput=${(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))} />`}
      <${RowTools} i=${i} n=${items.length} onMove=${(a, d) => onChange(move(items, a, d))} onRemove=${(a) => onChange(items.filter((_, j) => j !== a))} />
    </div>`)}
    ${(!max || items.length < max) && html`<button type="button" class="btn small add-row" onClick=${() => onChange([...items, ""])}><${Icon} n="plus" s=${15} /> ${addLabel}</button>`}
  </div>`;
}

function ObjList({ value = [], onChange, newItem, title, sub, renderItem, addLabel = "Add", max, startOpen }) {
  const items = value || [];
  const [open, setOpen] = useState(startOpen ? 0 : -1);
  const setItem = (i, key, v) => onChange((cur) => (cur || []).map((x, j) => (j === i ? setIn(x, key, v) : x)));
  return html`<div class="list">
    ${items.map((it, i) => html`<div class="item-card">
      <div class="item-head" onClick=${() => setOpen(open === i ? -1 : i)}>
        <span class="muted" style="font-weight:700;font-size:12px">${pad(i + 1)}</span>
        <span class="t">${title(it, i) || html`<span class="muted">Untitled</span>`}${sub && sub(it) && html`<small>${sub(it)}</small>`}</span>
        <span onClick=${(e) => e.stopPropagation()}><${RowTools} i=${i} n=${items.length} onMove=${(a, d) => { onChange(move(items, a, d)); setOpen(-1); }} onRemove=${(a) => { onChange(items.filter((_, j) => j !== a)); setOpen(-1); }} /></span>
        <span class="btn-ghost"><${Icon} n=${open === i ? "up" : "down"} s=${16} /></span>
      </div>
      ${open === i && html`<div class="item-body">${renderItem(it, (key, v) => setItem(i, key, v), i)}</div>`}
    </div>`)}
    ${(!max || items.length < max) && html`<button type="button" class="btn small add-row" onClick=${() => { onChange([...items, clone(newItem)]); setOpen(items.length); }}><${Icon} n="plus" s=${15} /> ${addLabel}</button>`}
  </div>`;
}

const readAs = (file, how) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r[how](file); });
const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

/** Big images are resized to 2400px wide and saved as JPEG so the site stays fast. */
async function prepareImage(file) {
  const url = URL.createObjectURL(file);
  const img = await loadImg(url);
  const w = img.naturalWidth, h = img.naturalHeight;
  let ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace("jpeg", "jpg");
  let base64;
  const raster = /^image\/(png|jpe?g|webp)$/.test(file.type);
  if (raster && (file.size > 1.5e6 || w > 2400)) {
    const scale = Math.min(1, 2400 / w);
    const c = document.createElement("canvas");
    c.width = Math.round(w * scale); c.height = Math.round(h * scale);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.86));
    base64 = gh.bufferToBase64(await blob.arrayBuffer());
    ext = "jpg";
  } else {
    base64 = gh.bufferToBase64(await readAs(file, "readAsArrayBuffer"));
  }
  return { base64, ext, w, h, url };
}
const safeName = (name) => slugify(name.replace(/\.[^.]+$/, "")) || "file";

function ImageField({ value, onChange, folder = "misc", onSize, notify, label = "Upload image" }) {
  const [busy, setBusy] = useState(false);
  const ref = useRef();
  const pick = async (e) => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    if (f.type === "image/svg+xml" || /\.svg$/i.test(f.name)) return notify("SVG files aren't allowed (they can carry scripts). Please use JPG, PNG, WebP or GIF.", "error");
    if (!/^image\/(png|jpe?g|webp|gif)$/.test(f.type)) return notify("Please choose a JPG, PNG, WebP or GIF image.", "error");
    if (f.size > 25e6) return notify("That image is over 25 MB. Please export a smaller one.", "error");
    setBusy(true);
    try {
      const { base64, ext, w, h, url } = await prepareImage(f);
      const path = `public/uploads/${folder}/${Date.now().toString(36)}-${safeName(f.name)}.${ext}`;
      const site = await gh.uploadFile(path, base64, `upload ${f.name}`);
      localPreviews[site] = url;
      onChange(site);
      onSize?.(`${w} / ${h}`);
      notify("Image uploaded. Save to keep it.");
    } catch (err) { notify(err.message, "error"); }
    setBusy(false);
  };
  return html`<div class="image-field">
    <div class="image-box">
      ${value ? html`<img src=${preview(value)} alt="" />` : html`<div class="empty"><${Icon} n="image" s=${26} />No image yet</div>`}
      ${busy && html`<div class="uploading"><div style="display:grid;gap:8px;place-items:center"><div class="spin"></div>Uploading…</div></div>`}
    </div>
    <div class="image-actions">
      <input ref=${ref} type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden onChange=${pick} />
      <button type="button" class="btn small" disabled=${busy} onClick=${() => ref.current.click()}><${Icon} n="upload" s=${15} /> ${value ? "Replace" : label}</button>
      ${value && html`<button type="button" class="btn small" onClick=${() => onChange("")}>Remove</button>`}
      ${value && html`<code title=${value}>${value}</code>`}
    </div>
  </div>`;
}

function FileField({ value, onChange, folder = "files", accept = "application/pdf", notify }) {
  const [busy, setBusy] = useState(false);
  const ref = useRef();
  const pick = async (e) => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    if (accept === "application/pdf" && f.type !== "application/pdf") return notify("Please choose a PDF file.", "error");
    if (f.size > 20e6) return notify("That file is over 20 MB.", "error");
    setBusy(true);
    try {
      const base64 = gh.bufferToBase64(await readAs(f, "readAsArrayBuffer"));
      const ext = f.name.split(".").pop().toLowerCase();
      const site = await gh.uploadFile(`public/uploads/${folder}/${safeName(f.name)}.${ext}`, base64, `upload ${f.name}`);
      onChange(site);
      notify("File uploaded. Save to keep it.");
    } catch (err) { notify(err.message, "error"); }
    setBusy(false);
  };
  return html`<div class="image-actions" style="gap:10px">
    <input ref=${ref} type="file" accept=${accept} hidden onChange=${pick} />
    <div class="pill" style="height:40px;flex:1;min-width:0"><${Icon} n="file" s=${16} /><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${value || "No file"}</span></div>
    ${value && html`<a class="btn" href=${gh.rawUrl(value)} target="_blank" rel="noopener">Open</a>`}
    <button type="button" class="btn dark" disabled=${busy} onClick=${() => ref.current.click()}>${busy ? html`<div class="spin" style="width:16px;height:16px;border-width:2px"></div> Uploading…` : html`<${Icon} n="upload" s=${15} /> Upload new`}</button>
  </div>`;
}

function Color({ label, value, onChange }) {
  const v = /^#[0-9a-f]{6}$/i.test(value || "") ? value : "#141414";
  return html`<div class="color">${label}<label><input type="color" value=${v} onInput=${(e) => onChange(e.target.value.toUpperCase())} /><code>${(value || "default").toUpperCase()}</code></label></div>`;
}

function Card({ title, sub, action, children, class: cls = "" }) {
  return html`<section class=${"card " + cls}>
    ${(title || action) && html`<div class="card-head"><div>${title && html`<h3>${title}</h3>`}${sub && html`<p>${sub}</p>`}</div>${action}</div>`}
    ${children}
  </section>`;
}

/* ═════════════════════════ Dashboard ═════════════════════════ */
function ActivityChart({ commits }) {
  const [range, setRange] = useState(7);
  const [hover, setHover] = useState(-1);
  const days = useMemo(() => {
    const out = [];
    const today = new Date(); today.setHours(0, 0, 0, 0);
    for (let i = range - 1; i >= 0; i--) {
      const d = new Date(today); d.setDate(d.getDate() - i);
      const e = new Date(d); e.setDate(e.getDate() + 1);
      const day = commits.filter((c) => { const t = new Date(c.date); return t >= d && t < e; });
      out.push({ d, pub: day.filter((c) => kindOf(c) === "pub").length, save: day.filter((c) => kindOf(c) === "save").length, upload: day.filter((c) => kindOf(c) === "upload").length, today: i === 0 });
    }
    return out;
  }, [commits, range]);
  const total = days.reduce((a, x) => a + x.pub + x.save + x.upload, 0);
  const max = Math.max(4, ...days.map((x) => x.pub + x.save + x.upload));
  const top = Math.ceil(max / 4) * 4;
  const lbl = (d) => range === 7 ? d.toLocaleDateString("en-GB", { weekday: "short" }) : (d.getDate() % 5 === 0 || range <= 14 ? d.getDate() : "");
  return html`<div class="chart-main">
    <div class="chart-top">
      <div><div class="big">${total} <span style="font-size:18px;font-weight:600;color:var(--muted)">changes</span></div><div class="sub-label">Activity overview · last ${range} days</div></div>
      <div class="seg">${[7, 14, 30].map((r) => html`<button class=${range === r ? "on" : ""} onClick=${() => setRange(r)}>${r}d</button>`)}</div>
    </div>
    <div class="legend"><span><i class="hatch-yellow"></i>Saved</span><span><i class="hatch-green"></i>Published</span><span><i class="hatch-orange"></i>Uploads</span></div>
    <div class="chart">
      <div class="y">${[top, top * 0.75, top / 2, top / 4, 0].map((v) => html`<span>${Math.round(v)}</span>`)}</div>
      <div class="plot" style=${`grid-template-columns:repeat(${range},1fr);gap:${range > 14 ? 4 : 10}px`}>
        ${[0, 0.25, 0.5, 0.75].map((f) => html`<div class="grid-line" style=${`top:${f * 100}%;bottom:auto`}></div>`)}
        ${days.map((x, i) => {
          const h = (n) => `${(n / top) * 100}%`;
          return html`<div class=${"bar-col" + (x.today ? " today" : "")} onMouseEnter=${() => setHover(i)} onMouseLeave=${() => setHover(-1)}>
            <div class="track" style="bottom:0"></div>
            <div class="stack" style=${`height:${h(x.pub + x.save + x.upload)}`}>
              ${x.save > 0 && html`<div class="seg-bar hatch-yellow" style=${`flex:${x.save}`}></div>`}
              ${x.pub > 0 && html`<div class="seg-bar hatch-green" style=${`flex:${x.pub}`}></div>`}
              ${x.upload > 0 && html`<div class="seg-bar hatch-orange" style=${`flex:${x.upload}`}></div>`}
            </div>
            <span class="day">${lbl(x.d)}</span>
            ${hover === i && html`<div class="tip" style=${`left:50%;top:${100 - ((x.pub + x.save + x.upload) / top) * 100}%`}>
              <div class="t">${x.d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" })}</div>
              <div class="r"><span><i class="hatch-yellow" style="display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:5px"></i>Saved</span><b>${x.save}</b></div>
              <div class="r"><span><i class="hatch-green" style="display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:5px"></i>Published</span><b>${x.pub}</b></div>
              <div class="r"><span><i class="hatch-orange" style="display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:5px"></i>Uploads</span><b>${x.upload}</b></div>
            </div>`}
          </div>`;
        })}
      </div>
    </div>
  </div>`;
}

function Gauge({ pct }) {
  const r = 78, cx = 100, cy = 96, segs = 5, gap = 4;
  const arc = (a0, a1) => {
    const p = (a) => [cx + r * Math.cos(Math.PI - a), cy - r * Math.sin(Math.PI - a)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`;
  };
  const per = Math.PI / segs, gapA = (gap / r);
  const filled = (pct / 100) * Math.PI;
  return html`<svg viewBox="0 0 200 110" width="100%" style="max-width:240px">
    <defs>
      <pattern id="hg" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#B7DB45"/><rect width="3" height="8" fill="#A5CF3A"/></pattern>
      <pattern id="hy" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#F7E85E"/><rect width="3" height="8" fill="#F0DD3E"/></pattern>
    </defs>
    ${Array.from({ length: segs }, (_, i) => {
      const a0 = i * per + gapA / 2, a1 = (i + 1) * per - gapA / 2;
      const on = filled >= (i + 1) * per - 0.001, part = !on && filled > i * per;
      return html`<g>
        <path d=${arc(a0, a1)} stroke="#EFEFEC" stroke-width="30" fill="none" />
        ${(on || part) && html`<path d=${arc(a0, part ? Math.max(a0, filled) : a1)} stroke=${i === 0 ? "url(#hy)" : "url(#hg)"} stroke-width="30" fill="none" />`}
      </g>`;
    })}
  </svg>`;
}

function Dashboard({ data, commits, pending, user, onPublish, publishing }) {
  const all = data.projects.map((f) => f.data);
  const visible = all.filter((p) => !p.hidden);
  const counts = { live: 0, "case-study": 0, internal: 0, hidden: 0 };
  all.forEach((p) => counts[statusOf(p)]++);
  const lastPub = commits.find((c) => !c.skipped);
  const since = billingStart();
  const deploys = commits.filter((c) => !c.skipped && new Date(c.date) >= since).length;
  const credits = deploys * 15;
  const health = visible.length ? Math.round((visible.reduce((a, p) => a + score(p), 0) / (visible.length * CHECKS.length)) * 100) : 0;
  const filledParts = visible.reduce((a, p) => a + score(p), 0);
  const needs = [...visible].sort((a, b) => score(a) - score(b)).slice(0, 4);
  const featured = (data.home.data.featured || []).map((f) => all.find((p) => p.slug === f.project)).filter(Boolean);
  const colors = { live: "hatch-green", "case-study": "hatch-yellow", internal: "hatch-orange", hidden: "hatch-gray" };
  const total = all.length || 1;

  return html`<div class="dash">
    <div class="dash-left">
      <section class="card row-a">
        <${ActivityChart} commits=${commits} />
        <div class="chart-side">
          <div><div class="kpi-label">Projects on the site</div><div class="mid">${visible.length}</div><div class="trend"><${Icon} n="trend" s=${13} /><b>${counts.live}</b> live products</div></div>
          <div><div class="kpi-label">Featured on homepage</div><div class="mid">${featured.length}</div><div class="trend"><${Icon} n="star" s=${13} /> big sliding cards</div></div>
          <div><div class="kpi-label">Waiting to publish</div><div class="mid" style=${pending.length ? "color:#C77D1A" : ""}>${pending.length}</div><div class="trend">${pending.length ? "saved, not live yet" : html`<${Icon} n="check" s=${13} /> everything is live`}</div></div>
        </div>
      </section>

      <div class="row-b">
        <${Card} title="Monthly deploy budget" sub=${`Netlify free plan · ${shortDate(since)} to ${shortDate(new Date(since.getFullYear(), since.getMonth() + 1, 17))}`}
          action=${html`<a class="btn-ghost" href="https://app.netlify.com/teams/ahmedelkfrawy4/billing/usage" target="_blank" rel="noopener" title="Open Netlify usage"><${Icon} n="external" s=${16} /></a>`}>
          <div class="bar"><div class="hatch-green" style=${`width:${Math.min(100, (credits / 300) * 100)}%`}></div></div>
          <div class="bar-labels"><span>about <b>${credits}</b> credits used · ${deploys} deploy${deploys === 1 ? "" : "s"}</span><span>300</span></div>
        <//>
        <${Card} class="tips-card" title="Save freely, publish once">
          <p>Every Save is a free draft. Publish Changes puts all of them live in one deploy (15 credits).</p>
          ${pending.length
            ? html`<button class="link" onClick=${onPublish} disabled=${publishing}>Publish ${pending.length} change${pending.length === 1 ? "" : "s"} now <${Icon} n="right" s=${15} /></button>`
            : html`<a class="link" href=${gh.SITE} target="_blank" rel="noopener">Open the live site <${Icon} n="right" s=${15} /></a>`}
          <div class="blocks">${["", "", "", "y", "", "", "y", "g", "", "o", "g", "g", "o", "y", "g", "g"].map((c) => html`<span class=${c === "g" ? "hatch-green" : c === "y" ? "hatch-yellow" : c === "o" ? "hatch-orange" : ""} style=${c ? "" : "visibility:hidden"}></span>`)}</div>
        <//>
      </div>

      <div class="row-c">
        <${Card} title="Projects by status" sub="All projects" action=${html`<span class="pill">${all.length} total</span>`}>
          <div class="mid">${counts.live} live</div>
          <div class="segbar">${Object.entries(counts).filter(([, n]) => n).map(([k, n]) => html`<span class=${colors[k]} style=${`flex:${n}`} title=${`${STATUS[k]}: ${n}`}></span>`)}</div>
          <ul class="status-list">${Object.entries(counts).map(([k, n]) => html`<li><i class=${colors[k]}></i><span>${STATUS[k]}</span><span>${n} · ${Math.round((n / total) * 100)}%</span></li>`)}</ul>
        <//>
        <${Card} title="Content health" sub="Case-study checklist" action=${html`<span class="pill">${visible.length} projects</span>`}>
          <div class="mid">${filledParts} <span style="font-size:15px;color:var(--muted);font-weight:600">/ ${visible.length * CHECKS.length} parts</span></div>
          <div class="gauge"><${Gauge} pct=${health} /><div class="val"><b>${health}%</b><span>complete</span></div></div>
          <p class="muted" style="font-size:12px;margin:8px 0 0">12 checks per project: cover, screens, decisions, team, story and more.</p>
        <//>
        <${Card} title="Needs attention" sub="Least complete case studies" action=${html`<button class="btn small" title="Add project" onClick=${() => go("projects/new")}><${Icon} n="plus" s=${14} /> Add</button>`}>
          ${needs.map((p) => {
            const miss = checklist(p).filter((c) => !c.ok).map((c) => c.label.toLowerCase());
            const s = score(p);
            return html`<div class="goal" style="cursor:pointer" onClick=${() => go("projects/" + p.slug)}>
              ${p.hero?.image ? html`<img class="thumb" src=${preview(p.hero.image)} alt="" />` : html`<div class="thumb"></div>`}
              <div>
                <div class="top">${firstLine(p.name)}<span>${s}/${CHECKS.length}</span></div>
                <div class="bar thin"><div class=${s / CHECKS.length > 0.8 ? "hatch-green" : "hatch-orange"} style=${`width:${(s / CHECKS.length) * 100}%`}></div></div>
                <small>${miss.length ? "Missing: " + miss.slice(0, 3).join(", ") + (miss.length > 3 ? "…" : "") : "Complete"}</small>
              </div>
            </div>`;
          })}
        <//>
      </div>
    </div>

    <div class="dash-right">
      <${Card} title="Live site" sub="Quick actions" action=${html`<a class="btn small" href=${gh.SITE} target="_blank" rel="noopener"><${Icon} n="external" s=${14} /> Visit</a>`}>
        <div class="site-cards">
          <div class="site-card back"><div class="lbl" style="padding-left:4px">Drafts</div></div>
          <div class="site-card">
            <div class="lbl">Portfolio</div><div class="brand">ELK.</div><div class="chip-gold"></div>
            <div class="num">ahmedelkfrawy.com</div>
            <div class="foot"><span>Published ${relTime(lastPub?.date)}</span><span>${pending.length ? `${pending.length} waiting` : "Up to date"}</span></div>
          </div>
        </div>
        <div class="quick">
          <button onClick=${() => go("projects/new")}><div class="q-ico"><${Icon} n="plus" /></div>Project</button>
          <button onClick=${() => go("homepage")}><div class="q-ico"><${Icon} n="home" /></div>Hero</button>
          <button onClick=${() => go("contact")}><div class="q-ico"><${Icon} n="file" /></div>CV</button>
          <button onClick=${() => go("experience")}><div class="q-ico"><${Icon} n="briefcase" /></div>Jobs</button>
          <button onClick=${onPublish} disabled=${!pending.length || publishing}><div class="q-ico" style=${pending.length ? "background:var(--ink);color:var(--lime);border-color:var(--ink)" : ""}><${Icon} n="rocket" /></div>Publish</button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin:18px 0 10px"><b style="font-size:13px;font-weight:600">Featured projects</b><button class="btn-ghost" title="Edit featured" onClick=${() => go("homepage")}><${Icon} n="dots" /></button></div>
        <div class="faces">${featured.map((p) => html`<button class="face" onClick=${() => go("projects/" + p.slug)}>${p.hero?.image ? html`<img src=${preview(p.hero.image)} alt="" />` : html`<div class="ph"></div>`}<span>${firstLine(p.name)}</span></button>`)}
          <button class="face" onClick=${() => go("homepage")}><div class="ph" style="display:grid;place-items:center"><${Icon} n="plus" /></div><span>Edit</span></button></div>
      <//>
      <${Card} title="Recent activity" action=${html`<span class="pill"><${Icon} n="clock" s=${13} /> ${commits.length ? relTime(commits[0].date) : "—"}</span>`}>
        <div class="history">
          <div class="h-head"><span>Change</span><span>Status</span></div>
          ${commits.slice(0, 8).map((c) => {
            const pendingSha = pending.some((p) => p.sha === c.sha);
            return html`<div class="h-row">
              <div class=${"ic " + (c.skipped ? "save" : "pub")}><${Icon} n=${c.skipped ? (kindOf(c) === "upload" ? "upload" : "save") : "rocket"} s=${15} /></div>
              <div style="min-width:0"><div class="msg" title=${cleanMsg(c.message)}>${cleanMsg(c.message)}</div><div class="when">${relTime(c.date)}</div></div>
              <div class=${"st " + (pendingSha ? "draft" : "live")}><b>${c.skipped ? (pendingSha ? "Draft" : "Live") : "Published"}</b>${pendingSha ? "not live" : "on site"}</div>
            </div>`;
          })}
          ${!commits.length && html`<div class="empty-state">No changes yet.</div>`}
        </div>
      <//>
    </div>
  </div>`;
}

/* ═════════════════════════ Projects list ═════════════════════════ */
function ProjectsPage({ data, query }) {
  const [filter, setFilter] = useState("all");
  const all = data.projects.map((f) => f.data).sort((a, b) => (Number(a.n) || 999) - (Number(b.n) || 999));
  const q = (query || "").toLowerCase();
  const list = all.filter((p) => (filter === "all" || statusOf(p) === filter) && (!q || `${p.name} ${p.client} ${p.sector}`.toLowerCase().includes(q)));
  const n = (k) => all.filter((p) => k === "all" || statusOf(p) === k).length;
  return html`<div>
    <div class="page-head">
      <div><h1>Projects</h1><p>${all.length} case studies. Click one to edit it.</p></div>
      <div class="head-actions"><button class="btn dark" onClick=${() => go("projects/new")}><${Icon} n="plus" s=${16} /> New project</button></div>
    </div>
    <div class="filters">${["all", "live", "case-study", "internal", "hidden"].map((k) => html`<button class=${filter === k ? "on" : ""} onClick=${() => setFilter(k)}>${k === "all" ? "All" : STATUS[k]}<span>${n(k)}</span></button>`)}</div>
    ${q && html`<p class="muted" style="margin:-4px 0 12px">Showing results for “${query}”</p>`}
    <div class="p-grid">
      ${list.map((p) => {
        const s = score(p);
        return html`<a class="card p-card" href=${"#/projects/" + p.slug}>
          <div class="cover">${p.hero?.image ? html`<img src=${preview(p.hero.image)} alt="" loading="lazy" />` : html`<div style="height:100%;display:grid;place-items:center;color:var(--muted-2)"><${Icon} n="image" s=${30} /></div>`}
            <span class="n">${pad(p.n || "")}</span>${p.hidden && html`<span class="hidden-tag">Hidden</span>`}</div>
          <div class="body">
            <h3>${p.name}</h3>
            <div class="meta"><span>${p.sector || "No sector"}</span><span class=${"status " + statusOf(p)}>${STATUS[statusOf(p)]}</span></div>
            <div class="bar thin"><div class=${s / CHECKS.length > 0.8 ? "hatch-green" : "hatch-orange"} style=${`width:${(s / CHECKS.length) * 100}%`}></div></div>
            <div class="meta"><span>${s}/${CHECKS.length} parts filled</span><span style="display:flex;align-items:center;gap:4px;color:var(--ink);font-weight:600">Edit <${Icon} n="right" s=${14} /></span></div>
          </div>
        </a>`;
      })}
      <a class="card p-card new" href="#/projects/new"><div class="plus"><${Icon} n="plus" s=${22} /></div>Add a new project</a>
    </div>
  </div>`;
}

/* ═════════════════════════ Editor scaffolding ═════════════════════════ */
function useDraft(initial) {
  const [base, setBase] = useState(() => clone(initial));
  const [draft, setDraft] = useState(() => clone(initial));
  const dirty = !same(base, draft);
  useEffect(() => { setDirty(dirty); }, [dirty]);
  useEffect(() => () => setDirty(false), []);
  const set = (path, v) => setDraft((d) => setIn(d, path, typeof v === "function" ? v(getIn(d, path)) : v));
  return { draft, setDraft, set, dirty, reset: () => setDraft(clone(base)), commit: (v) => { setBase(clone(v)); setDraft(clone(v)); } };
}

function SaveBar({ dirty, saving, onSave, onReset }) {
  if (!dirty) return null;
  return html`<div class="savebar"><span>You have unsaved changes.</span><div style="display:flex;gap:8px">
    <button class="btn small" style="background:#2A2A28;color:#fff" onClick=${onReset} disabled=${saving}>Discard</button>
    <button class="btn small lime" onClick=${onSave} disabled=${saving}>${saving ? "Saving…" : html`<${Icon} n="save" s=${15} /> Save draft`}</button>
  </div></div>`;
}

const Head = ({ crumbs, title, sub, children }) => html`<div class="page-head">
  <div>${crumbs && html`<div class="crumbs">${crumbs}</div>`}<h1>${title}</h1>${sub && html`<p>${sub}</p>`}</div>
  <div class="head-actions">${children}</div>
</div>`;

function FormatHelp() {
  return html`<${Card} title="Text formatting" class="help">
    <p><code>*words*</code> → <span class="lime-txt">lime words</span></p>
    <p><code>**words**</code> → <b>bold words</b></p>
    <p><code>_words_</code> → handwritten style</p>
    <p class="muted" style="margin:0">Press Enter in a text box for a new line.</p>
  <//>`;
}

/* ═════════════════════════ Project editor ═════════════════════════ */
const blankProject = (n) => ({
  slug: "", hidden: false, n: pad(n), name: "", client: "", sector: "", year: String(new Date().getFullYear()), status: "case-study",
  services: [], tagline: "", roleTitle: "", role: "", team: "", platforms: "",
  overview: "", problem: "", solution: "", process: [], outcomes: [], outcomeNote: "", decisions: [], liveLinks: [], links: [],
  hero: { bg: "#141414", fg: "#F2F2EE", accent: "#D4FF3A", image: "", imageAspect: "16 / 9" },
  mockups: [], artifacts: [],
  story: { highlight: "", seeAlso: { before: "", label: "", href: "" }, problemTitle: [], problemNote: "", issues: [], solutionTitle: [], callouts: [], solutionImage: { src: "", type: "browser", label: "" }, screensTitle: [] },
});

function ProjectEditor({ file, data, isNew, onSaved, onDeleted, notify, confirm }) {
  const nextN = Math.max(0, ...data.projects.map((f) => Number(f.data.n) || 0)) + 1;
  const { draft: p, set, dirty, reset, commit } = useDraft(isNew ? blankProject(nextN) : file.data);
  const [saving, setSaving] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const folder = p.slug || slugify(p.name) || "new";

  useEffect(() => { if (isNew && !slugTouched) set("slug", slugify(p.name)); }, [p.name]);

  const save = async () => {
    if (!p.name?.trim()) return notify("Give the project a name first.", "error");
    if (!/^[a-z0-9-]+$/.test(p.slug || "")) return notify("The page address can only use lowercase letters, numbers and dashes.", "error");
    if (isNew && data.projects.some((f) => f.data.slug === p.slug)) return notify("Another project already uses that page address.", "error");
    setSaving(true);
    try {
      const path = isNew ? `content/projects/${p.slug}.json` : file.path;
      const saved = await gh.writeJson(path, p, `${isNew ? "add" : "update"} project “${firstLine(p.name)}”`, isNew ? undefined : file.sha);
      commit(p); setDirty(false);
      onSaved(saved, isNew);
      notify(isNew ? "Project created as a draft. Publish to put it on the site." : "Saved as a draft. Publish when you're ready.");
      if (isNew) go("projects/" + p.slug);
    } catch (e) { notify(e.message, "error"); }
    setSaving(false);
  };
  const del = async () => {
    if (!(await confirm({ title: `Delete “${firstLine(p.name)}”?`, body: "The project file is removed. It disappears from the site the next time you publish. To keep it but take it off the site, use “Hide from the site” instead.", ok: "Delete project", danger: true }))) return;
    try { await gh.deleteFile(file.path, `delete project “${firstLine(p.name)}”`, file.sha); setDirty(false); onDeleted(file.path); notify("Project deleted. Publish to update the site."); go("projects"); }
    catch (e) { notify(e.message, "error"); }
  };
  const checks = checklist(p);
  const story = p.story || {};

  return html`<div>
    <${Head} crumbs=${html`<a href="#/projects">Projects</a> / ${isNew ? "New" : firstLine(p.name)}`} title=${isNew ? "New project" : firstLine(file.data.name)} sub=${isNew ? "Fill in what you have. You can save and come back any time." : `ahmedelkfrawy.com/projects/${p.slug}`}>
      ${!isNew && html`<a class="btn" href=${`${gh.SITE}/projects/${p.slug}`} target="_blank" rel="noopener"><${Icon} n="external" s=${15} /> View page</a>`}
      ${!isNew && html`<button class="btn danger" onClick=${del}><${Icon} n="trash" s=${15} /> Delete</button>`}
      <button class="btn dark" onClick=${save} disabled=${saving || (!dirty && !isNew)}><${Icon} n="save" s=${15} /> ${saving ? "Saving…" : "Save draft"}</button>
    <//>
    <div class="editor">
      <div class="col">
        <${Card} title="Basics">
          <div class="form-grid">
            <${Field} label="Project name" hint="Add a subtitle after a long dash, e.g. Fittra Clinic — clinic website" full><${Text} value=${p.name} onInput=${(v) => set("name", v)} placeholder="Project name" /><//>
            <${Field} label="Page address" hint=${isNew ? "Lowercase, numbers and dashes. Can't be changed later." : "Fixed after creation, so links keep working."}>
              <${Text} value=${p.slug} readonly=${!isNew} onInput=${(v) => { setSlugTouched(true); set("slug", slugify(v)); }} />
            <//>
            <${Field} label="Number" hint="Sets the order on the site: 01, 02, 03…"><${Text} value=${p.n} onInput=${(v) => set("n", v.replace(/[^0-9]/g, "").slice(0, 3))} /><//>
            <${Field} label="Client"><${Text} value=${p.client} onInput=${(v) => set("client", v)} /><//>
            <${Field} label="Sector" hint="e.g. Fintech · Payments"><${Text} value=${p.sector} onInput=${(v) => set("sector", v)} /><//>
            <${Field} label="Year" hint="e.g. 2025 — present"><${Text} value=${p.year} onInput=${(v) => set("year", v)} /><//>
            <${Field} label="Status"><${Sel} value=${p.status} onChange=${(v) => set("status", v)} options=${[{ value: "live", label: "● Live (public product)" }, { value: "case-study", label: "Case study" }, { value: "internal", label: "Internal" }]} /><//>
            <${Field} label="Services" full><${Tags} value=${p.services} onChange=${(v) => set("services", v)} placeholder="e.g. UI/UX Design, then Enter" /><//>
            <${Field} label="One-line summary" full><${Area} rows=${2} value=${p.tagline} onInput=${(v) => set("tagline", v)} /><//>
          </div>
        <//>
        <${Card} title="Your role">
          <div class="form-grid">
            <${Field} label="Role title" hint="Short, for the TL;DR box"><${Text} value=${p.roleTitle} onInput=${(v) => set("roleTitle", v)} /><//>
            <${Field} label="Platforms" hint="e.g. Web + mobile"><${Text} value=${p.platforms} onInput=${(v) => set("platforms", v)} /><//>
            <${Field} label="Team" hint="e.g. 1 designer, 1 PM, 3 developers (hidden while empty)" full><${Text} value=${p.team} onInput=${(v) => set("team", v)} /><//>
            <${Field} label="What you owned" full><${Area} rows=${3} value=${p.role} onInput=${(v) => set("role", v)} /><//>
          </div>
        <//>
        <${Card} title="The story" sub="The three main paragraphs of the case study">
          <div class="form-grid">
            <${Field} label="Overview" full><${Area} rows=${5} value=${p.overview} onInput=${(v) => set("overview", v)} /><//>
            <${Field} label="Problem" full><${Area} rows=${4} value=${p.problem} onInput=${(v) => set("problem", v)} /><//>
            <${Field} label="Solution" full><${Area} rows=${4} value=${p.solution} onInput=${(v) => set("solution", v)} /><//>
          </div>
        <//>
        <${Card} title="Key decisions" sub="Shown as “We chose X over Y because Z.”">
          <${ObjList} value=${p.decisions} onChange=${(v) => set("decisions", v)} newItem=${{ title: "We chose ", why: "because " }} addLabel="Add decision" title=${(d) => d.title}
            renderItem=${(d, s) => html`<${Field} label="We chose X over Y"><${Text} value=${d.title} onInput=${(v) => s("title", v)} /><//><${Field} label="because Z."><${Text} value=${d.why} onInput=${(v) => s("why", v)} /><//>`} />
        <//>
        <${Card} title="Process steps"><${StrList} value=${p.process} onChange=${(v) => set("process", v)} addLabel="Add step" placeholder="What happened in this step" /><//>
        <${Card} title="Outcomes" sub="Short wins shown big on the lime outcome wall">
          <${StrList} value=${p.outcomes} onChange=${(v) => set("outcomes", v)} addLabel="Add outcome" placeholder="e.g. Live in Arabic" />
          <div style="margin-top:14px"><${Field} label="Line under the outcomes (optional)"><${Text} value=${p.outcomeNote} onInput=${(v) => set("outcomeNote", v)} /><//></div>
        <//>
        <${Card} title="Links" sub="Shown as buttons on the outcome wall">
          <div class="form-grid">
            <div class="full"><div class="field"><label>Live product links</label>
              <${ObjList} value=${p.liveLinks} onChange=${(v) => set("liveLinks", v)} newItem=${{ label: "", href: "https://" }} addLabel="Add live link" title=${(l) => l.label} sub=${(l) => l.href}
                renderItem=${(l, s) => html`<div class="form-grid"><${Field} label="Label"><${Text} value=${l.label} onInput=${(v) => s("label", v)} placeholder="e.g. mtnpayment.com" /><//><${Field} label="Address"><${Text} value=${l.href} onInput=${(v) => s("href", v)} /><//></div>`} /></div></div>
            <div class="full"><div class="field"><label>Other links (e.g. Behance)</label>
              <${ObjList} value=${p.links} onChange=${(v) => set("links", v)} newItem=${{ label: "", href: "https://" }} addLabel="Add link" title=${(l) => l.label} sub=${(l) => l.href}
                renderItem=${(l, s) => html`<div class="form-grid"><${Field} label="Label"><${Text} value=${l.label} onInput=${(v) => s("label", v)} placeholder="e.g. Behance case study" /><//><${Field} label="Address"><${Text} value=${l.href} onInput=${(v) => s("href", v)} /><//></div>`} /></div></div>
          </div>
        <//>
        <${Card} title="Screens" sub="Screenshots for the Screens section. The shape fills in when you upload.">
          <${ObjList} value=${p.mockups} onChange=${(v) => set("mockups", v)} newItem=${{ label: "", type: "browser", image: "", aspect: "" }} addLabel="Add screen" title=${(m) => m.label} sub=${(m) => (m.type === "phone" ? "Phone" : "Desktop")}
            renderItem=${(m, s) => html`<div class="form-grid">
              <${Field} label="Label"><${Text} value=${m.label} onInput=${(v) => s("label", v)} placeholder="e.g. Checkout" /><//>
              <${Field} label="Frame"><${Sel} value=${m.type || "browser"} onChange=${(v) => s("type", v)} options=${[{ value: "browser", label: "Desktop / browser" }, { value: "phone", label: "Phone" }]} /><//>
              <div class="full"><${ImageField} value=${m.image} folder=${folder} notify=${notify} onChange=${(v) => s("image", v)} onSize=${(a) => s("aspect", a)} /></div>
              <${Field} label="Shape (width / height)" hint="Filled in automatically"><${Text} value=${m.aspect} onInput=${(v) => s("aspect", v)} /><//>
            </div>`} />
        <//>
        <${Card} title="Extra artefacts" sub="Flows, diagrams, research boards (optional)">
          <${ObjList} value=${p.artifacts} onChange=${(v) => set("artifacts", v)} newItem=${{ label: "", caption: "", image: "", aspect: "" }} addLabel="Add artefact" title=${(a) => a.label}
            renderItem=${(a, s) => html`<div class="form-grid">
              <${Field} label="Label"><${Text} value=${a.label} onInput=${(v) => s("label", v)} /><//>
              <${Field} label="Caption"><${Text} value=${a.caption} onInput=${(v) => s("caption", v)} /><//>
              <div class="full"><${ImageField} value=${a.image} folder=${folder} notify=${notify} onChange=${(v) => s("image", v)} onSize=${(x) => s("aspect", x)} /></div>
            </div>`} />
        <//>
        <${Card} title="Problem & solution cards" sub="The bold headlines and cards in the Problem and Solution sections. Add at least one issue or callout to show them.">
          <div class="form-grid">
            <${Field} label="Problem headline, line 1"><${Text} value=${story.problemTitle?.[0]} onInput=${(v) => set(["story", "problemTitle"], [v, story.problemTitle?.[1] || ""])} placeholder="e.g. Three people." /><//>
            <${Field} label="Problem headline, line 2 (lime)"><${Text} value=${story.problemTitle?.[1]} onInput=${(v) => set(["story", "problemTitle"], [story.problemTitle?.[0] || "", v])} placeholder="e.g. Three problems." /><//>
            <${Field} label="Problem note" full><${Text} value=${story.problemNote} onInput=${(v) => set(["story", "problemNote"], v)} /><//>
            <div class="full"><div class="field"><label>Issues</label>
              <${ObjList} value=${story.issues} onChange=${(v) => set(["story", "issues"], v)} newItem=${{ who: "", text: "" }} addLabel="Add issue" title=${(x) => x.who}
                renderItem=${(x, s) => html`<${Field} label="Who"><${Text} value=${x.who} onInput=${(v) => s("who", v)} placeholder="e.g. The client" /><//><${Field} label="Their problem"><${Area} rows=${2} value=${x.text} onInput=${(v) => s("text", v)} /><//>`} /></div></div>
            <${Field} label="Solution headline, line 1"><${Text} value=${story.solutionTitle?.[0]} onInput=${(v) => set(["story", "solutionTitle"], [v, story.solutionTitle?.[1] || ""])} /><//>
            <${Field} label="Solution headline, line 2 (lime)"><${Text} value=${story.solutionTitle?.[1]} onInput=${(v) => set(["story", "solutionTitle"], [story.solutionTitle?.[0] || "", v])} /><//>
            <div class="full"><div class="field"><label>Solution callouts</label>
              <${ObjList} value=${story.callouts} onChange=${(v) => set(["story", "callouts"], v)} newItem=${{ title: "", body: "" }} addLabel="Add callout" title=${(x) => x.title}
                renderItem=${(x, s) => html`<${Field} label="Title"><${Text} value=${x.title} onInput=${(v) => s("title", v)} /><//><${Field} label="Text"><${Area} rows=${2} value=${x.body} onInput=${(v) => s("body", v)} /><//>`} /></div></div>
            <div class="full"><div class="field"><label>Screen next to the callouts</label>
              <div class="form-grid">
                <div class="full"><${ImageField} value=${story.solutionImage?.src} folder=${folder} notify=${notify} onChange=${(v) => set(["story", "solutionImage", "src"], v)} /></div>
                <${Field} label="Frame"><${Sel} value=${story.solutionImage?.type || "browser"} onChange=${(v) => set(["story", "solutionImage", "type"], v)} options=${[{ value: "browser", label: "Desktop / browser" }, { value: "phone", label: "Phone" }]} /><//>
                <${Field} label="Tag"><${Text} value=${story.solutionImage?.label} onInput=${(v) => set(["story", "solutionImage", "label"], v)} placeholder="e.g. Arabic RTL" /><//>
              </div></div></div>
            <${Field} label="Screens headline, line 1"><${Text} value=${story.screensTitle?.[0]} onInput=${(v) => set(["story", "screensTitle"], [v, story.screensTitle?.[1] || ""])} placeholder="The" /><//>
            <${Field} label="Screens headline, line 2"><${Text} value=${story.screensTitle?.[1]} onInput=${(v) => set(["story", "screensTitle"], [story.screensTitle?.[0] || "", v])} placeholder="screens." /><//>
            <${Field} label="Words to underline in the overview" hint="Must match words in the overview's first sentence"><${Text} value=${story.highlight} onInput=${(v) => set(["story", "highlight"], v)} /><//>
            <${Field} label="See-also line" hint="Text, then link text, then address">
              <div style="display:grid;gap:6px">
                <${Text} value=${story.seeAlso?.before} onInput=${(v) => set(["story", "seeAlso", "before"], v)} placeholder="For the clinic's website, see" />
                <${Text} value=${story.seeAlso?.label} onInput=${(v) => set(["story", "seeAlso", "label"], v)} placeholder="Fittra Clinic" />
                <${Text} value=${story.seeAlso?.href} onInput=${(v) => set(["story", "seeAlso", "href"], v)} placeholder="/projects/fittra-clinic" />
              </div>
            <//>
          </div>
        <//>
        <${SaveBar} dirty=${dirty} saving=${saving} onSave=${save} onReset=${reset} />
      </div>

      <div class="side">
        <${Card} title="Visibility">
          <div style="display:grid;gap:12px">
            <${Toggle} checked=${!p.hidden} onChange=${(v) => set("hidden", !v)} label=${p.hidden ? "Hidden from the site" : "Shown on the site"} />
            <span class=${"status " + statusOf(p)} style="justify-self:start">${STATUS[statusOf(p)]}</span>
          </div>
        <//>
        <${Card} title="Cover image" sub="Cards and the top of the page">
          <${ImageField} value=${p.hero?.image} folder=${folder} notify=${notify} onChange=${(v) => set(["hero", "image"], v)} onSize=${(a) => set(["hero", "imageAspect"], a)} label="Upload cover" />
          <div style="margin-top:14px" class="colors">
            <${Color} label="Background" value=${p.hero?.bg} onChange=${(v) => set(["hero", "bg"], v)} />
            <${Color} label="Text" value=${p.hero?.fg} onChange=${(v) => set(["hero", "fg"], v)} />
            <${Color} label="Accent" value=${p.hero?.accent} onChange=${(v) => set(["hero", "accent"], v)} />
          </div>
        <//>
        <${Card} title="Checklist" sub=${`${checks.filter((c) => c.ok).length} of ${checks.length} parts filled`}>
          <div class="bar thin" style="margin-bottom:14px"><div class="hatch-green" style=${`width:${(checks.filter((c) => c.ok).length / checks.length) * 100}%`}></div></div>
          <ul class="check-list">${checks.map((c) => html`<li class=${c.ok ? "" : "missing"}><span class=${c.ok ? "ok" : "no"}><${Icon} n=${c.ok ? "check" : "clock"} s=${15} /></span><span>${c.label}</span></li>`)}</ul>
        <//>
      </div>
    </div>
  </div>`;
}

/* ═════════════════════════ Homepage editor ═════════════════════════ */
function HomeEditor({ file, data, onSaved, notify }) {
  const { draft: h, set, dirty, reset, commit } = useDraft(file.data);
  const [saving, setSaving] = useState(false);
  const projects = data.projects.map((f) => f.data).sort((a, b) => (Number(a.n) || 999) - (Number(b.n) || 999));
  const save = async () => {
    setSaving(true);
    try { const s = await gh.writeJson(file.path, h, "update homepage", file.sha); commit(h); setDirty(false); onSaved(s); notify("Homepage saved as a draft. Publish when you're ready."); }
    catch (e) { notify(e.message, "error"); }
    setSaving(false);
  };
  const t = h.hero?.ticket || {};
  return html`<div>
    <${Head} title="Homepage" sub="The hero, the proof ticket, featured work and the About section.">
      <a class="btn" href=${gh.SITE} target="_blank" rel="noopener"><${Icon} n="external" s=${15} /> View homepage</a>
      <button class="btn dark" onClick=${save} disabled=${saving || !dirty}><${Icon} n="save" s=${15} /> ${saving ? "Saving…" : "Save draft"}</button>
    <//>
    <div class="editor">
      <div class="col">
        <${Card} title="Hero" sub="Top of the homepage">
          <div class="form-grid">
            <${Field} label="Status"><${Text} value=${h.hero?.status} onInput=${(v) => set(["hero", "status"], v)} placeholder="Available for work" /><//>
            <${Field} label="Handwritten line"><${Text} value=${h.hero?.marker} onInput=${(v) => set(["hero", "marker"], v)} /><//>
            <${Field} label="Headline" hint="Wrap a word in *stars* to make it lime" full><${Text} value=${h.hero?.headline} onInput=${(v) => set(["hero", "headline"], v)} /><//>
            <${Field} label="Intro paragraph" full><${Area} rows=${4} value=${h.hero?.intro} onInput=${(v) => set(["hero", "intro"], v)} /><//>
            <${Field} label="Note on the photo"><${Area} rows=${2} value=${h.hero?.photoNote} onInput=${(v) => set(["hero", "photoNote"], v)} /><//>
            <div class="field"><label>Badges</label><${StrList} value=${h.hero?.badges} onChange=${(v) => set(["hero", "badges"], v)} multiline addLabel="Add badge" max=${3} /></div>
          </div>
        <//>
        <${Card} title="The proof ticket" sub="The lime ticket on the photo">
          <div class="form-grid">
            <${Field} label="Small label"><${Text} value=${t.label} onInput=${(v) => set(["hero", "ticket", "label"], v)} /><//>
            <div class="field"><label>Big number</label>
              <div style="display:grid;grid-template-columns:60px 1fr 60px;gap:6px">
                <${Text} value=${t.prefix} onInput=${(v) => set(["hero", "ticket", "prefix"], v)} placeholder="+" />
                <${Text} type="number" value=${t.number} onInput=${(v) => set(["hero", "ticket", "number"], Number(v) || 0)} />
                <${Text} value=${t.suffix} onInput=${(v) => set(["hero", "ticket", "suffix"], v)} placeholder="%" />
              </div><span class="hint">Before · number (it counts up) · after</span></div>
            <${Field} label="Caption" full><${Area} rows=${2} value=${t.caption} onInput=${(v) => set(["hero", "ticket", "caption"], v)} /><//>
            <${Field} label="Stat 1"><div style="display:grid;grid-template-columns:90px 1fr;gap:6px"><${Text} value=${t.stat1Value} onInput=${(v) => set(["hero", "ticket", "stat1Value"], v)} /><${Text} value=${t.stat1Label} onInput=${(v) => set(["hero", "ticket", "stat1Label"], v)} /></div><//>
            <${Field} label="Stat 2"><div style="display:grid;grid-template-columns:90px 1fr;gap:6px"><${Text} value=${t.stat2Value} onInput=${(v) => set(["hero", "ticket", "stat2Value"], v)} /><${Text} value=${t.stat2Label} onInput=${(v) => set(["hero", "ticket", "stat2Label"], v)} /></div><//>
            <${Field} label="Footnote" full><${Text} value=${t.footnote} onInput=${(v) => set(["hero", "ticket", "footnote"], v)} /><//>
          </div>
        <//>
        <${Card} title="Featured work" sub="Big sliding cards. Every other project shows under “More work”.">
          <${ObjList} value=${h.featured} onChange=${(v) => set("featured", v)} newItem=${{ project: projects[0]?.slug || "", sector: "", title: "", oneLiner: "", facts: [] }} addLabel="Feature a project"
            title=${(f) => f.title || firstLine(projects.find((p) => p.slug === f.project)?.name)} sub=${(f) => f.sector}
            renderItem=${(f, s) => html`<div class="form-grid">
              <${Field} label="Project" full><${Sel} value=${f.project} onChange=${(v) => s("project", v)} options=${projects.map((p) => ({ value: p.slug, label: `${pad(p.n)} · ${p.name}` }))} /><//>
              <${Field} label="Card title"><${Text} value=${f.title} onInput=${(v) => s("title", v)} /><//>
              <${Field} label="Sector"><${Text} value=${f.sector} onInput=${(v) => s("sector", v)} /><//>
              <${Field} label="One-liner" full><${Area} rows=${2} value=${f.oneLiner} onInput=${(v) => s("oneLiner", v)} /><//>
              <${Field} label="Facts" full><${Tags} value=${f.facts} onChange=${(v) => s("facts", v)} /><//>
            </div>`} />
        <//>
        <${Card} title="About">
          <div class="form-grid">
            <${Field} label="Headline" hint="Wrap words in *stars* to make them lime" full><${Text} value=${h.about?.title} onInput=${(v) => set(["about", "title"], v)} /><//>
            <${Field} label="Text" hint="Wrap words in _underscores_ for the handwritten style" full><${Area} rows=${4} value=${h.about?.text} onInput=${(v) => set(["about", "text"], v)} /><//>
            <div class="field full"><label>Stickers (up to 3, you can drag them on the site)</label>
              <${ObjList} value=${h.about?.stickers} onChange=${(v) => set(["about", "stickers"], v)} max=${3} newItem=${{ big: "", small: "" }} addLabel="Add sticker" title=${(x) => x.big}
                renderItem=${(x, s) => html`<div class="form-grid"><${Field} label="Big text"><${Text} value=${x.big} onInput=${(v) => s("big", v)} /><//><${Field} label="Small text"><${Text} value=${x.small} onInput=${(v) => s("small", v)} /><//></div>`} /></div>
          </div>
        <//>
        <${SaveBar} dirty=${dirty} saving=${saving} onSave=${save} onReset=${reset} />
      </div>
      <div class="side"><${FormatHelp} /></div>
    </div>
  </div>`;
}

/* ═════════════════════════ Experience editor ═════════════════════════ */
function ExperienceEditor({ file, onSaved, notify }) {
  const { draft: x, set, dirty, reset, commit } = useDraft(file.data);
  const [saving, setSaving] = useState(false);
  const save = async () => {
    setSaving(true);
    try { const s = await gh.writeJson(file.path, x, "update experience", file.sha); commit(x); setDirty(false); onSaved(s); notify("Experience saved as a draft. Publish when you're ready."); }
    catch (e) { notify(e.message, "error"); }
    setSaving(false);
  };
  return html`<div>
    <${Head} title="Experience" sub="Jobs in the Experience section, in the order shown here.">
      <button class="btn dark" onClick=${save} disabled=${saving || !dirty}><${Icon} n="save" s=${15} /> ${saving ? "Saving…" : "Save draft"}</button>
    <//>
    <div class="editor">
      <div class="col">
        <${Card} title="Jobs" sub="Use the arrows to reorder. Current roles first.">
          <${ObjList} value=${x.items} onChange=${(v) => set("items", v)} startOpen=${false} newItem=${{ when: "", where: "", role: "", result: "" }} addLabel="Add job" title=${(j) => j.where} sub=${(j) => j.when}
            renderItem=${(j, s) => html`<div class="form-grid">
              <${Field} label="Company"><${Text} value=${j.where} onInput=${(v) => s("where", v)} /><//>
              <${Field} label="Dates" hint="e.g. Feb 2025 – present"><${Text} value=${j.when} onInput=${(v) => s("when", v)} /><//>
              <${Field} label="Role" full><${Text} value=${j.role} onInput=${(v) => s("role", v)} placeholder="e.g. UX/UI Designer · full-time · Cairo" /><//>
              <${Field} label="Result" full><${Area} rows=${3} value=${j.result} onInput=${(v) => s("result", v)} /><//>
            </div>`} />
        <//>
        <${SaveBar} dirty=${dirty} saving=${saving} onSave=${save} onReset=${reset} />
      </div>
      <div class="side"><${Card} title="Tip"><p class="muted" style="margin:0;font-size:13px">Keep each result to one or two lines, with one number if you have it.</p><//></div>
    </div>
  </div>`;
}

/* ═════════════════════════ Contact & CV ═════════════════════════ */
function ContactEditor({ file, onSaved, notify }) {
  const { draft: s, set, dirty, reset, commit } = useDraft(file.data);
  const [saving, setSaving] = useState(false);
  const save = async () => {
    setSaving(true);
    try { const r = await gh.writeJson(file.path, s, "update contact & CV", file.sha); commit(s); setDirty(false); onSaved(r); notify("Saved as a draft. Publish when you're ready."); }
    catch (e) { notify(e.message, "error"); }
    setSaving(false);
  };
  return html`<div>
    <${Head} title="Contact & CV" sub="Used in the hero, the contact section and the footer.">
      <button class="btn dark" onClick=${save} disabled=${saving || !dirty}><${Icon} n="save" s=${15} /> ${saving ? "Saving…" : "Save draft"}</button>
    <//>
    <div class="editor">
      <div class="col">
        <${Card} title="CV" sub="Every “Download CV” button uses this file">
          <${FileField} value=${s.cv} onChange=${(v) => set("cv", v)} folder="cv" notify=${notify} />
        <//>
        <${Card} title="Contact details">
          <div class="form-grid">
            <${Field} label="Email"><${Text} type="email" value=${s.email} onInput=${(v) => set("email", v)} /><//>
            <${Field} label="LinkedIn"><${Text} value=${s.linkedin} onInput=${(v) => set("linkedin", v)} /><//>
            <${Field} label="Phone (for links)" hint="e.g. +201093839772"><${Text} value=${s.phone} onInput=${(v) => set("phone", v)} /><//>
            <${Field} label="Phone (as shown)" hint="e.g. +20 109 383 9772"><${Text} value=${s.phoneDisplay} onInput=${(v) => set("phoneDisplay", v)} /><//>
            <${Field} label="Booking link" hint="e.g. a Calendly link. Empty hides “Book an intro call”." full><${Text} value=${s.bookingUrl} onInput=${(v) => set("bookingUrl", v)} /><//>
          </div>
        <//>
        <${Card} title="Title & location">
          <div class="form-grid">
            <${Field} label="Job title"><${Text} value=${s.title} onInput=${(v) => set("title", v)} /><//>
            <${Field} label="Location line"><${Text} value=${s.locationLine} onInput=${(v) => set("locationLine", v)} /><//>
          </div>
        <//>
        <${SaveBar} dirty=${dirty} saving=${saving} onSave=${save} onReset=${reset} />
      </div>
      <div class="side"><${Card} title="Where these show"><ul class="check-list">
        <li><span class="ok"><${Icon} n="check" s=${15} /></span>Hero buttons and status line</li>
        <li><span class="ok"><${Icon} n="check" s=${15} /></span>Contact section</li>
        <li><span class="ok"><${Icon} n="check" s=${15} /></span>Footer and menu</li>
      </ul><//></div>
    </div>
  </div>`;
}

/* ═════════════════════════ Sign-in ═════════════════════════ */
const TOKEN_URL = "https://github.com/settings/personal-access-tokens/new?name=ahmedelkfrawy.com%20dashboard&description=Edit%20ahmedelkfrawy.com%20from%20the%20dashboard&target_name=ahmedelkfrawy4&expires_in=365&contents=write";
function SignIn({ onToken, error, busy }) {
  const [t, setT] = useState("");
  return html`<div class="signin"><div class="signin-card">
    <div class="signin-left">
      <div class="logo" style="padding:0"><span>ELKFRAWY<span class="dot">.</span></span><small style="margin-left:10px">Dashboard</small></div>
      <h1>Edit your website<br />without code.</h1>
      <p class="muted" style="margin:0">Sign in once on this browser with a GitHub access token.</p>
      <ol>
        <li>Click <b>Create token on GitHub</b>.</li>
        <li>Under <b>Repository access</b>, pick <b>Only select repositories → ahmed-portfolio</b>.</li>
        <li>Check that <b>Contents</b> is set to <b>Read and write</b>, then <b>Generate token</b>.</li>
        <li>Copy the token and paste it below.</li>
      </ol>
      <a class="btn" href=${TOKEN_URL} target="_blank" rel="noopener" style="justify-self:start"><${Icon} n="external" s=${15} /> Create token on GitHub</a>
      <form style="display:grid;gap:10px" onSubmit=${(e) => { e.preventDefault(); if (t.trim()) onToken(t.trim()); }}>
        <div class="field"><label>Access token</label><input class="input" type="password" autocomplete="off" placeholder="github_pat_…" value=${t} onInput=${(e) => setT(e.target.value)} /></div>
        ${error && html`<div class="err">${error}</div>`}
        <button class="btn dark" disabled=${busy || !t.trim()}>${busy ? "Checking…" : "Sign in"}</button>
        <span class="hint muted" style="font-size:12px">The token stays in this browser only. Treat it like a password.</span>
      </form>
    </div>
    <div class="signin-right">
      <div class="card" style="display:grid;gap:12px">
        <div class="kpi-label">Activity overview</div>
        <div class="signin-art">${[30, 52, 40, 88, 60, 70, 45].map((h, i) => html`<span class=${i === 3 ? "hatch-green" : i === 5 ? "hatch-yellow" : "hatch-gray"} style=${`height:${h}%`}></span>`)}</div>
      </div>
      <div class="card"><b>Save freely, publish once.</b><p class="muted" style="margin:6px 0 0;font-size:13px">Drafts cost nothing. One Publish puts every saved change live.</p></div>
    </div>
  </div></div>`;
}

/* ═════════════════════════ App ═════════════════════════ */
function App() {
  const route = useRoute();
  const [auth, setAuth] = useState(gh.hasToken() ? "checking" : "out");
  const [authErr, setAuthErr] = useState("");
  const [user, setUser] = useState(null);
  const [data, setData] = useState(null);
  const [commits, setCommits] = useState([]);
  const [loadErr, setLoadErr] = useState("");
  const [query, setQuery] = useState("");
  const [toasts, setToasts] = useState([]);
  const [modal, setModal] = useState(null);
  const [publishing, setPublishing] = useState(false);

  const notify = (msg, type = "ok") => {
    const id = Math.random();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), type === "error" ? 7000 : 4500);
  };
  const confirm = (m) => new Promise((resolve) => setModal({ ...m, resolve }));

  const loadHistory = async () => {
    const since = new Date(Date.now() - 40 * 86400e3).toISOString();
    setCommits(await gh.commits(since));
  };
  const loadAll = async () => {
    setLoadErr("");
    try {
      const files = (await gh.listDir("content/projects")).filter((f) => f.name.endsWith(".json"));
      const [projects, home, experience, site] = await Promise.all([
        Promise.all(files.map((f) => gh.readJson(f.path))),
        gh.readJson("content/home.json"),
        gh.readJson("content/experience.json"),
        gh.readJson("content/site.json"),
      ]);
      setData({ projects, home, experience, site });
      await loadHistory();
    } catch (e) {
      if (e.status === 401) { gh.setToken(null); setAuth("out"); setAuthErr(e.message); return; }
      setLoadErr(e.message);
    }
  };
  const signIn = async (token) => {
    gh.setToken(token); setAuth("checking"); setAuthErr("");
    try { setUser(await gh.whoAmI()); setAuth("in"); await loadAll(); }
    catch (e) { gh.setToken(null); setAuth("out"); setAuthErr(e.message); }
  };
  useEffect(() => {
    if (auth === "checking" && gh.hasToken()) {
      gh.whoAmI().then((u) => { setUser(u); setAuth("in"); loadAll(); }).catch((e) => { gh.setToken(null); setAuth("out"); setAuthErr(e.message); });
    }
  }, []);

  const pending = useMemo(() => { const out = []; for (const c of commits) { if (!c.skipped) break; out.push(c); } return out; }, [commits]);

  const publish = async () => {
    if (!pending.length) return;
    if (dirtyFlag) return notify("Save your current changes first, then publish.", "error");
    const ok = await confirm({ title: `Publish ${pending.length} change${pending.length === 1 ? "" : "s"}?`, body: "Everything you've saved goes live in one deploy (about 15 of your 300 monthly Netlify credits). The site updates in about 2 minutes.", ok: "Publish now" });
    if (!ok) return;
    setPublishing(true);
    try { await gh.publish(); notify("Publishing… your site updates in about 2 minutes."); await loadHistory(); }
    catch (e) { notify(e.message, "error"); }
    setPublishing(false);
  };

  const updateFile = (key, saved) => { setData((d) => ({ ...d, [key]: saved })); loadHistory().catch(() => {}); };
  const updateProject = (saved, isNew) => {
    setData((d) => ({ ...d, projects: isNew ? [...d.projects, saved] : d.projects.map((f) => (f.path === saved.path ? saved : f)) }));
    loadHistory().catch(() => {});
  };
  const removeProject = (path) => { setData((d) => ({ ...d, projects: d.projects.filter((f) => f.path !== path) })); loadHistory().catch(() => {}); };

  if (auth !== "in") return html`<${SignIn} onToken=${signIn} error=${authErr} busy=${auth === "checking"} />`;

  const [page, sub] = route;
  const nav = [
    ["", "grid", "Dashboard"],
    ["projects", "folder", "Projects", data?.projects.length],
    ["homepage", "home", "Homepage"],
    ["experience", "briefcase", "Experience"],
    ["contact", "mail", "Contact & CV"],
  ];
  let body;
  if (loadErr) body = html`<div class="card empty-state"><p class="err" style="text-align:left">${loadErr}</p><button class="btn" onClick=${loadAll}>Try again</button></div>`;
  else if (!data) body = html`<div class="loading"><div style="display:grid;gap:10px;place-items:center"><div class="spin"></div>Loading your site…</div></div>`;
  else if (!page) body = html`<${Dashboard} data=${data} commits=${commits} pending=${pending} user=${user} onPublish=${publish} publishing=${publishing} />`;
  else if (page === "projects" && !sub) body = html`<${ProjectsPage} data=${data} query=${query} />`;
  else if (page === "projects" && sub === "new") body = html`<${ProjectEditor} key="new" isNew data=${data} onSaved=${updateProject} notify=${notify} confirm=${confirm} />`;
  else if (page === "projects") {
    const file = data.projects.find((f) => f.data.slug === sub || f.path.endsWith(`/${sub}.json`));
    body = file ? html`<${ProjectEditor} key=${file.path} file=${file} data=${data} onSaved=${updateProject} onDeleted=${removeProject} notify=${notify} confirm=${confirm} />` : html`<div class="card empty-state">That project wasn't found. <a href="#/projects">Back to projects</a></div>`;
  }
  else if (page === "homepage") body = html`<${HomeEditor} file=${data.home} data=${data} onSaved=${(s) => updateFile("home", s)} notify=${notify} />`;
  else if (page === "experience") body = html`<${ExperienceEditor} file=${data.experience} onSaved=${(s) => updateFile("experience", s)} notify=${notify} />`;
  else if (page === "contact") body = html`<${ContactEditor} file=${data.site} onSaved=${(s) => updateFile("site", s)} notify=${notify} />`;
  else body = html`<div class="card empty-state">Page not found. <a href="#/">Go to the dashboard</a></div>`;

  return html`<div class="shell">
    <aside class="sidebar">
      <div class="logo"><span>ELKFRAWY<span class="dot">.</span></span><small>Admin</small></div>
      <nav class="nav">
        ${nav.map(([path, icon, label, count]) => html`<a href=${"#/" + path} class=${(page || "") === path ? "active" : ""}><${Icon} n=${icon} />${label}${count != null && html`<span class="count">${count}</span>`}</a>`)}
        <div class="nav-sep"></div>
        <a href=${gh.SITE} target="_blank" rel="noopener"><${Icon} n="globe" />View live site</a>
        <a href=${`https://github.com/${gh.REPO}/commits/${gh.BRANCH}`} target="_blank" rel="noopener"><${Icon} n="book" />Full history</a>
      </nav>
      <div class="side-card">
        <div class="badge-icon"><${Icon} n="zap" /></div>
        <h4>${pending.length ? `${pending.length} change${pending.length === 1 ? "" : "s"} waiting` : "All changes live"}</h4>
        <p>${pending.length ? "Saved as drafts. Publish to put them on the site in one deploy." : "Save edits as drafts, then publish them together."}</p>
        <button class="btn dark block" onClick=${publish} disabled=${!pending.length || publishing}>${publishing ? "Publishing…" : pending.length ? "Publish changes" : "Nothing to publish"}</button>
      </div>
      <div class="side-foot"><button onClick=${() => { if (!dirtyFlag || window.confirm("Sign out and lose unsaved changes?")) { gh.setToken(null); setDirty(false); location.hash = ""; location.reload(); } }}><${Icon} n="logout" s=${16} /> Sign out</button></div>
    </aside>
    <main class="main">
      <div class="topbar">
        <label class="search"><${Icon} n="search" s=${17} /><input placeholder="Search projects" value=${query} onInput=${(e) => { setQuery(e.target.value); if (page !== "projects" || sub) go("projects"); }} /></label>
        <div class="spacer"></div>
        <button class="icon-btn" title="Reload from GitHub" onClick=${() => { if (!dirtyFlag || window.confirm("Reload and lose unsaved changes?")) { setDirty(false); setData(null); loadAll(); } }}><${Icon} n="refresh" s=${18} /></button>
        <a class="icon-btn" title="Open the live site" href=${gh.SITE} target="_blank" rel="noopener"><${Icon} n="external" s=${18} /></a>
        <div class="user">${user?.avatar ? html`<img src=${user.avatar} alt="" />` : html`<div class="avatar">A</div>`}<div><b>${user?.name || "Ahmed"}</b><span>@${user?.login}</span></div></div>
        <button class="btn dark" style="height:42px" onClick=${() => go("projects/new")}><${Icon} n="plus" s=${16} /> New project</button>
      </div>
      ${body}
    </main>
    <div class="toasts">${toasts.map((t) => html`<div class=${"toast " + (t.type === "error" ? "error" : "")}>${t.type !== "error" && html`<span class="ok"><${Icon} n="check" s=${16} /></span>`}<span>${t.msg}</span></div>`)}</div>
    ${modal && html`<div class="modal-bg" onClick=${(e) => { if (e.target === e.currentTarget) { modal.resolve(false); setModal(null); } }}>
      <div class="modal"><h3>${modal.title}</h3><p>${modal.body}</p><div class="actions">
        <button class="btn" onClick=${() => { modal.resolve(false); setModal(null); }}>Cancel</button>
        <button class=${"btn " + (modal.danger ? "danger" : "dark")} onClick=${() => { modal.resolve(true); setModal(null); }}>${modal.ok || "OK"}</button>
      </div></div></div>`}
  </div>`;
}

render(html`<${App} />`, document.getElementById("app"));
