'use strict';
/* 今日短文、國中句型、考試。用到 index.html 裡的 $app、esc、kar、EX、speakParts… 都在按下去以後才用，所以可以先載入。 */
const LS = { cur: null };
const LES = (() => {
  const st = {}, pat = []; let c = null;
  (window.LESSON_STORY || '').trim().split('\n').forEach(l => {
    if (l[0] === '@') { const a = l.slice(1).split('|'); c = st[+a[0]] = { t: a[1], tz: a[2], s: [], q: [] }; }
    else if (l[0] === '?') { const a = l.slice(1).split('|'); c.q.push({ q: a[0], zh: a[1], a: a[2], w: [a[3], a[4]], at: +a[5] - 1 }); }
    else { const a = l.split('|'); c.s.push({ p: a[0], en: a[1], zh: a[2] }); }
  });
  (window.LESSON_PAT || '').trim().split('\n').forEach(l => {
    const a = l.split('|');
    if (l[0] === '@') pat.push(c = { t: a[0].slice(1), r: a[1], m: a[2], bad: a[3], good: a[4], s: [] });
    else c.s.push({ raw: a[0], en: a[0].replace(/[[\]]/g, ''), a: a[0].match(/\[(.+?)\]/)[1], zh: a[1], w: a[2].split('／'), why: a[3] });
  });
  return { st, pat };
})();
const lsStory = n => plan.data.order === 'book' ? LES.st[n] : null;      // 短文是照「課本常用字優先」的順序寫的
const lsPat = n => LES.pat[(n - 1) % LES.pat.length];
const LVOICE = { icon: '👩', name: '', sex: 'f', pitch: 1.1, rate: .75 };
const lsNorm = t => t.toLowerCase().replace(/’/g, "'").replace(/^[^a-z]+|[^a-z]+$/g, '').replace(/'s$/, '');
function lsIsForm(tok, w) {   // tok 是不是今天的字 w（或加 s、ed、ing）
  tok = lsNorm(tok); w = w.toLowerCase(); if (!tok) return false;
  return tok === w || tok === w + 's' || tok === w + 'es' || tok === w + 'ed' || (w.endsWith('e') && tok === w + 'd') || tok === w + 'ing' || tok === w.replace(/y$/, 'ies') || tok === w.replace(/e$/, 'ing');
}
const lsBlank = s => s.replace(/\[.+?\]/, '＿＿＿');

// ---------- 首頁的三個步驟 ----------
function lessonHome(v) {
  LP.k++; LP.on = false;   // 回首頁就不要再念短文
  const s = lsStory(v), p = pg(v), b = (k, l, sub, act, dis) => `<button class="big ${p[k] != null ? 'done' : ''}" data-l="${act}" ${dis ? 'disabled' : ''}>${p[k] != null ? '✔ ' : ''}${l}<small>${sub}</small></button>`;
  return `<section class="box"><h2>今天的短文、句型、考試</h2>
    ${s ? b('story', '④ 今日短文', `${esc(s.tz)}：用今天的字寫的，會念、有圖${p.story != null ? `・上次答對 ${p.story}` : ''}`, 'story') : b('story', '④ 今日短文', plan.data.order === 'book' ? '這一天的短文還沒寫好' : '換成「課本常用字優先」的順序才有短文', 'story', 1)}
    ${b('pat', '⑤ 國中句型', `${esc(lsPat(v).t)}${p.pat != null ? `・上次答對 ${p.pat}` : ''}`, 'pat')}
    ${b('exam', '⑥ 考試', p.exam != null ? `最高 ${p.exam} 分・可以再考一次` : '20 題，100 分：單字、短文、句型', 'exam')}
  </section>`;
}

// ---------- 短文 ----------
let LP = { i: 0, on: false, k: 0 };
function lsStop() { LP.k++; LP.on = false; hush(); }
function storyPage(n) {
  const s = lsStory(n), ws0 = dayWords(n); lsStop(); LP.i = 0; LS.cur = { n, s };
  $app.innerHTML = `<section class="box ls-story"><div class="qnum">第 ${n} 天・今日短文</div>
    <h2 style="font-size:26px;margin:4px 0">${esc(s.t)}</h2><div class="hint">${esc(s.tz)}・<b class="tw">橘色底線</b>是今天的字。點一句，就念那一句。</div>
    <div class="ls-bar"><button class="say" data-l="play" id="lsPlay">🔊 一句一句念</button><button class="mini" data-l="restart">⏮ 從頭</button><button class="mini" data-l="zh" id="lsZh">藏中文</button></div>
    ${s.s.map((x, i) => `<div class="ls-s" data-l="line" data-i="${i}"><div class="ls-p">${x.p}</div><div class="ls-t"><div class="ls-en">${kar(x.en)}</div><div class="ls-zh">${kar(x.zh)}</div></div></div>`).join('')}
  </section>
  <button class="big green" data-l="storyq" style="text-align:center">看完了，做小測驗 ▶</button>
  <button class="big alt" data-act="home" style="text-align:center">回首頁</button>`;
  document.querySelectorAll('.ls-en .kar').forEach(line => {
    const ks = [...line.querySelectorAll('.kw')], flat = t => t.toLowerCase().replace(/[^a-z']/g, '').replace(/^'+|'+$/g, '');
    ws0.forEach(x => {
      const p = x.w.split(' ').map(flat);   // 兩個字以上的詞（ice cream）和 A.M. 也要標
      ks.forEach((k, i) => { if (p.length > 1 || x.w.includes('.') ? p.every((q, j) => ks[i + j] && flat(ks[i + j].textContent).replace(/s$/, '') === q.replace(/s$/, '')) : lsIsForm(k.textContent, x.w)) p.forEach((_, j) => ks[i + j].classList.add('tw')); });
    });
  });
  scrollTo(0, 0);
}
function lsBtn() { const b = $('lsPlay'); if (b) b.textContent = LP.on ? '⏸ 暫停' : LP.i ? '▶ 繼續念' : '🔊 一句一句念'; }
function lsMark(i) { document.querySelectorAll('.ls-s').forEach((e, k) => e.classList.toggle('now', k === i)); const e = document.querySelectorAll('.ls-s')[i]; if (e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
function lsPlayLine(i, then) {   // 英文，再念中文（中文藏起來就只念英文）
  const x = LS.cur.s.s[i], my = ++LP.k, zhOff = document.querySelector('.ls-story.nozh');
  hush(); spoke = true; lsMark(i);
  const parts = [{ t: x.en, lang: 'en', who: LVOICE }]; if (!zhOff) parts.push({ t: x.zh, lang: 'zh', who: LVOICE });
  const go = k => {
    if (my !== LP.k) return;
    if (k >= parts.length) { karReset(); then && then(); return; }
    const u = ttsOne(parts[k]); let d = false; const fin = () => { if (d) return; d = true; clearTimeout(wd); go(k + 1); };
    const wd = setTimeout(fin, 4000 + parts[k].t.length * 350);   // 裝置沒有回報念完，也會往下走
    u.onend = fin; u.onerror = () => setTimeout(fin, 600 + parts[k].t.length * (k ? 200 : 80)); /* 沒有聲音時，也照念的速度往下走 */ LP.u = u; speechSynthesis.speak(u);
  };
  go(0);   // iPad 要在按下去的當下就開始念
}
function lsRun() {
  LP.on = true; lsBtn();
  lsPlayLine(LP.i, () => { LP.i++; if (LP.i < LS.cur.s.s.length) lsRun(); else { LP.i = 0; LP.on = false; lsMark(-1); lsBtn(); } });
}

// ---------- 出題 ----------
const LS_SKIP = new Set(['a', 'the', 'my', 'your', 'his', 'her', 'its', 'our', 'their', 'it', 'this', 'that', 'these', 'those', 'so', 'and', 'or', 'some', 'any']);
function lsCloze(n, lines, max) {   // 把句子裡今天的字挖空；看中文意思選
  const words = dayWords(n), main = words.filter(x => !LS_SKIP.has(x.w.toLowerCase())), out = [];
  shuffle(main).forEach(x => {
    if (out.length >= max) return;
    const hits = lines.filter(l => !out.some(o => o.full === l.en) && l.en.split(/\s+/).filter(t => lsNorm(t) === x.w.toLowerCase()).length === 1 && /^[a-z]+$/i.test(x.w));
    if (!hits.length) return;
    const l = shuffle(hits)[0], rx = new RegExp(`(^|[^A-Za-z])${x.w}(?![A-Za-z'’])`, 'i'); if (!rx.test(l.en)) return;
    const ds = shuffle(main.filter(y => y.w !== x.w && /^[a-z]+$/i.test(y.w) && !y.short.includes(x.short) && !x.short.includes(y.short) && !l.en.toLowerCase().split(/[^a-z]+/).includes(y.w.toLowerCase()))).slice(0, 2).map(y => y.w);
    if (ds.length < 2) return;
    out.push({ tag: l.story ? '短文填空' : '單字填空', w: x.w, pic: l.p || sentEmoji(l.en), big: l.en.replace(rx, '$1＿＿＿'), zh: l.zh, opts: [x.w, ...ds], a: x.w, full: l.en, fullZh: l.zh, why: `${x.w}：${x.short}` });
  });
  return out;
}
const lsLines = n => { const s = lsStory(n); return s ? s.s.map(x => ({ ...x, story: 1 })) : dayWords(n).filter(x => EX[x.w]).map(x => ({ en: EX[x.w][0], zh: EX[x.w][1] })); };
const lsRead = n => { const s = lsStory(n); return s ? s.q.map(q => ({ tag: '讀短文', w: '', pic: '', big: q.q, zh: q.zh, opts: [q.a, ...q.w], a: q.a, full: q.a, fullZh: '', peek: s, why: `短文第 ${q.at + 1} 句：${s.s[q.at].en}（${s.s[q.at].zh}）` })) : []; };
const lsFill = (p, x) => ({ tag: '句型填空', w: '', pic: sentEmoji(x.en), big: lsBlank(x.raw), zh: x.zh, opts: [x.a, ...x.w], a: x.a, full: x.en, fullZh: x.zh, why: x.why });
const lsRight = (p, x) => ({ tag: '哪一句對？', w: '', pic: '', big: '哪一句寫對了？', zh: x.zh, opts: [x.en, x.raw.replace(/\[.+?\]/, x.w[0])], a: x.en, full: x.en, fullZh: x.zh, why: x.why });
const lsOne = x => { const k = x.en.match(/^[^.?!]+[.?!]/)[0]; return k.length < x.en.length ? { ...x, en: k, zh: x.zh.match(/^[^。？！]+[。？！]/)[0] } : x; };   // 一問一答的，只排第一句
const lsOrder = (p, x) => ({ tag: '排句子', w: '', ord: 1, pic: sentEmoji(x.en), big: '', zh: x.zh, a: x.en, full: x.en, fullZh: x.zh, why: x.why });
const lsShort = p => p.s.map(lsOne).filter(x => x.en.split(/\s+/).length <= 8 && x.en.split(/\s+/).length >= 3);
function lsTwo(x) { const o = []; for (let k = 0; k < 20 && o.length < 2; k++) distractZh(x).forEach(y => { if (o.length < 2 && !o.includes(y.short)) o.push(y.short); }); return o; }   // 兩個錯的選項，意思不能一樣
function lsWordQ(x, listen) {
  if (listen) return { tag: '聽音選字', w: x.w, pic: '', big: '聽一聽，是哪一個字？', say: x.w, zh: '', opts: [x.w, ...distractEn(x).filter(y => y.w !== x.w).slice(0, 2).map(y => y.w)], a: x.w, full: x.w, fullZh: x.short, why: `${x.w}：${x.short}` };
  return { tag: '單字意思', w: x.w, pic: '', big: x.w, say: x.w, zh: '', opts: [x.short, ...lsTwo(x)], a: x.short, full: x.w, fullZh: x.short, why: `${x.w}：${x.short}` };
}
function lsExam(n) {   // 一共 20 題，一題 5 分
  const p = lsPat(n), pool = shuffle(p.s), read = lsRead(n), cz = lsCloze(n, lsLines(n), read.length ? 4 : 5), ord = shuffle(lsShort(p)).slice(0, 2), fills = pool.filter(x => !ord.some(o => o.raw === x.raw)).slice(0, 3);
  const pt = [...fills.map(x => lsFill(p, x)), lsRight(p, pool[0]), ...ord.map(x => lsOrder(p, x))], need = 20 - read.length - cz.length - pt.length;
  const wq = shuffle(dayWords(n)).slice(0, need).map((x, i) => lsWordQ(x, i % 2));
  return [...wq, ...cz, ...read, ...pt];
}

// ---------- 作答 ----------
let LQ = null;
function lsStart(mode, n) {
  lsStop(); const p = lsPat(n); let list;
  if (mode === 'exam') list = lsExam(n);
  else if (mode === 'story') list = [...lsRead(n), ...lsCloze(n, lsLines(n), 4)];
  else list = [...shuffle(p.s).map(x => lsFill(p, x)), ...shuffle(p.s).slice(0, 2).map(x => lsRight(p, x)), ...shuffle(lsShort(p)).slice(0, 3).map(x => lsOrder(p, x))];
  LQ = { mode, n, list: list.map(q => ({ ...q, os: q.ord ? null : shuffle(q.opts) })), i: 0, items: [], again: new Set() }; lsQ();
}
const LS_NAME = { exam: '考試', story: '短文小測驗', pat: '句型練習' };
function lsQ() {
  const q = LQ.list[LQ.i], ex = LQ.mode === 'exam'; LQ.done = false; LQ.got = []; hush();
  if (q.ord) LQ.bank = shuffle(q.a.split(/\s+/).map((t, id) => ({ t, id })));
  const body = q.ord
    ? `<div class="pic" style="text-align:center">${q.pic}</div><div class="qtext">${esc(q.zh)}</div><div class="hint" style="text-align:center">把單字排成英文句子。</div><div class="sline" id="lsLine"></div><div class="bank" id="lsBank"></div><div class="row" style="justify-content:center"><button class="mini" data-l="undo">⌫ 刪掉一個</button><button class="mini" data-l="clear">重來</button>${ex ? '<button class="mini" data-l="send" id="lsSend" disabled>排好了 ✔</button>' : ''}</div>`
    : `${q.pic ? `<div class="pic" style="text-align:center">${q.pic}</div>` : ''}<div class="qtext" style="margin-bottom:8px">${esc(q.big)}${q.zh ? `<div class="hint" style="font-size:18px">${esc(q.zh)}</div>` : ''}</div>
      <div class="say2"><button class="say sm" data-l="ask">🔊 ${q.tag === '聽音選字' ? '再聽一次' : '念題目'}</button>${q.peek ? ' <button class="mini" data-l="peek">📖 看短文</button>' : ''}</div><div id="lsPeek"></div>
      ${q.os.map((o, i) => `<button class="opt" data-l="opt" data-i="${i}">${esc(o)}</button>`).join('')}`;
  $app.innerHTML = `<section class="box"><div class="qnum">${LS_NAME[LQ.mode]}・${q.tag}・第 ${LQ.i + 1} 題 / 共 ${LQ.list.length} 題</div><div class="prog"><div style="width:${LQ.i / LQ.list.length * 100}%"></div></div>${body}<div class="fb" id="fb"></div><div id="next"></div></section><button class="mini" data-l="leave">先離開</button>`;
  if (q.ord) lsDraw(); if (q.tag === '聽音選字') setTimeout(() => LQ && speak(q.say), 300); scrollTo(0, 0);
}
function lsAsk(q) {
  if (q.say) { speak(q.say); return; }
  const P = t => ({ t, lang: 'en', who: LVOICE }), read = q.peek;
  if (q.tag === '哪一句對？') speakParts(q.os.map(P));
  else speakParts([P(q.big.replace(/＿+/, ' ... ')), ...(read ? q.os.map(P) : [])]);
}
function lsDraw() {
  const B = id => LQ.bank.find(b => b.id === id).t;
  $('lsLine').innerHTML = LQ.got.map(id => `<button class="stile put" data-l="ungot" data-i="${id}">${esc(B(id))}</button>`).join('');
  $('lsBank').innerHTML = LQ.bank.map(b => `<button class="stile" data-l="bank" data-i="${b.id}" ${LQ.got.includes(b.id) ? 'disabled' : ''}>${esc(b.t)}</button>`).join('');
  const s = $('lsSend'); if (s) s.disabled = LQ.got.length < LQ.bank.length;
}
const lsMine = () => LQ.got.map(id => LQ.bank.find(b => b.id === id).t).join(' ');
function lsAnswer(given) {
  if (LQ.done) return; LQ.done = true; hush();
  const q = LQ.list[LQ.i], ok = given === q.a; LQ.items.push({ q, ok, given });
  const last = () => LQ.i >= LQ.list.length - 1;
  if (LQ.mode === 'exam') {   // 考試：先不說對錯，考完一起看
    document.querySelectorAll('.opt').forEach((b, i) => { b.disabled = true; if (q.os[i] === given) b.style.borderColor = '#2f80ed'; });
    $('fb').innerHTML = '<span style="color:#2f80ed">✏️ 寫好了</span>';
  } else {
    document.querySelectorAll('.opt').forEach((b, i) => { b.disabled = true; if (q.os[i] === q.a) b.classList.add('right'); else if (q.os[i] === given) b.classList.add('wrong'); });
    if (q.ord) document.querySelectorAll('#lsLine .stile').forEach(b => b.classList.add(ok ? 'good' : 'bad'));
    if (!ok && !LQ.again.has(q.full + q.tag)) { LQ.again.add(q.full + q.tag); LQ.list.push({ ...q, os: q.os && shuffle(q.os), re: 1 }); }   // 答錯的，最後再練一次
    $('fb').innerHTML = `${ok ? '<span style="color:#2e7d32">✔ 答對了！太棒了！</span>' : '<span style="color:#b26a00">再看一下：</span>'}<div style="font-size:21px;margin-top:6px"><b>${kar(q.full)}</b>${q.fullZh ? `<div class="hint" style="font-size:18px">${kar(q.fullZh)}</div>` : ''}</div><div class="ls-why">💡 ${esc(q.why)}</div>`;
    speakParts([{ t: q.full, lang: 'en', who: LVOICE }, { t: q.fullZh, lang: 'zh', who: LVOICE }]);
  }
  $('next').innerHTML = `<button class="big ${last() ? 'green' : ''}" data-l="next" style="text-align:center">${last() ? (LQ.mode === 'exam' ? '交卷 ✔' : '做完了 ✔') : '下一題 ▶'}</button>`;
  $('next').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function lsDone() {
  hush(); const { mode, n } = LQ, first = LQ.items.filter(x => !x.q.re), right = first.filter(x => x.ok).length, total = first.length, bad = first.filter(x => !x.ok), t = new Date().toISOString(), p = pg(n), pts = Math.round(right / total * 100);
  if (mode === 'exam') {
    p.exam = Math.max(p.exam || 0, pts);
    quiz.data.tests.push({ id: t, date: today(), day: n, kind: 'exam', total, right, items: first.map(x => ({ w: x.q.w || x.q.full, type: x.q.tag, ok: x.ok, ans: x.given })) }); quiz.save();
    first.forEach(x => { if (!x.q.w) return; const s = ws(x.q.w); s.last = today(); if (x.ok) s.right++; else { s.wrong++; s.box = 0; s.due = addDays(today(), 1); } });   // 考錯的單字，明天複習
  } else p[mode] = `${right}／${total}`;
  prac.data.sessions.push({ t, day: n, kind: mode, n: total, right }); prac.data.sessions = prac.data.sessions.slice(-1500); plan.save(); prac.save();
  const r = right / total;
  $app.innerHTML = `<section class="box"><div class="msg">${r >= .9 ? '🌟' : r >= .7 ? '👍' : '💪'} ${LS_NAME[mode]}完成！</div><div class="score">${mode === 'exam' ? pts + ' 分' : right + ' / ' + total}</div><div class="msg">${r >= .9 ? '太棒了！' : r >= .7 ? '很好！' : '有進步！再練幾次就會了'}</div>${mode === 'exam' ? `<div class="hint" style="text-align:center">答對 ${right} 題，一共 ${total} 題</div>` : ''}</section>
    ${bad.length ? `<section class="box"><h2>再看一次這 ${bad.length} 題</h2>${bad.map(x => `<div class="ls-bad"><div class="hint">${x.q.tag}${x.q.ord || x.q.say === x.q.big ? '' : '：' + esc(x.q.big)}</div><b>${esc(x.q.full)}</b> <button class="say sm" data-l="again" data-t="${esc(x.q.full)}">🔊</button><div>${esc(x.q.fullZh)}</div><div class="ls-why">💡 ${esc(x.q.why)}</div></div>`).join('')}</section>` : '<section class="box"><div class="msg">全部答對 🎉</div></section>'}
    <button class="big alt" data-l="${mode === 'story' ? 'storyq' : mode === 'pat' ? 'patq' : 'exam'}" style="text-align:center">再做一次</button><button class="big green" data-act="home" style="text-align:center">回首頁</button>`;
  LS.cur = { ...(LS.cur || {}), n }; LQ = null; scrollTo(0, 0);
}

// ---------- 句型說明 ----------
function patPage(n) {
  const p = lsPat(n); lsStop(); LS.cur = { n, p };
  $app.innerHTML = `<section class="box"><div class="qnum">第 ${n} 天・國中句型</div><h2 style="font-size:26px;margin:4px 0">${esc(p.t)}</h2><div style="font-size:20px;line-height:1.6">${esc(p.r)} <button class="say sm" data-l="rule">🔊</button></div>
    ${p.m.split('｜').map(m => `<div class="ls-f">${m.split('＋').map(x => `<span>${esc(x.trim())}</span>`).join('<i>＋</i>')}</div>`).join('')}
    <div class="ls-x"><div>❌ <s>${esc(p.bad)}</s></div><div>✅ <b>${esc(p.good)}</b></div></div></section>
  <section class="box"><h2>看句子</h2>${p.s.map(x => `<div class="ls-s" data-l="ex" data-t="${esc(x.en)}" data-z="${esc(x.zh)}"><div class="ls-p">${sentEmoji(x.en, 2) || '💬'}</div><div class="ls-t"><div class="ls-en">${kar(x.en)}</div><div class="ls-zh">${kar(x.zh)}</div><div class="ls-why">💡 ${esc(x.why)}</div></div></div>`).join('')}</section>
  <button class="big green" data-l="patq" style="text-align:center">看完了，開始練習 ▶</button><button class="big alt" data-act="home" style="text-align:center">回首頁</button>`;
  scrollTo(0, 0);
}

document.addEventListener('visibilitychange', () => { if (document.hidden && LP.on) { lsStop(); lsBtn(); } });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-l]'); if (!b || b.disabled) return;
  const d = b.dataset, n = LS.cur && !['story', 'pat', 'exam'].includes(d.l) ? LS.cur.n : (LS.cur && !document.getElementById('dayPick') ? LS.cur.n : getView());
  switch (d.l) {
    case 'story': storyPage(n); break;
    case 'pat': patPage(n); break;
    case 'exam': LS.cur = { n }; lsStart('exam', n); break;
    case 'storyq': lsStart('story', n); break;
    case 'patq': lsStart('pat', n); break;
    case 'play': if (LP.on) { lsStop(); lsBtn(); } else lsRun(); break;
    case 'restart': LP.i = 0; lsRun(); break;
    case 'zh': { const s = document.querySelector('.ls-story'), off = s.classList.toggle('nozh'); b.textContent = off ? '看中文' : '藏中文'; break; }
    case 'line': LP.on = false; LP.i = +d.i; lsPlayLine(LP.i, () => { lsMark(-1); }); lsBtn(); break;
    case 'ex': speakParts([{ t: d.t, lang: 'en', who: LVOICE }, { t: d.z, lang: 'zh', who: LVOICE }]); break;
    case 'rule': speakParts([{ t: LS.cur.p.r, lang: 'zh', who: LVOICE }]); break;
    case 'again': speakParts([{ t: d.t, lang: 'en', who: LVOICE }]); break;
    case 'ask': lsAsk(LQ.list[LQ.i]); break;
    case 'peek': { const el = $('lsPeek'); el.innerHTML = el.innerHTML ? '' : `<div class="mkhint" style="margin-bottom:10px;font-size:19px">${LQ.list[LQ.i].peek.s.map(x => esc(x.en)).join('<br>')}</div>`; break; }
    case 'opt': lsAnswer(LQ.list[LQ.i].os[+d.i]); break;
    case 'bank': if (!LQ.done) { LQ.got.push(+d.i); lsDraw(); if (LQ.mode !== 'exam' && LQ.got.length === LQ.bank.length) lsAnswer(lsMine()); } break;
    case 'ungot': if (!LQ.done) { LQ.got = LQ.got.filter(x => x !== +d.i); lsDraw(); } break;
    case 'undo': if (!LQ.done) { LQ.got.pop(); lsDraw(); } break;
    case 'clear': if (!LQ.done) { LQ.got = []; lsDraw(); } break;
    case 'send': b.disabled = true; lsAnswer(lsMine()); break;
    case 'next': LQ.i++; LQ.i < LQ.list.length ? lsQ() : lsDone(); break;
    case 'leave': if (confirm('先離開？這一次不會記錄喔')) { LQ = null; home(); } break;
  }
});
