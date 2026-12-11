/* School Revision: questions and answers from the monthly worksheets.
   Content lives in js/rev/*.js. This file draws the pages and the quiz.
   app.js calls KGREVISION(helpers) once and uses the functions it returns. */
window.KGREVISION = function (A) {
'use strict';
const { h, shell, speak, stopSpeech, shuffle, rnd, store, prog, addStars, toast, confetti, party, SUBJ, UNITS } = A;
const D = window.KGREV || { months: [], papers: [] };
const ORDER = ['english', 'maths', 'science', 'myanmar'];
const isMy = s => /[က-႟]/.test(s || '');
/* class name, plus the Myanmar font only when the text has Myanmar letters */
const mc = (cls, t) => cls + (isMy(t) ? ' my' : '');
const src = k => /^img\//.test(k) ? k : k[0] === '~' ? 'img/pic/' + k.slice(1) + '.webp' : 'img/photo/' + k + '.webp';
const isPhoto = k => !/^(img\/|~)/.test(k);
const svg = (vb, inner, cls) => { const d = h('div', { class: 'rvsvg ' + (cls || ''), 'aria-hidden': 'true' }); d.innerHTML = '<svg viewBox="' + vb + '">' + inner + '</svg>'; return d; };
const arr = x => x == null ? [] : Array.isArray(x) ? x : [x];

const BY = {};
D.papers.forEach(p => {
  const M = D.months.find(m => m.k === p.m); p.M = M; p.S = SUBJ[p.s]; BY[p.id] = p; p.all = [];
  p.secs.forEach(s => s.items.forEach(it => { it.sec = s; it.no = p.all.length; p.all.push(it); }));
  p.quiz = p.all.filter(it => !it.open && !it.noquiz && (it.t || (it.v && (it.v.pick || it.v.find)) || options(it).length > 1));
});
const total = D.papers.reduce((a, p) => a + p.all.length, 0);

/* ---------- recorded Myanmar voice: reuse the clips that belong to the lesson cards ---------- */
const bare = s => String(s || '').replace(/[\s။၊]/g, '');
let clips = null;
function clipOf(it) {
  if (!clips) { clips = {}; UNITS.forEach(u => { if (u.lang === 'my') u.groups.forEach(g => g.cards.forEach(c => [c.w, c.big === c.w || g.sentences ? c.big : '', c.say].forEach(t => { if (isMy(t)) clips[bare(t)] = 'audio/' + c.id + '.mp3'; }))); }); }
  return clips[bare(it.full)] || clips[bare(it.a)] || null;
}
const sayQ = it => [isMy(it.q) ? '' : it.q.replace(/^\(?\w{1,2}\)\s+|^\d+\.\s+/, '')].join(' ');
async function readItem(it, my, withAnswer) {
  stopSpeech();
  if (my) {
    const c = clipOf(it);
    if (withAnswer && c) await speak(it.full || it.a, 'my', { audio: c });
    const t = withAnswer ? it.e : sayQ(it); if (t) await speak(t, 'en');
    return;
  }
  await speak(sayQ(it), 'en');
  if (withAnswer) await speak(String(it.full || it.a) + '. ' + (it.n && !it.check ? it.n : ''), 'en');
}

/* ---------- pictures ---------- */
const COLS = { star: '<path d="M50 6l13 29 32 4-24 21 7 32-28-16-28 16 7-32L5 39l32-4z" fill="C"/>',
  flower: '<g fill="C">' + [0, 60, 120, 180, 240, 300].map(a => '<ellipse cx="50" cy="24" rx="15" ry="20" transform="rotate(' + a + ' 50 50)"/>').join('') + '</g><circle cx="50" cy="50" r="13" fill="#ffe27a"/>',
  sun: '<g stroke="C" stroke-width="6" stroke-linecap="round">' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => '<path d="M50 6v12" transform="rotate(' + a + ' 50 50)"/>').join('') + '</g><circle cx="50" cy="50" r="23" fill="C"/>',
  cal: '<rect x="10" y="16" width="80" height="74" rx="10" fill="#fff" stroke="#d7d2c4" stroke-width="3"/><path d="M10 26a10 10 0 0110-10h60a10 10 0 0110 10v14H10z" fill="#e8112d"/><text x="50" y="76" font-size="30" font-weight="800" text-anchor="middle" fill="#2b2d42" font-family="sans-serif">FRI</text><g fill="#555"><rect x="28" y="9" width="6" height="14" rx="3"/><rect x="66" y="9" width="6" height="14" rx="3"/></g>' };
function cell(k, alt) {
  if (typeof k === 'object') return svg('0 0 100 100', COLS[k.shape].replace(/"C"/g, '"' + (k.c || '#888') + '"'));
  return h('img', { src: src(k), alt: alt || '', loading: 'lazy', class: isPhoto(k) ? 'ph' : 'dr' });
}
function picsOf(list) { const l = arr(list); return l.length ? h('div', { class: 'rvpics n' + Math.min(4, l.length) }, l.slice(0, 4).map(k => cell(k))) : null; }

/* ---------- drawings (show = answer is open) ---------- */
const blank = x => typeof x === 'string' && x[0] === '?';
const val = x => blank(x) ? x.slice(1) : String(x);
const OPS = /^[+−=]$/;
function boxes(row, show) {
  return h('div', { class: 'rvrow' + (row.length <= 7 ? ' tight' : '') }, row.map(x => {
    const b = blank(x), t = val(x), op = OPS.test(t);
    return h('span', { class: mc('bx', t) + (op && !b ? ' op' : '') + (op && b ? ' circ' : '') + (b ? (show ? ' fill' : ' q') : '') }, b && !show ? '?' : t);
  }));
}
function groups(g, show) {
  return h('div', { class: 'rvgrps' }, g.map(([k, n, label, off, add]) => h('div', { class: 'rvgrp' + (g.length > 1 ? ' box' : '') + (add ? ' add' : '') },
    h('div', { class: 'gi' }, add && !show ? h('b', { class: 'qm' }, '?') : Array.from({ length: n }, (_, i) => h('span', { class: off && i >= n - off ? 'x' : '' }, h('img', { src: src(k), alt: '', loading: 'lazy' })))), label ? h('b', null, label) : null)));
}
function dots(a) {
  const n = a[0], b = a[1] || 0, out = [];
  for (let i = 0; i < n; i++) out.push(h('i', { class: b < 0 && i >= n + b ? 'x' : '' }));
  for (let i = 0; i < b; i++) out.push(h('i', { class: 'b' }));
  return h('div', { class: 'rvdots', 'aria-hidden': 'true' }, out);
}
function frame(n, show) {
  const q = blank(n), v = +val(n), on = !q || show;
  return h('div', { class: 'rvframes', 'aria-hidden': 'true' }, [0, 10].map(o => h('div', { class: 'rvframe' }, Array.from({ length: 10 }, (_, i) => h('i', { class: on && i + o < v ? (o ? 'b' : 'a') : '' })))));
}
function numline(v, show) {
  const L = v.line, x = n => 14 + n * 18.6; let at = L[0], s = '<path d="M8 62h390" stroke="#2b2d42" stroke-width="3" stroke-linecap="round"/>';
  for (let i = 0; i <= 20; i++) s += '<path d="M' + x(i) + ' 56v12" stroke="#2b2d42" stroke-width="2"/><text x="' + x(i) + '" y="84" font-size="12.5" font-weight="700" text-anchor="middle" fill="#2b2d42">' + i + '</text>';
  if (show || !v.hideStart) s += '<circle cx="' + x(at) + '" cy="62" r="7" fill="#118ab2"/>';
  if (show) {
    L.slice(1).forEach((d, k) => { const c = d > 0 ? '#07845f' : '#ef476f', st = d > 0 ? 1 : -1; for (let i = 0; i < Math.abs(d); i++) { const a = x(at), b = x(at + st); s += '<path d="M' + a + ' 54Q' + (a + b) / 2 + ' ' + (30 - k * 6) + ' ' + b + ' 54" fill="none" stroke="' + c + '" stroke-width="3"/>'; at += st; } });
    s += '<circle cx="' + x(at) + '" cy="62" r="8" fill="#ffb703" stroke="#2b2d42" stroke-width="2"/>';
  }
  return svg('0 10 404 80', s, 'wideline');
}
function bond(b, show) {
  const c = (x, y, t) => '<circle cx="' + x + '" cy="' + y + '" r="24" fill="' + (blank(t) ? (show ? '#d9f7e7' : '#fff7dc') : '#fff') + '" stroke="' + (blank(t) && show ? '#2bb673' : '#c9b98a') + '" stroke-width="4"/><text x="' + x + '" y="' + (y + 8) + '" font-size="23" font-weight="800" text-anchor="middle" fill="#2b2d42">' + (blank(t) && !show ? '?' : val(t)) + '</text>';
  return svg('0 0 200 136', '<path d="M100 30L50 106M100 30l50 76" stroke="#c9b98a" stroke-width="5"/>' + c(100, 30, b[0]) + c(50, 106, b[1]) + c(150, 106, b[2]), 'mid');
}
function tri(t, show) {
  const p = [[110, 26], [75, 86], [145, 86], [40, 146], [110, 146], [180, 146]];
  return svg('0 0 220 174', '<path d="M110 26L40 146h140z" fill="none" stroke="#e8dfc5" stroke-width="8" stroke-linejoin="round"/>' + p.map((q, i) => '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="22" fill="' + (blank(t[i]) ? (show ? '#d9f7e7' : '#fff7dc') : '#fff') + '" stroke="' + (blank(t[i]) && show ? '#2bb673' : '#c9b98a') + '" stroke-width="4"/><text x="' + q[0] + '" y="' + (q[1] + 8) + '" font-size="22" font-weight="800" text-anchor="middle" fill="#2b2d42">' + (blank(t[i]) && !show ? '?' : val(t[i])) + '</text>').join(''), 'mid');
}
function chain(c, show) {
  return h('div', { class: 'rvrow chain tight' }, c.map((x, i) => i % 2 ? h('span', { class: 'arr' }, h('b', null, x), '→') : h('span', { class: 'st' + (blank(x) ? (show ? ' fill' : ' q') : '') }, blank(x) && !show ? '?' : val(x))));
}
function cars(v, show) {
  return h('div', { class: 'rvcars' }, Array.from({ length: v.cars }, (_, i) => { const on = (show || v.show) && i + 1 === v.at, c = on ? v.c : '#e9edf3';
    return h('span', null, svg('0 0 100 62', '<path d="M6 44c0-12 8-15 18-17C32 12 42 6 58 6c18 0 26 10 30 22 6 2 8 8 8 16 0 4-2 6-6 6H12c-4 0-6-2-6-6z" fill="' + c + '" stroke="#2b2d42" stroke-width="3"/><path d="M34 27c5-9 12-13 20-13v13zM59 14c10 0 16 5 19 13H59z" fill="#cfeaff" stroke="#2b2d42" stroke-width="2"/><g stroke="#2b2d42" stroke-width="3"><circle cx="28" cy="50" r="9" fill="#fff"/><circle cx="74" cy="50" r="9" fill="#fff"/></g>'), h('b', { class: on ? 'on' : '' }, show || v.show ? ['1st', '2nd', '3rd', '4th', '5th'][i] : String(i + 1))); }));
}
function robot(part, show) {
  const C = { nose: '#ff8fc0', mouth: '#ffffff', head: '#4d8df5', eyes: '#ffe14d', ears: '#9b5de5', arms: '#38b000', hands: '#8a5a33', knees: '#2d2d2d', legs: '#ff9f1c', feet: '#2d2d2d', body: '#a9adb5' };
  const f = k => show && k === part ? C[k] : '#fff', w = k => k === part ? 5 : 2.6, st = k => k === part ? '#ef476f' : '#4a4d63';
  const g = (k, s) => '<g fill="' + f(k) + '" stroke="' + st(k) + '" stroke-width="' + w(k) + '" stroke-linejoin="round">' + s + '</g>';
  const bits = { legs: '<rect x="66" y="146" width="16" height="50"/><rect x="118" y="146" width="16" height="50"/>', knees: '<ellipse cx="74" cy="172" rx="14" ry="7"/><ellipse cx="126" cy="172" rx="14" ry="7"/>', feet: '<path d="M54 212c0-12 9-16 20-16s20 4 20 16z"/><path d="M106 212c0-12 9-16 20-16s20 4 20 16z"/>',
    arms: '<path d="M60 96C42 98 32 106 27 120l12 7c4-9 10-14 22-15z"/><path d="M140 96c20 0 28-6 34-18l12 6c-7 18-20 27-46 28z"/>', hands: '<path d="M33 118c-14 0-22 8-23 20l12-4 4 12 8-11 10 5c2-11-2-19-11-22z"/><path d="M174 84c-5-12 0-22 10-27l2 12 11-4-3 12 8 6c-9 8-20 8-28 1z"/>',
    body: '<path d="M62 92h76l8 46c-28 14-64 14-92 0z"/>', ears: '<circle cx="46" cy="52" r="11"/><circle cx="154" cy="52" r="11"/>', head: '<path d="M60 14c24-7 56-7 80 0l8 66c-30 8-66 8-96 0z"/>', eyes: '<circle cx="84" cy="34" r="13"/><circle cx="116" cy="34" r="13"/>', nose: '<path d="M91 47h18l-9 10z"/>', mouth: '<path d="M68 60c20 5 44 5 64 0v14c-20 5-44 5-64 0z"/>' };
  const ord = ['legs', 'knees', 'feet', 'arms', 'hands', 'ears', 'head', 'eyes', 'nose', 'mouth', 'body'];
  return svg('0 4 208 212', ord.map(k => k === 'eyes' ? g(k, bits[k]) + '<g fill="#2b2d42"><circle cx="86" cy="35" r="4"/><circle cx="114" cy="35" r="4"/></g>' : g(k, bits[k])).join('') + '<path d="M84 62v14M100 63v14M116 62v14" stroke="#4a4d63" stroke-width="2"/>', 'mid');
}
function body(part) {
  const mark = { neck: '<rect x="89" y="62" width="22" height="18" rx="6"/>', thigh: '<rect x="73" y="142" width="22" height="34" rx="9"/>', ankle: '<rect x="75" y="200" width="18" height="13" rx="6"/>', elbow: '<circle cx="149" cy="112" r="10"/>' }[part], y = { neck: 71, thigh: 159, ankle: 206, elbow: 112 }[part], ax = part === 'elbow' ? 164 : 120;
  return svg('20 4 170 226', '<g stroke="#2b2d42" stroke-width="2.5" stroke-linejoin="round"><g fill="#f7c59f"><rect x="91" y="60" width="18" height="24"/><path d="M66 88l-22 46 11 6 21-38zM134 88l22 46-11 6-21-38z"/><path d="M75 138h20l-2 76H77zM105 138h20l-2 76h-16z"/><circle cx="100" cy="38" r="28"/></g><path d="M66 84c10-6 58-6 68 0l-6 44H72z" fill="#4d8df5"/><path d="M72 126h56l3 22h-27l-4-8-4 8H69z" fill="#06a77d"/><path d="M62 222c0-8 7-12 16-12h15v12zM138 222c0-8-7-12-16-12h-15v12z" fill="#ef476f"/><path d="M72 36c0-22 14-30 28-30s28 8 28 30c-8-10-18-14-28-14s-20 4-28 14z" fill="#4a2c1a"/></g><g fill="#2b2d42"><circle cx="90" cy="40" r="3"/><circle cx="110" cy="40" r="3"/></g><path d="M90 50q10 8 20 0" fill="none" stroke="#2b2d42" stroke-width="2.5" stroke-linecap="round"/><g fill="rgba(239,71,111,.55)" stroke="#ef476f" stroke-width="3">' + mark + '</g><path d="M188 ' + y + 'H' + ax + 'm9-8l-9 8 9 8" fill="none" stroke="#ef476f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>', 'mid');
}
function chubby() {
  return svg('0 0 160 170', '<g stroke="#2b2d42" stroke-width="3" stroke-linejoin="round"><path d="M50 132h24v26H46zM86 132h24l4 26H86z" fill="#3a6ea5"/><circle cx="80" cy="98" r="44" fill="#ffb703"/><path d="M38 84c-16 6-22 18-22 30l12 2c2-10 6-14 14-18zM122 84c16 6 22 18 22 30l-12 2c-2-10-6-14-14-18z" fill="#f7c59f"/><circle cx="80" cy="36" r="27" fill="#f7c59f"/><path d="M54 32c2-18 14-25 26-25s24 7 26 25c-14-9-38-9-52 0z" fill="#4a2c1a"/></g><g fill="#2b2d42"><circle cx="70" cy="38" r="3"/><circle cx="90" cy="38" r="3"/></g><path d="M70 48q10 8 20 0" fill="none" stroke="#2b2d42" stroke-width="3" stroke-linecap="round"/>', 'mid');
}
function light() { return svg('0 0 100 130', '<rect x="28" y="4" width="44" height="108" rx="12" fill="#2b2d42"/><circle cx="50" cy="25" r="14" fill="#ff2a3d" stroke="#ffb3b9" stroke-width="3"/><circle cx="50" cy="58" r="14" fill="#5c5630"/><circle cx="50" cy="91" r="14" fill="#25502f"/><rect x="46" y="112" width="8" height="18" fill="#2b2d42"/>', 'mid'); }
function family(show) {
  const P = (k, w) => h('div', { class: 'fp' }, h('img', { src: src('~' + k), alt: '', loading: 'lazy' }), h('b', { class: show ? 'on' : '' }, show ? w : '?'));
  return h('div', { class: 'rvfam' },
    h('div', { class: 'fr' }, h('div', { class: 'fc' }, P('grandfather', 'Grandfather'), P('grandmother', 'Grandmother'))),
    h('div', { class: 'fr' }, h('div', { class: 'fc' }, P('man', 'Father'), P('woman', 'Mother')), h('div', { class: 'fc' }, P('woman', 'Aunt'), P('man', 'Uncle'))),
    h('div', { class: 'fr' }, h('div', { class: 'fc' }, P('boy', 'Brother'), P('girl', 'Sister')), h('div', { class: 'fc' }, P('boy', 'Cousin'))));
}
function plant(show) {
  const lab = (x, y, w, tx, ty) => '<path d="M' + (x < 160 ? x + 92 : x) + ' ' + y + 'L' + tx + ' ' + ty + '" stroke="#2b2d42" stroke-width="2.5"/><circle cx="' + tx + '" cy="' + ty + '" r="4.5" fill="#2b2d42"/><rect x="' + x + '" y="' + (y - 17) + '" width="92" height="34" rx="17" fill="' + (show ? '#d9f7e7' : '#fff7dc') + '" stroke="' + (show ? '#2bb673' : '#c9b98a') + '" stroke-width="3"/><text x="' + (x + 46) + '" y="' + (y + 7) + '" font-size="19" font-weight="800" text-anchor="middle" fill="#2b2d42">' + (show ? w : '?') + '</text>';
  const leaf = (x, y, a) => '<path d="M0 0c14-22 44-24 60-10-12 20-42 24-60 10z" transform="translate(' + x + ' ' + y + ') rotate(' + a + ')" fill="#4caf50" stroke="#2e7d32" stroke-width="2"/>';
  const fl = (x, y) => [0, 72, 144, 216, 288].map(a => '<ellipse cx="' + x + '" cy="' + (y - 11) + '" rx="7" ry="10" fill="#ffd23f" stroke="#e0a800" transform="rotate(' + a + ' ' + x + ' ' + y + ')"/>').join('') + '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#f77f00"/>';
  return svg('0 0 440 372', '<rect y="262" width="440" height="110" fill="#a9744f"/><path d="M0 262q110-12 220 0t220 0v14H0z" fill="#8b5a3a"/><g fill="none" stroke="#f1dcc0" stroke-width="6" stroke-linecap="round"><path d="M220 262v92M220 284c-24 6-44 22-60 44M220 284c24 6 44 22 60 44M220 312c-14 6-24 16-32 34M220 312c14 6 24 16 32 34M184 302c-18 0-34 4-48 14M256 302c18 0 34 4 48 14"/></g><path d="M220 264C216 190 224 120 220 46" fill="none" stroke="#2e7d32" stroke-width="11" stroke-linecap="round"/>' + leaf(222, 210, -20) + leaf(222, 150, -26) + leaf(222, 96, -34) + '<g transform="translate(440 0) scale(-1 1)">' + leaf(222, 226, -18) + leaf(222, 118, -32) + '</g><path d="M218 172c-12 0-20 4-26 10" stroke="#2e7d32" stroke-width="5" fill="none"/><circle cx="182" cy="196" r="19" fill="#ef3b2d" stroke="#b3261e" stroke-width="2.5"/><path d="M172 180l10 5 10-5-4 9h-12z" fill="#2e7d32"/>' + fl(220, 40) + fl(184, 66) + '<path d="M218 92q-18-4-30-20" stroke="#2e7d32" stroke-width="4" fill="none"/>'
    + lab(6, 60, 'flower', 180, 66) + lab(6, 190, 'fruit', 178, 196) + lab(6, 322, 'roots', 172, 316) + lab(342, 124, 'leaf', 262, 132) + lab(342, 232, 'stem', 221, 238), 'plant');
}
const ulParts = s => s.split(/(\[[^\]]*\])/).filter(Boolean).map(x => x[0] === '[' ? { t: x.slice(1, -1), on: 1 } : { t: x });
function visual(v, show, hc) {
  if (!v) return null; const o = [];
  if (v.grp) o.push(groups(v.grp, show));
  if (v.dots) o.push(dots(v.dots));
  if (v.frame != null) o.push(frame(v.frame, show));
  if (v.line) o.push(numline(v, show));
  if (v.row) o.push(boxes(v.row, show));
  if (v.row2) o.push(boxes(v.row2, show));
  if (v.bond) o.push(bond(v.bond, show));
  if (v.tri) o.push(tri(v.tri, show));
  if (v.chain) o.push(chain(v.chain, show));
  if (v.cars) o.push(cars(v, show));
  if (v.robot) o.push(robot(v.robot, show));
  if (v.body) o.push(body(v.body));
  if (v.chubby) o.push(chubby());
  if (v.light) o.push(light());
  if (v.family) o.push(family(show));
  if (v.plant) o.push(plant(show));
  if (v.ul) o.push(h('div', { class: 'rvul my' }, ulParts(v.ul).map(p => p.on ? h('span', { class: show ? 'u' : '' }, p.t) : p.t)));
  if (v.find) o.push(h('div', { class: 'rvfind' }, v.find.map(c => h('span', { class: mc('', c) + (show && v.hit.includes(c) ? ' hit' : ''), style: show && v.hit.includes(c) && hc ? 'background:' + hc : '' }, c))));
  if (v.pick) o.push(h('div', { class: 'rvpick' }, v.pick.map(([k, w, ok]) => h('div', { class: 'pk' + (show ? (ok ? ' yes' : ' no') : '') }, cell(k, w), h('b', null, w), show && ok ? h('i', { 'aria-label': 'correct' }, '✔') : null))));
  return o;
}
const poem = (it, show) => it.poem ? h('div', { class: 'rvpoem my' }, it.poem.map(l => h('div', null, ulParts(l).map(p => p.on ? h('span', { class: show ? 'fill' : 'q' }, show ? p.t : '_'.repeat(Math.min(8, 3 + p.t.length / 3 | 0))) : p.t)))) : null;

/* ---------- one question card ---------- */
function card(it, p, state) {
  const my = p.s === 'myanmar', el = h('article', { class: 'rvq' + (it.wide ? ' wide' : '') + (it.v && it.v.pick ? ' haspick' + (it.v.pick.length <= 4 ? ' few' : '') : '') + ((it.v && it.v.line) || (it.v && it.v.grp && it.q.length > 60) ? ' few' : '') + (!arr(it.i).length && !it.v && !it.my && !it.poem ? ' nopic' : '') });
  let open = null; const shown = () => open == null ? state.show : open;
  const canHear = !my || clipOf(it) || it.e;
  function draw() {
    const s = shown(); el.innerHTML = ''; el.classList.toggle('open', s);
    const pics = arr(it.i).concat(s && it.ai ? [it.ai] : []);
    el.append(...[
      h('span', { class: 'qno' }, String(it.no + 1)),
      picsOf(pics), h('div', { class: 'rvvis' }, visual(it.v, s, it.hc), poem(it, s)),
      it.my ? h('div', { class: 'rvmy my' }, it.my) : null,
      h('div', { class: 'rvt' }, canHear ? h('button', { class: 'say', 'aria-label': 'Read aloud', onclick: () => readItem(it, my, shown()) }, '🔊') : null, h('span', { class: mc(my && isMy(it.q) ? 'mq' : '', it.q) }, it.q)),
      s ? h('div', { class: 'rva' }, it.poem ? null : h('div', { class: mc('ans', it.a) }, it.sw ? h('i', { class: 'sw', style: 'background:' + it.sw }) : null, it.a), it.full && it.full !== it.a ? h('div', { class: mc('full', it.full) }, it.full) : null, it.e ? h('div', { class: mc('e', it.e) }, it.e) : null, it.n ? h('div', { class: mc(it.check ? 'chk' : 'why', it.n) }, it.check ? '🔎 ' : '💡 ', it.n) : null)
        : h('button', { class: 'rvshow', onclick: () => { open = true; draw(); readItem(it, my, true); } }, '👀 Show answer')
    ].filter(Boolean));
    if (s && open) el.querySelector('.rva').append(h('button', { class: 'rvhide', onclick: () => { open = false; stopSpeech(); draw(); } }, 'Hide'));
  }
  draw(); return { el, refresh() { open = null; draw(); } };
}

/* ---------- pages ---------- */
const doneOf = p => { const P = prog['qa-' + p.id] || {}; return p.quiz.filter(it => P[it.no]).length; };
function paperTile(p) {
  const d = doneOf(p), n = p.quiz.length;
  return h('a', { class: 'rvtile', href: '#/qa/' + p.id, style: '--c:' + p.S.color }, h('div', { class: 'em my' }, p.S.emoji), h('div', null, h('h3', null, p.S.name), h('p', null, p.all.length + ' questions')), h('div', { class: 'bar', title: d + ' of ' + n + ' quiz questions done' }, h('i', { style: 'width:' + (n ? d / n * 100 : 0) + '%' })));
}
function hub() {
  const c = h('div', null, h('div', { class: 'crumb' }, h('a', { href: '#/' }, '🏠 Home')),
    h('div', { class: 'songhero rvhero' }, h('div', null, h('h1', null, 'School Revision'), h('p', null, 'Every question from the monthly worksheets, with colour photos and the correct answers. Study first, then try the quiz.'),
      h('span', { class: 'badge' }, '📅 June to November'), h('span', { class: 'badge' }, '❓ ' + total + ' questions')),
      h('div', { class: 'rvcol', 'aria-hidden': 'true' }, ['butterfly', 'strawberry', 'elephant', 'sunflower'].map(k => h('img', { src: src(k), alt: '' })))),
    D.months.map(m => h('section', { class: 'rvmonth', style: '--m:' + m.c }, h('div', { class: 'mh' }, h('span', { class: 'em' }, m.em), h('div', null, h('h2', null, m.n), h('p', null, m.top))),
      h('div', { class: 'rvtiles' }, ORDER.map(s => BY[m.k + '-' + s] ? paperTile(BY[m.k + '-' + s]) : h('div', { class: 'rvtile none' }, h('div', { class: 'em' }, SUBJ[s].emoji), h('div', null, h('h3', null, SUBJ[s].name), h('p', null, 'No worksheet yet'))))))),
    h('p', { class: 'rvcred' }, h('a', { href: '#/qa/credits' }, 'Photo credits')));
  shell(c, '#ef476f');
}
function credits() {
  const list = h('ul', { class: 'rvcl' }, h('li', null, 'Loading…'));
  shell(h('div', null, h('div', { class: 'crumb' }, h('a', { href: '#/' }, '🏠 Home'), '›', h('a', { href: '#/qa' }, 'School Revision')), h('h1', null, 'Photo credits'),
    h('p', null, 'The photos come from Wikimedia Commons and were cropped and made smaller. Thank you to the photographers. The drawings are Noto Emoji by Google (Apache License 2.0).'), list), '#118ab2');
  fetch('img/photo/credits.json').then(r => r.json()).then(J => { list.innerHTML = ''; J.forEach(x => list.append(h('li', null, h('a', { href: x.page, target: '_blank', rel: 'noopener' }, x.k), ' by ' + (x.by || 'unknown author') + ', ', x.licUrl ? h('a', { href: x.licUrl, target: '_blank', rel: 'noopener' }, x.lic) : x.lic))); })
    .catch(() => { list.innerHTML = ''; list.append(h('li', null, 'The list could not be loaded. Please try again.')); });
}
function paperPage(p, tab) {
  const quiz = tab === 'quiz', ids = D.papers.filter(x => x.s === p.s), k = ids.indexOf(p);
  const state = { show: store.get('qashow', true) }, bodyEl = h('div');
  const tabs = h('div', { class: 'tabs rvtabs' }, h('a', { class: 'tab' + (quiz ? '' : ' on'), href: '#/qa/' + p.id }, '📖 Study'), h('a', { class: 'tab' + (quiz ? ' on' : ''), href: '#/qa/' + p.id + '/quiz' }, '✏️ Quiz'));
  shell(h('div', { class: 'rvpage' }, h('div', { class: 'crumb' }, h('a', { href: '#/' }, '🏠 Home'), '›', h('a', { href: '#/qa' }, 'School Revision')),
    h('div', { class: 'utitle' }, h('div', { class: 'em my' }, p.S.emoji), h('div', null, h('h1', null, p.M.n + ' ' + p.S.name), h('p', null, p.all.length + ' questions from the school worksheet'))), tabs, bodyEl), p.S.color);
  if (quiz) return runQuiz(p, bodyEl);
  const cards = [];
  const sw = h('button', { class: 'btn sm', onclick: () => { state.show = !state.show; store.set('qashow', state.show); cards.forEach(c => c.refresh()); label(); } });
  const label = () => { sw.textContent = state.show ? '🙈 Hide all answers' : '👀 Show all answers'; }; label();
  bodyEl.append(h('div', { class: 'rvtools' }, sw, h('button', { class: 'btn alt sm', onclick: () => window.print() }, '🖨️ Print')));
  p.secs.forEach(s => {
    const g = h('div', { class: 'rvcards ' + (s.cls || '') }); s.items.forEach(it => { const c = card(it, p, state); cards.push(c); g.append(c.el); });
    bodyEl.append(h('section', { class: 'rvsec' }, h('h2', { class: mc('', s.t) }, s.t), s.e ? h('p', { class: mc('se', s.e) }, s.e) : null, s.box ? h('div', { class: mc('rvbox', s.box) }, s.box) : null, s.tip ? h('p', { class: mc('se', s.tip) }, '💡 ' + s.tip) : null, g));
  });
  bodyEl.append(h('div', { class: 'rvend' }, h('a', { class: 'btn', href: '#/qa/' + p.id + '/quiz' }, '✏️ Try the quiz'),
    ids[k + 1] ? h('a', { class: 'btn alt', href: '#/qa/' + ids[k + 1].id }, 'Next: ' + ids[k + 1].M.n + ' ' + p.S.name + ' ▶') : null));
  return () => stopSpeech();
}

/* ---------- quiz ---------- */
function right(it) { return String(it.key || it.a); }
function options(it) {
  const a = right(it); if (it.o) return it.o;
  if (/^\d+$/.test(a)) { const n = +a, s = new Set([n]); [1, -1, 2, -2, 3].forEach(d => { if (s.size < 4 && n + d >= 0) s.add(n + d); }); return [...s].map(String); }
  const pool = [...new Set(it.sec.items.filter(x => !x.open).map(right))].filter(x => x !== a); return [a, ...shuffle(pool).slice(0, 3)];
}
function sameSet(s) { return s.items.every(x => x.o && JSON.stringify(x.o) === JSON.stringify(s.items[0].o)) && s.items.length > 1; }
function runQuiz(p, box) {
  const P = prog['qa-' + p.id] = prog['qa-' + p.id] || {}, my = p.s === 'myanmar', key = 'qaq_' + p.id, host = h('div'); box.append(host);
  let i = Math.min(store.get(key, 0), p.quiz.length - 1), good = 0, seen = 0, timer = 0;
  const go = n => { clearTimeout(timer); i = n; store.set(key, i >= p.quiz.length ? 0 : i); draw(); };
  function end() {
    const st = seen ? good / seen : 0; host.innerHTML = ''; party();
    host.append(h('div', { class: 'qcard result' }, h('div', { class: 'big' }, '🏆'), h('h2', null, 'You finished ' + p.M.n + ' ' + p.S.name + '!'), seen ? h('p', null, good + ' out of ' + seen + ' right on the first try') : null, h('div', { class: 'stars' }, st >= .8 ? '⭐⭐⭐' : st >= .5 ? '⭐⭐' : '⭐'),
      h('div', { class: 'lbrow' }, h('button', { class: 'btn', onclick: () => { good = seen = 0; go(0); } }, '↺ Play again'), h('a', { class: 'btn alt', href: '#/qa' }, '📅 All months'))));
  }
  function draw() {
    stopSpeech(); if (i >= p.quiz.length) return end();
    const it = p.quiz[i]; let tries = 0, over = false; host.innerHTML = '';
    const vis = h('div', { class: 'rvvis' }), fb = h('div', { class: 'fb' }), work = h('div'), nextB = h('button', { class: 'btn', onclick: () => go(i + 1) }, 'Next ▶');
    const interactive = it.v && (it.v.pick || it.v.find); let picsEl = picsOf(it.i);
    const paint = s => { vis.innerHTML = ''; if (!interactive) vis.append(...(visual(it.v && !(it.t && it.v.row) || s ? it.v : null, s) || []).filter(Boolean)); };
    function reveal(ok) {
      over = true; paint(true); if (it.ai && picsEl) { const n = picsOf(arr(it.i).concat(it.ai)); picsEl.replaceWith(n); picsEl = n; }
      fb.className = 'fb ' + (ok ? 'ok' : ''); fb.innerHTML = '';
      fb.append(...[ok ? '✅ Correct! ' : 'Answer: ', h('span', { class: mc('sol', it.a) }, it.full && !/^\d/.test(it.a) ? it.full : it.a), it.e ? h('div', { class: mc('note2', it.e) }, it.e) : null, it.n ? h('div', { class: mc('note2', it.n) }, it.n) : null].filter(Boolean));
      readItem(it, my, true).catch(() => {});
    }
    function result(ok) {
      if (over) return; if (!tries) { seen++; if (ok) good++; } tries++;
      if (ok) { if (!P[it.no]) { P[it.no] = 1; store.set('prog', prog); addStars(1); } const r = work.getBoundingClientRect(); confetti(r.left + r.width / 2, Math.max(80, r.top), 40); reveal(true); }
      else { fb.className = 'fb no'; fb.textContent = 'Not quite. Try again!'; }
    }
    const row = (cls, ...k) => h('div', { class: cls }, ...k);
    if (interactive) {
      const cells = it.v.pick ? it.v.pick.map(([k, w, ok]) => ({ ok: !!ok, el: h('button', { class: 'pk', 'aria-pressed': 'false' }, cell(k, w), h('b', null, w)) })) : it.v.find.map(c => ({ ok: it.v.hit.includes(c), el: h('button', { class: mc('fc2', c), 'aria-pressed': 'false' }, c) }));
      const need = cells.filter(c => c.ok).length;
      cells.forEach(c => c.el.addEventListener('click', () => { if (over) return; if (need === 1) cells.forEach(x => { if (x !== c) x.on = false; }); c.on = !c.on; cells.forEach(x => { x.el.classList.toggle('sel', !!x.on); x.el.setAttribute('aria-pressed', String(!!x.on)); }); }));
      const finish = () => cells.forEach(c => { c.el.classList.remove('sel'); c.el.classList.add(it.v.pick ? (c.ok ? 'yes' : 'no') : c.ok ? 'hit' : 'x'); });
      work.append(h('p', { class: 'hint' }, need === 1 ? 'Tap the right one, then press Check.' : 'Tap all the right ones, then press Check.'), row(it.v.pick ? 'rvpick' : 'rvfind', cells.map(c => c.el)),
        row('ans', h('button', { class: 'btn', onclick: () => { if (!cells.some(c => c.on)) return; const ok = cells.every(c => !!c.on === c.ok); result(ok); if (ok) finish(); } }, '✔ Check')));
      work.__end = finish;
    } else if (it.t) {
      const want = it.t, tiles = shuffle(want.map((t, k) => ({ t, k }))), got = [], slots = h('div', { class: 'slots' }), pool = h('div', { class: 'tiles' });
      if (want.length > 1 && tiles.every((x, k) => x.t === want[k])) tiles.reverse();
      const re = () => { slots.innerHTML = ''; pool.innerHTML = ''; got.forEach(x => slots.append(h('button', { class: mc('tile2', x.t), onclick: () => { if (over) return; got.splice(got.indexOf(x), 1); re(); } }, x.t))); if (!got.length) slots.append(h('span', { class: 'hint' }, 'Tap the pieces in order'));
        tiles.forEach(x => { const u = got.includes(x); pool.append(h('button', { class: mc('tile2', x.t) + (u ? ' used' : ''), disabled: u, onclick: () => { if (over) return; got.push(x); re(); if (got.length === want.length) { const ok = got.every((y, k) => y.t === want[k]); result(ok); if (!ok) timer = setTimeout(() => { got.length = 0; re(); }, 900); } } }, x.t)); }); };
      re(); work.append(slots, pool);
    } else {
      const O = sameSet(it.sec) ? options(it) : shuffle(options(it)), a = right(it);
      work.append(row('opts', O.map(o => { const b = h('button', { class: mc('opt', o), onclick: () => { if (over) return; const ok = o === a; b.classList.add(ok ? 'right' : 'wrong'); if (!ok) b.disabled = true; result(ok); } }, o); if (o === a) b.__a = 1; return b; })));
      work.__end = () => work.querySelectorAll('.opt').forEach(b => { if (b.__a) b.classList.add('right'); });
    }
    paint(false);
    const canHear = !my || !isMy(it.q);
    host.append(h('div', { class: 'qcard' }, h('div', { class: 'qmeta' }, h('span', { class: 'my' }, it.sec.t + (it.sec.e ? ' ' + it.sec.e : '')), h('span', null, (i + 1) + ' / ' + p.quiz.length)), h('div', { class: 'prog' }, h('i', { style: 'width:' + ((i + 1) / p.quiz.length * 100) + '%' })),
      picsEl, vis, it.my ? h('div', { class: 'rvmy my' }, it.my) : null,
      h('div', { class: mc('qtext', it.q) }, canHear ? h('button', { class: 'say inl', 'aria-label': 'Read the question', onclick: () => readItem(it, my, false) }, '🔊') : null, it.q), work, fb,
      h('div', { class: 'qnav' }, h('button', { class: 'btn alt', disabled: i === 0, onclick: () => go(i - 1) }, '◀ Back'), h('button', { class: 'btn alt', onclick: () => { if (over) return; if (!tries) seen++; tries++; if (work.__end) work.__end(); reveal(false); } }, '👀 Show answer'), nextB)));
  }
  draw();
  return () => { clearTimeout(timer); stopSpeech(); };
}

return {
  total,
  page(id, tab) { if (id === 'credits') return credits(); const p = BY[id]; if (!p) return hub(); return paperPage(p, tab); },
  tilesFor: s => D.papers.filter(p => p.s === s).map(p => h('a', { class: 'rvtile', href: '#/qa/' + p.id, style: '--c:' + p.M.c }, h('div', { class: 'em' }, p.M.em), h('div', null, h('h3', null, p.M.n), h('p', null, p.all.length + ' questions')), h('div', { class: 'bar' }, h('i', { style: 'width:' + (p.quiz.length ? doneOf(p) / p.quiz.length * 100 : 0) + '%' }))))
};
};
