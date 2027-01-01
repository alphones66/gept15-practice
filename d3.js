'use strict';
/* 單字卡的 3D 圖：名詞 3D 圖、相反詞（兩邊會變來變去）、相反詞大集合和小測驗。用到 index.html 的 $app、esc、kar、speakParts、shuffle… */
const OPP = (() => {
  const list = window.OPP_DATA.trim().split('\n').map(l => { const a = l.split('|'), two = a[0][0] === '='; return { sc: a[0].replace('=', ''), two, w: [a[1], a[3]], z: [a[2], a[4]], en: [a[5], a[7]], zh: [a[6], a[8]] }; }), by = new Map();
  list.forEach((p, i) => p.w.forEach((w, s) => { if (!by.has(w)) by.set(w, []); by.get(w).push({ p: i, s }); }));
  return { list, by };
})();
const CAP3 = new Map(), NOUN3 = new Set(window.NOUN3D.trim().split('\n').flatMap(l => { const a = l.split('|'), w = a[0].split('='); if (a[3]) w.forEach(x => CAP3.set(x, a[3].split('~'))); return w; }));   // CAP3：圖下面的句子 [中文, 英文, 短說明（按鈕用）]
window.PIC_SENT.trim().split('\n').forEach(l => { const a = l.split('|'), o = CAP3.get(a[0]); CAP3.set(a[0], [a[2], a[1], o ? o[0] : a[2]]); });
const D3 = { mod: null, h: null, p: 0, s: 0, auto: 0, q: null, k: 0 };
document.head.insertAdjacentHTML('beforeend', `<style>
.d3{width:100%;max-width:420px;aspect-ratio:4/3;margin:0 auto 8px;border-radius:16px;overflow:hidden;background:#fdf3df;display:flex;align-items:center;justify-content:center;font-size:64px}
.d3 canvas,.d3 img{display:block;width:100%;height:100%;border-radius:16px}
.d3s{width:100%;max-width:340px;aspect-ratio:4/3;margin:0 auto 8px;border-radius:14px;overflow:hidden;background:#fdf3df;display:flex;align-items:center;justify-content:center;cursor:pointer}.d3s canvas,.d3s img{display:block;width:100%;height:100%}
.talk{position:relative;max-width:420px;margin:0 auto}.talk .d3s{max-width:420px}
.bub{position:relative;z-index:2;display:block;width:fit-content;max-width:86%;margin:0 auto 8px 0;padding:8px 14px;border:3px solid #7ab0f0;border-radius:18px;background:#fff;color:#3a2a1a;font:inherit;font-size:19px;line-height:1.45;text-align:left;cursor:pointer}.bub.q{z-index:1;margin:0 0 8px auto}.bub.a{border-color:#f0a050;margin-bottom:12px}
.bub em{font-style:normal;margin-right:6px}.bub.on{background:#fff3c4;box-shadow:0 0 0 4px #ffd24a}
.bub i{display:none;position:absolute;top:100%;width:22px;pointer-events:none;background:#7ab0f0;clip-path:polygon(0 0,100% 0,50% 100%)}.bub.a i{background:#f0a050}
.d3cap{display:inline-block;max-width:100%;margin:2px 0 6px;padding:8px 16px;border:0;border-radius:14px;background:#fff1dd;color:#3a2a1a;font:inherit;font-size:20px;line-height:1.5;cursor:pointer}
.opp{margin:14px 0 4px;padding:12px;border:3px solid #ffd3a8;border-radius:18px;background:#fffaf2}.opp h3{margin:0 0 8px;font-size:19px}
.opp2{display:flex;gap:10px;max-width:420px;margin:0 auto}.opp2 button{flex:1;min-width:0;padding:10px 4px;border:3px solid #e6d8c6;border-radius:14px;background:#fff;font:inherit;color:#3a2a1a;cursor:pointer}
.opp2 b{display:block;font-size:24px;overflow-wrap:anywhere}.opp2 span{font-size:16px}.opp2 button.on{border-color:#ef6c1f;background:#ffeeda}
.opps{margin:10px 0 0;min-height:62px;font-size:20px}.opps small{display:block;font-size:16px;color:#7a5a40}
.oppt{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:8px}.oppl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.oppl button,.oppt button{padding:10px 8px;border:2px solid #f1d9bf;border-radius:12px;background:#fff;font:inherit;font-size:16px;color:#3a2a1a;cursor:pointer}.oppt button.on{background:#ffeeda;border-color:#ef6c1f}
.oppl small{display:block;color:#7a5a40}</style>`);
const d3Load = () => D3.mod || (D3.mod = import('./noun3d.js?v=5').then(n => { D3.nm = n; return  import('./opp3d.js?v=5'); }).catch(e => { D3.mod = null; throw e; }));
/* 例句、問答的 3D 圖：先放靜止的圖，按一下就會動 */
const WHO3 = ['boy', 'girl', 'man', 'woman', 'old', 'granny', 'boy#f93'];
const bub = (w, k) => `<button class="bub ${k}" data-exline="${k}:${esc(w)}" aria-label="${k === 'q' ? '聽問題' : '聽回答'}"><i></i><em>🔊</em>${kar(EX[w][k === 'q' ? 2 : 4])}</button>`;
const sentBox = (w, k, emo) => k === 'a' ? `<div class="talk">${bub(w, 'q')}${bub(w, 'a')}${sentPic(w, k, emo)}</div>` : sentPic(w, k, emo);
const sentPic = (w, k, emo) => `<div class="d3s" data-d3="sent:${k}:${esc(w)}" role="img" aria-label="這句話的 3D 圖，按一下會動"><span class="pic">${emo}</span></div>`;
function sentName(m, w, k) {
  const ex = EX[w], a = k === 'a', r = window.sentScene(ex[a ? 4 : 0], { head: w, ctx: a ? ex[2] : '', who: WHO3[a ? PAIR[personIdx(w)] : personIdx(w)], asker: a ? WHO3[personIdx(w)] : '', alt: a ? ex[0] : ex[2] + ' ' + ex[4] });
  if (r) return [m.def('句' + k + w, r), 0]; const o = OPP.by.get(w), n = m.nouns.get(w); if (a && n) return [m.def('句' + k + w, window.sentTalk(w, WHO3[PAIR[personIdx(w)]], WHO3[personIdx(w)], ex[4], ex[2], ex[0])), 0]; if (!o && n && n[2][0] !== '=' && !/sea|road|grass|night|dark/.test(n[1])) return [m.def('句' + k + w, { f: n[1] + ' /' + window.sentPlace(ex[a ? 4 : 0], a ? ex[2] : '', w, a ? ex[0] : ex[2] + ' ' + ex[4]) + ' ' + window.sentNight(ex[a ? 4 : 0], a ? ex[2] : ''), d: n[2] }), 0]; return o ? [OPP.list[o[0].p].sc, o[0].s] : ['n:' + w, 0];
}
/* 對話框的尖角指到說話的人的頭；正在唸的那一個框會變色，3D 的人也會跟著說 */
function talkPut(el, h) {
  const b = el.parentNode; if (!h || !b.classList.contains('talk')) return; const [q, a] = [...b.querySelectorAll('.bub')], r = el.getBoundingClientRect(), o = b.getBoundingClientRect(), X = h.map(p => r.left - o.left + Math.min(.94, Math.max(.06, p[0])) * r.width), right = X[0] > X[1];
  q.style.margin = right ? '0 0 8px auto' : '0 auto 8px 0'; a.style.margin = right ? '0 auto 12px 0' : '0 0 12px auto'; a.style.maxWidth = Math.max(o.width * .5, (right ? X[0] : o.width - X[0]) - 20) + 'px';
  const p = el.getBoundingClientRect(); [q, a].forEach((u, i) => { const c = u.getBoundingClientRect(), t = u.querySelector('i'), x = Math.min(c.width - 32, Math.max(10, X[i] + o.left - c.left - 11)); t.style.left = x + 'px'; t.style.height = Math.max(12, p.top + Math.max(.03, h[i][1]) * p.height - c.bottom) + 'px'; t.style.display = 'block'; });
}
addEventListener('resize', () => document.querySelectorAll('.talk .d3s').forEach(async el => { if (!D3.mod || !el.querySelector('canvas,img')) return; const m = await d3Load(), w = el.dataset.d3.split(':').slice(2).join(':'), [n, s] = sentName(D3.nm, w, 'a'); if (!el.querySelector('canvas')) { m.still(n, s, 80, 60); talkPut(el, m.heads); } }));
setInterval(() => { const b = document.querySelector('.talk'); if (!b) return; const ks = [...b.parentNode.querySelectorAll('.kar')], n = ks.findIndex((k, i) => i > 1 && k.querySelector('.now')), who = n < 0 ? -1 : n < 4 ? 0 : 1; if (D3.nm) D3.nm.talk.who = who; b.querySelectorAll('.bub').forEach((u, i) => u.classList.toggle('on', i === who)); }, 120);
async function sentStills(k0) {   // 一張一張慢慢畫，不要卡住
  let m; try { m = await d3Load(); } catch (_) { return; }
  for (const el of document.querySelectorAll('.d3s')) {
    await new Promise(r => setTimeout(r, 260)); if (!el.isConnected || k0 !== D3.card) return; if (el.querySelector('canvas,img')) continue;
    const [, k, ...w] = el.dataset.d3.split(':'); try { const [n, s] = sentName(D3.nm, w.join(':'), k), im = new Image(); im.alt = ''; im.src = m.still(n, s); el.textContent = ''; el.appendChild(im); talkPut(el, m.heads); } catch (e) { console.warn('例句圖', w, e); }
  }
}
/* 晚上的圖：沒有人在說話的時候，貓頭鷹咕咕叫（按了圖才會叫，最多 3 次） */
let hootC = null, hootN = 0, hootQ = 0;
function hootOn() { hootN = 0; hootQ = 0; try { hootC = hootC || new (window.AudioContext || window.webkitAudioContext)(); hootC.resume(); } catch (_) {} }
function hoot() { D3.nm.talk.hoot = performance.now(); if (!hootC || hootC.state !== 'running') return; [[0, .22], [.34, .5]].forEach(([at, len]) => { const t = hootC.currentTime + .03 + at, o = hootC.createOscillator(), v = hootC.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(350, t); o.frequency.exponentialRampToValueAtTime(400, t + len * .3); o.frequency.exponentialRampToValueAtTime(320, t + len); v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(.16, t + .05); v.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(v).connect(hootC.destination); o.start(t); o.stop(t + len + .02); }); }
setInterval(() => { const el = document.querySelector('.d3s canvas'); if (!el || !D3.nm || hootN > 2 || document.hidden) return; let busy = document.querySelector('.kar .now'); try { busy = busy || speechSynthesis.speaking || spEl && !spEl.paused && !spEl.ended; } catch (_) {} if (busy) { hootQ = 0; return; } if (++hootQ < (hootN ? 9 : 4)) return; const n = el.parentNode.dataset.d3.split(':'), d = D3.nm.nouns.get('句' + n[1] + n.slice(2).join(':')); if (!d || !/\bnight\b/.test(d[1])) return; hootQ = 0; hootN++; hoot(); }, 400);
async function sentLive(el) {
  if (!el || el.querySelector('canvas')) return; hootOn(); clearInterval(D3.auto); const k = ++D3.k; D3.h = null;
  try { const m = await d3Load(); if (k !== D3.k || !el.isConnected) return; const [, q, ...w] = el.dataset.d3.split(':'), [n, s] = sentName(D3.nm, w.join(':'), q); m.mount(el, n).side(s, true); talkPut(el, m.heads); } catch (e) { console.warn('例句圖', e); }
}
const d3Again = () => { if (D3.h || !D3.name) return; d3Mount(D3.name, D3.s); };   // 例句在動的時候，按上面的大圖就換回來
async function d3Mount(name, side = 0) {   // 打不開 3D 時，留著原本的表情圖
  const el = document.querySelector('.d3'), k = ++D3.k; D3.h = null; D3.name = name; if (!el) return;
  try { const m = await d3Load(); if (k !== D3.k || !el.isConnected) return; const h = m.mount(el, name); h.side(side, true); D3.h = h; h.side(D3.s); } catch (e) { console.warn('3D 打不開', e); }
}
const d3Cap = k => { const c = CAP3.get(k); return c ? `<button class="d3cap" data-d3="cap:${esc(k)}">🔊 ${c[1] ? `<b>${esc(c[1])}</b><br>` : ''}${esc(c[0])}</button>` : ''; };
function d3Top(w, emo) {
  if (OPP.by.has(w) || !NOUN3.has(w)) return `<div class="emo">${emo}</div>`;
  const two = w + '~2', lab = k => esc((c => c[2] || c[0])(CAP3.get(k) || [w]));
  return `<div class="d3" role="img" aria-label="${esc(w)} 的 3D 圖">${emo}</div>${NOUN3.has(two) ? `<div class="oppt">${[w, two].map((k, i) => `<button data-d3="mean:${esc(k)}" class="${i ? '' : 'on'}">${i + 1}. ${lab(k)}</button>`).join('')}</div>` : ''}<div id="d3Cap">${d3Cap(w)}</div>`;
}
function oppBody(i) {
  const p = OPP.list[i], b = s => `<button data-d3="side:${s}" aria-pressed="false"><b>${esc(p.w[s])}</b><span>${esc(p.z[s])}</span></button>`;
  return `<div class="d3" role="img" aria-label="${esc(p.w[0])} 和 ${esc(p.w[1])} 的 3D 圖">${PIC[p.w[D3.s]] || ''}</div><div class="opp2">${b(0)}${b(1)}</div><div class="opps"></div><button class="say" data-d3="both" style="font-size:17px;padding:8px 14px">🔊 兩個一起念</button>`;
}
function oppBox(w) {
  const L = OPP.by.get(w); if (!L) return ''; D3.p = L[0].p; D3.s = L[0].s;
  return `<div class="opp"><h3>${OPP.list[D3.p].two ? '👫 一對的字' : '↔️ 相反詞'}<small style="font-weight:normal;color:#8a6a50">　按一按，看圖、聽聲音</small></h3>${L.length > 1 ? `<div class="oppt">${L.map((o, j) => `<button data-d3="tab:${o.p}:${o.s}" class="${j ? '' : 'on'}">${esc(OPP.list[o.p].w.join(' ↔ '))}</button>`).join('')}</div>` : ''}<div id="oppBody">${oppBody(D3.p)}</div></div>`;
}
function oppSide(s) {
  D3.s = s; const p = OPP.list[D3.p]; if (D3.h) D3.h.side(s);
  document.querySelectorAll('.opp2 button').forEach((b, i) => { b.classList.toggle('on', i === s); b.setAttribute('aria-pressed', i === s); });
  const o = document.querySelector('.opps'); if (o) o.innerHTML = `${kar(p.en[s])}<small>${kar(p.zh[s])}</small>`;
}
function oppAuto() {   // 還沒按之前，自己在兩邊變來變去
  clearInterval(D3.auto); const el = document.querySelector('.opp2'); if (!el) return;
  D3.auto = setInterval(() => { if (!el.isConnected) { clearInterval(D3.auto); return; } if (!document.hidden && D3.h) oppSide(1 - D3.s); }, 4200);
}
function oppGo() { const s = D3.s; oppSide(s); d3Mount(OPP.list[D3.p].sc, s); oppAuto(); }
function d3Start(w) { clearInterval(D3.auto); const c = D3.card = (D3.card || 0) + 1; setTimeout(() => sentStills(c), 700); if (OPP.by.has(w)) oppGo(); else if (NOUN3.has(w)) { D3.s = 0; d3Mount('n:' + w); } }
const oppSay = s => { const p = OPP.list[D3.p]; return [{ t: p.w[s], lang: 'en', who: LVOICE }, { t: p.z[s], lang: 'zh', who: LVOICE }]; };

// ---------- 相反詞大集合、小測驗 ----------
function oppHome() {
  return `<section class="box"><h2>↔️ 相反詞（3D 動態圖）</h2><div class="hint">亮亮的 bright、暗暗的 dark。一共 ${OPP.list.length} 組，看圖就懂。</div><button class="big blue" data-d3="list">相反詞大集合<small>每一組都有會動的 3D 圖</small></button><button class="big green" data-d3="quiz">相反詞小測驗<small>10 題，看 3D 圖選答案</small></button></section>`;
}
function oppList() {
  hush(); clearInterval(D3.auto);
  const g = two => OPP.list.map((p, i) => p.two === two ? `<button data-d3="open:${i}"><b>${esc(p.w[0])} ↔ ${esc(p.w[1])}</b><small>${esc(p.z[0])}、${esc(p.z[1])}</small></button>` : '').join('');
  $app.innerHTML = `<section class="box"><h2>↔️ 相反詞大集合</h2><div class="oppl">${g(false)}</div></section><section class="box"><h2>👫 一對的字</h2><div class="oppl">${g(true)}</div></section><button class="big alt" data-act="home">🏠 回今天的步驟</button>`; scrollTo(0, 0);
}
function oppOpen(i) {
  hush(); D3.p = i; D3.s = 0; const n = OPP.list.length;
  $app.innerHTML = `<section class="box card"><div class="qnum">第 ${i + 1} / ${n} 組</div><div class="opp"><h3>${OPP.list[i].two ? '👫 一對的字' : '↔️ 相反詞'}</h3><div id="oppBody">${oppBody(i)}</div></div></section><div class="nav"><button class="big alt" style="text-align:center" data-d3="open:${(i + n - 1) % n}">◀ 上一組</button><button class="big" style="text-align:center" data-d3="open:${(i + 1) % n}">下一組 ▶</button></div><button class="big alt" data-d3="list">📋 回大集合</button>`; scrollTo(0, 0); oppGo();
}
function oppQuiz() {
  const day = new Set(dayWords(getView()).map(x => x.w)), all = OPP.list.map((p, i) => i).filter(i => !OPP.list[i].two), mine = all.filter(i => OPP.list[i].w.some(w => day.has(w)));
  const pick = [...new Set([...shuffle(mine.slice()).slice(0, 5), ...shuffle(all.slice())])].slice(0, 10);   // 先出今天的字
  D3.q = { i: 0, right: 0, list: pick.map((p, j) => { const o = OPP.list[p], s = Math.random() < .5 ? 0 : 1, kind = j % 2, a = kind ? o.w[1 - s] : o.w[s], bad = new Set(OPP.by.get(o.w[s]).concat(OPP.by.get(o.w[1 - s])).flatMap(x => OPP.list[x.p].w)), z = new Set(o.z), w = []; shuffle(all.slice()).forEach(x => { const q = OPP.list[x]; if (w.length < 2 && q.sc.split(':')[0] !== o.sc.split(':')[0] && !bad.has(q.w[s]) && !z.has(q.z[s]) && !w.includes(q.w[s])) w.push(q.w[s]); }); return { p, s, kind, a, opts: shuffle([...w, ...(kind ? [a] : [a, o.w[1 - s]])]) }; }) }; oppAsk();
}
function oppAsk() {
  hush(); clearInterval(D3.auto); const Q = D3.q, q = Q.list[Q.i], o = OPP.list[q.p]; D3.p = q.p; D3.s = q.s; q.done = false;
  $app.innerHTML = `<section class="box card"><div class="qnum">相反詞小測驗　第 ${Q.i + 1} / ${Q.list.length} 題</div><div class="d3">${PIC[o.w[q.s]] || ''}</div><div class="qtext">${q.kind ? `<b>${esc(o.w[q.s])}</b>（${esc(o.z[q.s])}）的相反詞是？` : `看圖：「${esc(o.zh[q.s])}」<br>是哪一個字？`}</div><div class="opts">${q.opts.map(w => `<button class="opt" data-d3="ans:${esc(w)}">${esc(w)}</button>`).join('')}</div><div id="oppFb"></div></section><button class="big alt" data-act="home">🏠 回今天的步驟</button>`; scrollTo(0, 0); d3Mount(o.sc, q.s);
}
function oppAns(w) {
  const Q = D3.q, q = Q.list[Q.i], o = OPP.list[q.p], ok = w === q.a; if (q.done) return; q.done = true; if (ok) Q.right++;
  document.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (b.textContent === q.a) b.classList.add('right'); else if (b.textContent === w) b.classList.add('wrong'); });
  const s = q.kind ? 1 - q.s : q.s; D3.s = s; if (D3.h) D3.h.side(s);
  document.getElementById('oppFb').innerHTML = `<div class="msg">${ok ? '⭐ 答對了，好棒！' : `答案是 ${esc(q.a)}，再看一次圖就記住了。`}</div><div class="opps">${esc(o.w[0])} ${esc(o.z[0])} ↔ ${esc(o.w[1])} ${esc(o.z[1])}<br>${kar(o.en[s])}<small>${kar(o.zh[s])}</small></div><button class="big" data-d3="next" style="text-align:center">${Q.i < Q.list.length - 1 ? '下一題 ▶' : '看成績 ✔'}</button>`;
  speakParts([...oppSay(s), { t: o.en[s], lang: 'en', who: LVOICE }, { t: o.zh[s], lang: 'zh', who: LVOICE }]);
}
function oppNext() {
  const Q = D3.q; if (++Q.i < Q.list.length) return oppAsk(); hush();
  $app.innerHTML = `<section class="box card"><div class="emo">🏆</div><div class="msg">做完了！答對 ${Q.right} / ${Q.list.length} 題</div><div class="hint" style="text-align:center">${Q.right === Q.list.length ? '全部答對，太厲害了！' : '做完就很棒，想再玩可以再玩一次。'}</div></section><button class="big green" data-d3="quiz">🔁 再玩一次</button><button class="big blue" data-d3="list">📋 看相反詞大集合</button><button class="big alt" data-act="home">🏠 回今天的步驟</button>`; scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const ex = e.target.closest('.card .ex'); if (ex) sentLive(ex.querySelector('.d3s')); else if (e.target.closest('.d3,.d3cap,.opp2,.opp .say')) d3Again();
  const b = e.target.closest('[data-d3]'); if (!b) return; const [k, a, c] = b.dataset.d3.split(':');
  if (k === 'sent') { const w = b.dataset.d3.split(':').slice(2).join(':'); speakParts(a === 'e' ? linePart(w, 'e') : [...linePart(w, 'q'), ...linePart(w, 'a')]); }
  else if (k === 'side') { clearInterval(D3.auto); const s = +a, p = OPP.list[D3.p]; oppSide(s); speakParts([...oppSay(s), { t: p.en[s], lang: 'en', who: LVOICE }, { t: p.zh[s], lang: 'zh', who: LVOICE }]); }
  else if (k === 'both') { clearInterval(D3.auto); oppSide(0); speakParts([...oppSay(0), ...oppSay(1)]); const n = D3.p; setTimeout(() => { if (D3.p === n && D3.s === 0 && document.querySelector('.opp2')) oppSide(1); }, 2600); }
  else if (k === 'tab') { hush(); D3.p = +a; D3.s = +c; document.querySelectorAll('.oppt button').forEach(x => x.classList.toggle('on', x === b)); document.getElementById('oppBody').innerHTML = oppBody(D3.p); oppGo(); }
  else if (k === 'cap' || k === 'mean') {
    hush(); const key = b.dataset.d3.slice(k.length + 1), cp = CAP3.get(key) || [];
    if (k === 'mean') { document.querySelectorAll('.oppt button').forEach(x => x.classList.toggle('on', x === b)); document.getElementById('d3Cap').innerHTML = d3Cap(key); D3.s = 0; d3Mount('n:' + key); }
    speakParts([...(cp[1] ? [{ t: cp[1], lang: 'en', who: LVOICE }] : []), ...(cp[0] ? [{ t: cp[0], lang: 'zh', who: LVOICE }] : [])]);
  }
  else if (k === 'list') oppList(); else if (k === 'open') oppOpen(+a); else if (k === 'quiz') oppQuiz(); else if (k === 'ans') oppAns(a); else if (k === 'next') oppNext();
});
