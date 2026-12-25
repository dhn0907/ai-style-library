#!/usr/bin/env node
// Mở bản đã build bằng Chrome headless và thử như người dùng, ở 1300px và 390px, nền sáng và tối.
// Dùng: npm run build && npm run check:ui [-- thư_mục_lưu_ảnh]   (CHROME=/đường/dẫn/chrome nếu cần)
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { STYLES, TAT_CA } from '../src/data/library.ts';
import { TAM_AN } from '../src/data/demo.ts';

const dist = path.join(import.meta.dirname, '..', 'dist');
const tmp = (p) => fs.mkdtempSync(path.join(os.tmpdir(), p));
const anh = path.resolve(process.argv[2] || tmp('asl-anh-'));
fs.mkdirSync(anh, { recursive: true });

const MIME = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', md: 'text/markdown; charset=utf-8', mp4: 'video/mp4' };
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  const f = path.join(dist, u === '/' ? 'index.html' : u);
  if (!f.startsWith(dist + path.sep) || !fs.existsSync(f)) return r.writeHead(404).end();
  const type = MIME[path.extname(f).slice(1)] || 'application/octet-stream';
  const buf = fs.readFileSync(f);
  const m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || '');
  if (!m) return r.writeHead(200, { 'content-type': type, 'accept-ranges': 'bytes' }).end(buf);
  const [a, b] = [+m[1], m[2] ? +m[2] : buf.length - 1];
  r.writeHead(206, { 'content-type': type, 'accept-ranges': 'bytes', 'content-range': `bytes ${a}-${b}/${buf.length}` }).end(buf.subarray(a, b + 1));
});
await new Promise((k) => srv.listen(0, '127.0.0.1', k));
const base = `http://127.0.0.1:${srv.address().port}`;

const chrome = spawn(
  process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', '--remote-debugging-port=0', '--no-first-run', '--disable-extensions', `--user-data-dir=${tmp('asl-chrome-')}`, 'about:blank'],
  { stdio: ['ignore', 'ignore', 'pipe'] },
);
const ket = (c) => (chrome.kill(), srv.close(), process.exit(c));
setTimeout(() => (console.error('Quá 90 giây, dừng.'), ket(1)), 90000).unref();
const wsUrl = await new Promise((k, no) => {
  let b = '';
  chrome.on('error', no);
  chrome.stderr.on('data', (d) => {
    const m = (b += d).match(/ws:\/\/\S+/);
    if (m) k(m[0]);
  });
});
const ws = new WebSocket(wsUrl);
await new Promise((k) => (ws.onopen = k));
let so = 0;
const cho = new Map();
const nghe = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (!m.id) return nghe.forEach((f) => f(m));
  const [k, no] = cho.get(m.id);
  cho.delete(m.id);
  m.error ? no(new Error(m.error.message)) : k(m.result);
};
const cmd = (method, params = {}, sessionId) =>
  new Promise((k, no) => (cho.set(++so, [k, no]), ws.send(JSON.stringify({ id: so, method, params, sessionId }))));
const nghi = (ms) => new Promise((k) => setTimeout(k, ms));

let dat = 0;
const hong = [];
const ok = (dung, ten) => (dung ? dat++ : hong.push(ten));
const mangHong = new Set();

async function trang(ten, url, { w = 1300, h = 900, dark = false, init = '', chan } = {}) {
  const { browserContextId } = await cmd('Target.createBrowserContext');
  const { targetId } = await cmd('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await cmd('Target.attachToTarget', { targetId, flatten: true });
  const c = (m, p) => cmd(m, p, sessionId);
  await cmd('Browser.grantPermissions', { origin: base, browserContextId, permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'] });
  const tai = tmp('asl-tai-');
  await cmd('Browser.setDownloadBehavior', { behavior: 'allow', browserContextId, downloadPath: tai });
  const loi = [];
  nghe.push((m) => {
    if (m.sessionId !== sessionId) return;
    if (m.method === 'Runtime.exceptionThrown') loi.push(m.params.exceptionDetails.exception?.description);
    if (m.method === 'Runtime.consoleAPICalled' && /error|warning/.test(m.params.type)) loi.push(JSON.stringify(m.params.args.map((a) => a.value)));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') {
      const { url: u = '', text } = m.params.entry;
      // Ảnh/clip ngoài hỏng là do máy chủ khác: báo riêng, không tính là lỗi của app
      u && !u.startsWith(base) ? chan || mangHong.add(`${u.split('?')[0]} (${text})`) : loi.push(`${text} ${u}`);
    }
  });
  for (const d of ['Page', 'Runtime', 'Log']) await c(d + '.enable');
  await c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: w < 500 ? 2 : 1, mobile: w < 500 });
  await c('Emulation.setFocusEmulationEnabled', { enabled: true });
  if (chan) {
    // Giữ yêu cầu (không trả lời) hoặc cho hỏng ngay, để thử lúc clip ngoài chưa tải được
    nghe.push((m) => m.sessionId === sessionId && m.method === 'Fetch.requestPaused' && chan.hong && c('Fetch.failRequest', { requestId: m.params.requestId, errorReason: 'Failed' }).catch(() => {}));
    await c('Fetch.enable', { patterns: [{ urlPattern: chan.mau }] });
  }
  const nen = dark ? `try{localStorage.getItem('ai-style-library-theme-v1')||localStorage.setItem('ai-style-library-theme-v1','dark')}catch{}` : '';
  await c('Page.addScriptToEvaluateOnNewDocument', { source: nen + init });
  const js = async (e) => {
    const r = await c('Runtime.evaluate', {
      expression: `(async()=>{const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],nut=t=>$$('button').find(b=>b.textContent.includes(t)||b.getAttribute('aria-label')?.includes(t));${e}})()`,
      awaitPromise: true, returnByValue: true, userGesture: true,
    });
    if (r.exceptionDetails) throw new Error(`${ten}: ${e.slice(0, 90)} → ${r.exceptionDetails.exception?.description}`);
    return r.result.value;
  };
  const doi = async (dk, tenDk, ms = 8000) => {
    for (const het = Date.now() + ms; Date.now() < het; await nghi(40)) if (await js(`return !!(${dk})`).catch(() => false)) return ok(true);
    ok(false, `${ten}: không thấy ${tenDk}`);
  };
  const mo = async (u) => {
    await c('Page.navigate', { url: 'about:blank' });
    await nghi(60);
    await c('Page.navigate', { url: u });
    await doi(`$('article')`, 'thẻ nào');
  };
  const go = async (t) => {
    await js(`const e=$('input[type=text]');e.focus();e.select()`);
    t ? await c('Input.insertText', { text: t }) : await js(`nut('Tất cả');const x=$('input[type=text]').parentElement.querySelector('button');x&&x.click()`);
    await nghi(80);
  };
  const phim = async (key) => {
    for (const type of ['keyDown', 'keyUp']) await c('Input.dispatchKeyEvent', { type, key, code: key, windowsVirtualKeyCode: 27 });
    await nghi(150);
  };
  const chup = async (f) => {
    await nghi(300);
    fs.writeFileSync(path.join(anh, f), Buffer.from((await c('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
  };
  const vua = async (o) => ok(await js('return document.documentElement.scrollWidth<=innerWidth'), `${ten}: tràn ngang ở ${o}`);
  const xong = () => ok(!loi.length, `${ten}: lỗi console: ${loi.join(' | ')}`);
  await mo(url);
  return { js, doi, mo, go, phim, chup, vua, xong, tai };
}

const TABS = { 'Tự sáng tạo': 'custom', 'Ảnh AI': 'image', 'Video AI': 'video', 'Explainer 3D': 'explainer', 'Art Motion': 'artmotion', Stickman: 'stickman' };
const soMau = (c) => STYLES.filter((s) => s.category === c).length;
const tab = (t) => `[...document.querySelectorAll('section button.rounded-full')].find(b=>b.textContent.startsWith(${JSON.stringify(t)})).click();await new Promise(k=>setTimeout(k,60));`;
const hetThe = `for(let b;b=nut('Xem thêm');){b.click();await new Promise(k=>setTimeout(k,30))}`;
const tenThe = `return $$('article h3').map(h=>h.textContent)`;
const DOC = 'ai-vid-ugc-handheld-9x16';
// Không còn mẫu dọc nào đang hiện: đưa clip dọc vào như mẫu tự thêm để vẫn thử được khung 9:16
const MAU_DOC = { ...TAT_CA.find((s) => s.id === DOC), id: 'thu-clip-doc', tag: '@thu-clip-doc', nameVi: 'Clip dọc để thử' };
const THEM_DOC = `try{localStorage.setItem('ai-style-library-custom-v1',${JSON.stringify(JSON.stringify([MAU_DOC]))})}catch{}`;

async function nhomVaTim() {
  const p = await trang('nhóm và tìm', base + '/');
  ok(await p.js(`return document.body.textContent.includes('${STYLES.length} phong cách')`), 'tổng số lấy từ dữ liệu');
  for (const t of ['Art Motion', 'Stickman', 'Explainer 3D', 'Stickman', 'Art Motion', 'Ảnh AI', 'Video AI', 'Tự sáng tạo', 'Stickman']) {
    const n = await p.js(tab(t) + hetThe + `return $$('article').length`);
    ok(n === soMau(TABS[t]), `nhóm ${t}: hiện ${n}, đúng là ${soMau(TABS[t])}`);
  }
  await p.js(tab('Tất cả'));
  for (const [a, b] of [['ban do', 'bản đồ'], ['so lieu', 'số liệu'], ['quang cao', 'quảng cáo']]) {
    await p.go(a);
    const x = await p.js(hetThe + tenThe);
    await p.go(b);
    const y = await p.js(hetThe + tenThe);
    ok(x.length > 5 && x.join() === y.join(), `tìm "${a}" (${x.length}) khác "${b}" (${y.length})`);
  }
  for (const [q, can] of [['Editorial Halftone', 'Bản đồ nổi và hạt in báo chí'], ['@art-01-cave', 'Tranh hang động tiền sử'], ['truot van', 'Phim tài liệu lên đỉnh rồi lụi tàn'], ['UGC', 'KOC / Reviewer Cầm Sản Phẩm Nói Tự Nhiên']]) {
    await p.go(q);
    const r = await p.js(tenThe);
    ok(r.includes(can), `tìm "${q}" không ra "${can}"`);
  }
  await p.go('tiền');
  const tien = await p.js(hetThe + tenThe);
  ok(tien.includes('Sơ đồ hai hướng dòng tiền') && !tien.some((t) => /tiến hóa|tiền sử/.test(t)), 'tìm "tiền" ra nhầm: ' + tien.join(', '));
  await p.go('so sánh');
  ok(/so sánh/i.test((await p.js(tenThe))[0]), 'tìm "so sánh" không ra tên khớp trước');
  await p.go('');
  ok(await p.js(`return !$$('article').some(a=>a.textContent.includes('Chưa thử')||a.textContent.includes('Editorial Halftone'))`), 'thẻ gọn, không nhãn Chưa thử');
  await p.go('zzzz');
  ok(await p.js(`return document.body.textContent.includes('Không tìm thấy')`), 'báo khi không có kết quả');
  p.xong();
}

async function thichVaLink() {
  const p = await trang('thích và link', base + '/');
  await p.js(tab('Explainer 3D') + `nut('Yêu thích ').click()`);
  const ten = await p.js(`return $('article h3').textContent`);
  await p.js(`$('article').click()`);
  await p.doi(`$('h2')`, 'chi tiết');
  ok(await p.js(`return $('h2').textContent===${JSON.stringify(ten)}&&location.hash.startsWith('#/mau/ev-')`), 'mở thẻ đổi địa chỉ');
  ok(await p.js(`return !!nut('Đã thích')`), 'chi tiết nhớ yêu thích');
  ok(await p.js(`return document.body.textContent.includes('Dán prompt vào Claude hoặc công cụ viết code, không dán vào Flow/Grok.')&&document.body.textContent.includes('Chưa thử: ')`), 'chỉ chỗ dán và ghi Chưa thử');
  await p.js(`nut('Chép link').click()`);
  await nghi(150);
  const link = await p.js(`return navigator.clipboard.readText()`);
  ok(link === (await p.js('return location.href')), 'chép link đúng: ' + link);
  await p.js('history.back()');
  await p.doi(`!$('h2')&&$('article')`, 'thư viện sau khi Back');
  ok(await p.js(`return $('article h3').textContent===${JSON.stringify(ten)}`), 'Back giữ nguyên nhóm đang xem');
  await p.js(`$('article').click()`);
  await p.phim('Escape');
  await p.phim('Escape');
  await p.doi(`!$('h2')&&!location.hash&&$('article')`, 'thư viện sau khi bấm Esc hai lần');
  await p.mo(link);
  ok(await p.js(`return $('h2')?.textContent===${JSON.stringify(ten)}`), 'mở link vào đúng mẫu');
  await p.js(tab('Yêu thích'));
  ok(await p.js(`return $$('article').length===1`), 'yêu thích còn sau khi tải lại');
  await p.js('history.back()');
  await p.doi(`!$('h2')&&$('article')`, 'thư viện khi Back từ link mở thẳng');
  await p.js(`nut('Bỏ thích').click()`);
  await p.doi(`document.body.textContent.includes('Chưa có mẫu yêu thích')`, 'lời nhắn khi chưa thích mẫu nào');
  await p.mo(base + '/#/mau/khong-co');
  await p.doi(`!$('h2')&&!location.hash&&document.body.textContent.includes('Không tìm thấy mẫu')`, 'báo link sai');
  await p.mo(`${base}/#/mau/veo-koc-product-review`);
  ok(await p.js(`return document.body.textContent.includes('Dán vào một trong các công cụ: Veo 3.1')`), 'Video AI ghi công cụ theo dữ liệu');
  await p.js(`nut('Đóng').click();await new Promise(k=>setTimeout(k,200));nut('Thêm phong cách').click()`);
  await p.doi(`document.body.textContent.includes('chỉ lưu trên trình duyệt này')`, 'ghi chú ở form thêm mẫu');
  ok(await p.js(`return $('meta[name=robots]').content.includes('noindex')&&(await fetch($('link[rel=icon]').href)).ok`), 'noindex và favicon');
  p.xong();
}

async function copyChoAi() {
  const p = await trang('Copy cho AI', base + '/');
  await p.js(tab('Explainer 3D'));
  await p.go('Frosted CLI');
  await p.js(`await navigator.clipboard.writeText('chưa chép');nut('Copy cho AI').click()`);
  await p.doi(`(await navigator.clipboard.readText()).startsWith('Claude, ')`, 'thẻ chép vào bảng nhớ tạm');
  const the = await p.js(`return navigator.clipboard.readText()`);
  ok(the.startsWith('Claude, ') && the.includes('[CHỦ ĐỀ CỦA BẠN]') && the.includes('Frosted CLI Walkthrough') && !(await p.js(`return location.hash`)), 'thẻ chép đoạn cho AI: ' + the);
  await p.mo(base + '/#/mau/ev-cli-terminal-launch');
  await p.doi(`$('.fixed h2')`, 'chi tiết để copy');
  // Xóa bảng nhớ tạm rồi chỉ bấm nút trong chi tiết, không bấm nút của thẻ phía sau
  await p.js(`await navigator.clipboard.writeText('chưa chép')`);
  await p.js(`$$('.fixed button').find(b=>b.textContent.includes('Copy cho AI')).click()`);
  await p.doi(`await navigator.clipboard.readText()===${JSON.stringify(the)}`, 'chi tiết chép cùng nội dung với thẻ');
  // Mọi link trong đoạn, của mọi mẫu đang hiện: link trong app phải mở được (link ngoài do check:links kiểm)
  const noiBo = STYLES.flatMap((s) => [s.demoTrangUrl, s.demoVideoUrl, s.previewUrl, s.fileTai?.clip, s.fileTai?.anh, `/styles/${s.id}/STYLE.md`]).filter((u) => u?.startsWith('/'));
  const xau = [];
  await Promise.all(Array.from({ length: 8 }, async () => { for (let u; (u = noiBo.pop()); ) if (!(await fetch(base + u)).ok) xau.push(u); }));
  ok(!xau.length, 'link chết: ' + xau.join(', '));
  await p.mo(`${base}/#/mau/${Object.keys(TAM_AN)[0]}`);
  await p.doi(`!$('h2')&&!location.hash&&$('article')&&document.body.textContent.includes('đang tạm ẩn')`, 'lời báo mẫu tạm ẩn');
  p.xong();
}

const DAU_FILE = { mp4: (b) => b.subarray(4, 8).toString() === 'ftyp', jpg: (b) => b[0] === 0xff && b[1] === 0xd8, png: (b) => b.subarray(1, 4).toString() === 'PNG', gif: (b) => b.subarray(0, 4).toString() === 'GIF8', webp: (b) => b.subarray(8, 12).toString() === 'WEBP' };
/** Bấm tải thật một mẫu ở mỗi nhóm rồi đọc file tải về. */
async function taiMau() {
  const p = await trang('tải mẫu', base + '/');
  for (const [id, duoi] of [['boss-notebook-cream-grid', 'mp4 jpg'], ['ai-img-case-81', 'jpg'], ['cb-tokyo-kawaii-travel-collage-poster-style', 'jpg'], ['ev-bento-keynote', 'mp4 jpg'], ['ev-vox-halftone', 'webp jpg'], ['art-01-cave', 'jpg'], ['stickman-a1', 'gif jpg']]) {
    await p.mo(`${base}/#/mau/${id}`);
    const nutTai = await p.js(`return $$('.fixed button').map(b=>b.textContent).filter(t=>/^Tải (clip|ảnh) mẫu/.test(t))`);
    ok(nutTai.length === duoi.split(' ').length, `${id}: nút tải ${nutTai}`);
    for (const t of nutTai) {
      const truoc = new Set(fs.readdirSync(p.tai));
      await p.js(`$$('.fixed button').find(b=>b.textContent===${JSON.stringify(t)}).click()`);
      await p.doi(`$('.fixed [role=status]').textContent.includes('Đã tải')||$('.fixed [role=status]').textContent.includes('Không tải')`, `${id} tải xong`, 25000);
      let f;
      for (let i = 0; i < 50 && !(f = fs.readdirSync(p.tai).find((x) => !truoc.has(x) && !/crdownload|^\.|\.tmp$/.test(x))); i++) await nghi(100);
      // Chrome tạo tên file trước khi ghi xong: chờ có nội dung và cỡ file đứng yên
      const co = () => (f ? fs.statSync(path.join(p.tai, f)).size : 0);
      for (let i = 0, truocDo = -1; f && i < 50 && (!co() || co() !== truocDo); i++) (truocDo = co()), await nghi(100);
      const buf = f ? fs.readFileSync(path.join(p.tai, f)) : Buffer.alloc(0);
      const d = f?.split('.').pop();
      ok(buf.length > 5000 && duoi.includes(d) && DAU_FILE[d]?.(buf), `${id} ${t}: file "${f}" ${buf.length} byte sai định dạng hoặc rỗng`);
      if (f) console.log(`Tải thử ${id}: ${f} (${Math.round(buf.length / 1024)} KB)`);
    }
  }
  await p.mo(base + '/#/mau/veo-asmr-glass-fruit');
  ok(await p.js(`return !!$('[data-chan-tai] a')&&!$$('.fixed button').some(b=>b.textContent.startsWith('Tải '))`), 'mẫu bị chặn tải: có lời báo, không có nút hỏng');
  p.xong();
  console.log('File tải thử:', p.tai);
}

/** Clip veo nằm ở GitHub: giữ yêu cầu để xem dòng chờ, rồi cho hỏng để xem lời báo và link gốc. */
async function chuClip(w, h) {
  const veo = STYLES.find((s) => s.id === 'veo-nike-sport-commercial');
  for (const [kieu, chu] of [['cho', 'Đang tải clip'], ['loi', 'Không tải được clip']]) {
    const p = await trang(`clip ${kieu} ${w}`, base + '/', { w, h, chan: { mau: 'https://github.com/user-attachments/*', hong: kieu === 'loi' } });
    await p.js(tab('Video AI'));
    const the = `$$('article').filter(a=>[...a.querySelectorAll('[role=status]')].some(e=>e.textContent.includes('${chu}'))).length`;
    await p.doi(`${the}===${STYLES.filter((s) => s.id.startsWith('veo-')).length}`, `"${chu}" trên mọi thẻ veo`);
    if (kieu === 'loi') ok(await p.js(`return $$('article [role=status] a').every(a=>a.href.startsWith('https://github.com/')&&a.target==='_blank')`), 'thẻ lỗi có link gốc');
    await p.vua('thẻ ' + chu);
    await p.js(`scrollTo(0,${w < 500 ? 520 : 330})`);
    await p.chup(`clip-${kieu}-the-${w}.png`);
    await p.mo(`${base}/#/mau/${veo.id}`);
    await p.doi(`$('.fixed [role=status]')?.textContent.includes('${chu}')`, `"${chu}" trong chi tiết`);
    if (kieu === 'loi') ok(await p.js(`return $('.fixed [role=status] a').href===${JSON.stringify(veo.sourceUrl)}`), 'chi tiết lỗi có link gốc');
    await p.chup(`clip-${kieu}-chi-tiet-${w}.png`);
    p.xong();
  }
}

async function chanLuuTru() {
  const p = await trang('chặn localStorage', base + '/', { init: `Object.defineProperty(window,'localStorage',{get(){throw new DOMException('chặn','SecurityError')}});` });
  await p.js(`nut('Yêu thích ').click();` + tab('Yêu thích'));
  ok(await p.js(`return $$('article').length===1`), 'yêu thích vẫn chạy khi localStorage bị chặn');
  p.xong();
}

async function giaoDien(w, h, dark) {
  const ma = `${w}-${dark ? 'toi' : 'sang'}`;
  const p = await trang(ma, base + '/', { w, h, dark, init: THEM_DOC });
  await p.vua('trang đầu');
  for (const [t, f] of [['Video AI', 'video'], ['Explainer 3D', 'explainer'], ['Art Motion', 'art-motion'], ['Stickman', 'stickman']]) {
    await p.js(tab(t) + `scrollTo(0,${w < 500 ? 520 : 330})`);
    // Ảnh động nặng: chỉ cần đã hiện, không chờ tải hết mọi khung
    await p.doi(`$$('article img').slice(0,2).every(i=>i.naturalWidth)`, `hình nhóm ${t}`, 20000);
    await p.vua('nhóm ' + t);
    await p.chup(`luoi-${f}-${ma}.png`);
  }
  ok(await p.js(tab('Tất cả') + hetThe + `return !document.body.textContent.includes('Chưa có hình mẫu')`), `${ma}: còn thẻ chưa có hình`);
  for (const [id, f] of [[MAU_DOC.id, 'doc'], ['ev-bento-keynote', 'demo-cu'], ['ev-vox-halftone', 'ngang'], ['veo-asmr-glass-fruit', 'veo'], ['ai-img-case-99', 'anh']]) {
    await p.mo(`${base}/#/mau/${id}`);
    const M = `$('.fixed video, .fixed .overflow-hidden img')`;
    {
      await p.doi(`(${M}).readyState>=2||(${M}).naturalWidth`, `media ${id}`, 12000);
      await nghi(150);
      const d = await p.js(`const m=${M},r=m.getBoundingClientRect(),k=m.parentElement.getBoundingClientRect();return{fit:getComputedStyle(m).objectFit,tl:(m.videoWidth||m.naturalWidth)/(m.videoHeight||m.naturalHeight),trong:r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth&&r.height<=k.height+1,h:r.height}`);
      ok(d.fit === 'contain' && d.trong && d.h > 150, `${ma}: ${id} bị cắt ${JSON.stringify(d)}`);
      if (id === MAU_DOC.id) ok(d.tl < 1 && d.h > 300, `${ma}: clip dọc quá nhỏ ${JSON.stringify(d)}`);
    }
    const nhan = await p.js(`const v=$('.fixed video');return v&&{giay:v.duration,chu:[...v.parentElement.querySelectorAll('span')].map(e=>e.textContent.trim()).find(t=>/Video$/.test(t))}`);
    if (nhan) ok(nhan.chu === (nhan.giay <= 6 ? '5s Video' : 'Video'), `${ma}: nhãn clip ${id} sai ${JSON.stringify(nhan)}`);
    await p.vua('chi tiết ' + id);
    ok(await p.js(`const m=$('.fixed .max-w-3xl');return m.scrollWidth<=m.clientWidth`), `${ma}: chi tiết ${id} tràn ngang`);
    await p.chup(`chi-tiet-${f}-${ma}.png`);
  }
  p.xong();
}

// Hai bài dùng bảng nhớ tạm chung của máy nên phải chạy lần lượt
const viec = [nhomVaTim(), thichVaLink().finally(copyChoAi), chanLuuTru(), chuClip(1300, 900), chuClip(390, 844), taiMau(), giaoDien(1300, 900, false), giaoDien(1300, 900, true), giaoDien(390, 844, false), giaoDien(390, 844, true)];
for (const r of await Promise.allSettled(viec)) if (r.status === 'rejected') hong.push(String(r.reason));
if (mangHong.size) console.log(`Ảnh/clip ngoài không tải được (${mangHong.size}):\n- ${[...mangHong].join('\n- ')}`);
console.log(`Ảnh chụp: ${anh}`);
if (hong.length) console.error(`Hỏng ${hong.length}, đạt ${dat}:\n- ${hong.join('\n- ')}`);
else console.log(`Giao diện đạt ${dat} kiểm tra.`);
ket(hong.length ? 1 : 0);
