#!/usr/bin/env node
// Mở bản đã build bằng Chrome headless và thử như người dùng, ở 1300px và 390px, nền sáng và tối.
// Dùng: npm run build && npm run check:ui [-- thư_mục_lưu_ảnh]   (CHROME=/đường/dẫn/chrome nếu cần)
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { STYLES } from '../src/data/library.ts';

const dist = path.join(import.meta.dirname, '..', 'dist');
const tmp = (p) => fs.mkdtempSync(path.join(os.tmpdir(), p));
const anh = path.resolve(process.argv[2] || tmp('asl-anh-'));
fs.mkdirSync(anh, { recursive: true });

const MIME = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', mp4: 'video/mp4' };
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

async function trang(ten, url, { w = 1300, h = 900, dark = false, init = '' } = {}) {
  const { browserContextId } = await cmd('Target.createBrowserContext');
  const { targetId } = await cmd('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await cmd('Target.attachToTarget', { targetId, flatten: true });
  const c = (m, p) => cmd(m, p, sessionId);
  await cmd('Browser.grantPermissions', { origin: base, browserContextId, permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'] });
  const loi = [];
  nghe.push((m) => {
    if (m.sessionId !== sessionId) return;
    if (m.method === 'Runtime.exceptionThrown') loi.push(m.params.exceptionDetails.exception?.description);
    if (m.method === 'Runtime.consoleAPICalled' && /error|warning/.test(m.params.type)) loi.push(JSON.stringify(m.params.args.map((a) => a.value)));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') {
      const { url: u = '', text } = m.params.entry;
      // Ảnh/clip ngoài hỏng là do máy chủ khác: báo riêng, không tính là lỗi của app
      u && !u.startsWith(base) ? mangHong.add(`${u.split('?')[0]} (${text})`) : loi.push(`${text} ${u}`);
    }
  });
  for (const d of ['Page', 'Runtime', 'Log']) await c(d + '.enable');
  await c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: w < 500 ? 2 : 1, mobile: w < 500 });
  await c('Emulation.setFocusEmulationEnabled', { enabled: true });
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
  return { js, doi, mo, go, phim, chup, vua, xong };
}

const TABS = { 'Tự sáng tạo': 'custom', 'Ảnh AI': 'image', 'Video AI': 'video', 'Explainer 3D': 'explainer', 'Art Motion': 'artmotion', Stickman: 'stickman' };
const soMau = (c) => STYLES.filter((s) => s.category === c).length;
const tab = (t) => `[...document.querySelectorAll('section button.rounded-full')].find(b=>b.textContent.startsWith(${JSON.stringify(t)})).click();await new Promise(k=>setTimeout(k,60));`;
const hetThe = `for(let b;b=nut('Xem thêm');){b.click();await new Promise(k=>setTimeout(k,30))}`;
const tenThe = `return $$('article h3').map(h=>h.textContent)`;
const DOC = 'ai-vid-ugc-handheld-9x16';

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
  for (const [q, can] of [['Editorial Halftone', 'Bản đồ nổi và hạt in báo chí'], ['@art-01-cave', 'Tranh hang động tiền sử'], ['truot van', 'Phim tài liệu lên đỉnh rồi lụi tàn'], ['UGC', 'Quay Tay Điện Thoại UGC 9:16 (Affiliate)']]) {
    await p.go(q);
    const r = await p.js(tenThe);
    ok(r.includes(can), `tìm "${q}" không ra "${can}"`);
  }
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
  ok(await p.js(`return document.body.textContent.includes('Dán vào Claude hoặc công cụ viết code, không dán vào Flow/Grok.')&&document.body.textContent.includes('Chưa thử: ')`), 'chỉ chỗ dán và ghi Chưa thử');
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
  await p.mo(`${base}/#/mau/${DOC}`);
  ok(await p.js(`return document.body.textContent.includes('Dán vào một trong các công cụ: Google Flow')`), 'Video AI ghi công cụ theo dữ liệu');
  await p.js(`nut('Đóng').click();await new Promise(k=>setTimeout(k,200));nut('Thêm phong cách').click()`);
  await p.doi(`document.body.textContent.includes('chỉ lưu trên trình duyệt này')`, 'ghi chú ở form thêm mẫu');
  ok(await p.js(`return $('meta[name=robots]').content.includes('noindex')&&(await fetch($('link[rel=icon]').href)).ok`), 'noindex và favicon');
  p.xong();
}

async function chanLuuTru() {
  const p = await trang('chặn localStorage', base + '/', { init: `Object.defineProperty(window,'localStorage',{get(){throw new DOMException('chặn','SecurityError')}});` });
  await p.js(`nut('Yêu thích ').click();` + tab('Yêu thích'));
  ok(await p.js(`return $$('article').length===1`), 'yêu thích vẫn chạy khi localStorage bị chặn');
  p.xong();
}

async function giaoDien(w, h, dark) {
  const ma = `${w}-${dark ? 'toi' : 'sang'}`;
  const p = await trang(ma, base + '/', { w, h, dark });
  await p.vua('trang đầu');
  for (const [t, f] of [['Video AI', 'video'], ['Explainer 3D', 'explainer'], ['Art Motion', 'art-motion'], ['Stickman', 'stickman']]) {
    await p.js(tab(t) + `scrollTo(0,${w < 500 ? 520 : 330})`);
    // Ảnh động nặng: chỉ cần đã hiện, không chờ tải hết mọi khung
    await p.doi(`$$('article img').slice(0,2).every(i=>i.naturalWidth)`, `hình nhóm ${t}`, 20000);
    await p.vua('nhóm ' + t);
    await p.chup(`luoi-${f}-${ma}.png`);
  }
  await p.js(tab('Art Motion') + hetThe + `$$('article').find(a=>a.textContent.includes('Piero')).scrollIntoView({block:'center'})`);
  ok(await p.js(`return $$('article').filter(a=>a.textContent.includes('Chưa có hình mẫu')).length`) === STYLES.filter((s) => s.category === 'artmotion' && !s.previewUrl).length, `${ma}: thẻ chưa có hình`);
  await p.chup(`the-chu-${ma}.png`);
  for (const [id, f] of [[DOC, 'doc'], ['ai-vid-crystal-emotion-35mm', 'clip-2'], ['ev-vox-halftone', 'ngang'], ['veo-asmr-glass-fruit', 'veo'], ['ai-img-case-99', 'anh'], ['art-49-chagall', 'the-chu']]) {
    await p.mo(`${base}/#/mau/${id}`);
    const M = `$('.fixed video, .fixed .overflow-hidden img')`;
    if (f !== 'the-chu') {
      await p.doi(`(${M}).readyState>=2||(${M}).naturalWidth`, `media ${id}`, 12000);
      await nghi(150);
      const d = await p.js(`const m=${M},r=m.getBoundingClientRect(),k=m.parentElement.getBoundingClientRect();return{fit:getComputedStyle(m).objectFit,tl:(m.videoWidth||m.naturalWidth)/(m.videoHeight||m.naturalHeight),trong:r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth&&r.height<=k.height+1,h:r.height}`);
      ok(d.fit === 'contain' && d.trong && d.h > 150, `${ma}: ${id} bị cắt ${JSON.stringify(d)}`);
      if (id === DOC) ok(d.tl < 1 && d.h > 300, `${ma}: clip dọc quá nhỏ ${JSON.stringify(d)}`);
    }
    await p.vua('chi tiết ' + id);
    ok(await p.js(`const m=$('.fixed .max-w-3xl');return m.scrollWidth<=m.clientWidth`), `${ma}: chi tiết ${id} tràn ngang`);
    await p.chup(`chi-tiet-${f}-${ma}.png`);
  }
  p.xong();
}

const viec = [nhomVaTim(), thichVaLink(), chanLuuTru(), giaoDien(1300, 900, false), giaoDien(1300, 900, true), giaoDien(390, 844, false), giaoDien(390, 844, true)];
for (const r of await Promise.allSettled(viec)) if (r.status === 'rejected') hong.push(String(r.reason));
if (mangHong.size) console.log(`Ảnh/clip ngoài không tải được (${mangHong.size}):\n- ${[...mangHong].join('\n- ')}`);
console.log(`Ảnh chụp: ${anh}`);
if (hong.length) console.error(`Hỏng ${hong.length}, đạt ${dat}:\n- ${hong.join('\n- ')}`);
else console.log(`Giao diện đạt ${dat} kiểm tra.`);
ket(hong.length ? 1 : 0);
