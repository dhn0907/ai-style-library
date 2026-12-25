#!/usr/bin/env node
// Mở bản đã build bằng Chrome headless và thử như người dùng, ở 1300px và 390px, nền sáng và tối.
// Dùng: npm run build && npm run check:ui [-- thư_mục_lưu_ảnh]   (CHROME=/đường/dẫn/chrome nếu cần)
import fs from 'node:fs';
import path from 'node:path';
import { STYLES } from '../src/data/library.ts';
import { GIONG, TAM_AN } from '../src/data/demo.ts';
import { NHOM_CON } from '../src/data/nhom-con.ts';
import { mauMoi } from '../src/utils/moiThem.ts';
import { xepXen } from '../src/utils/xepXen.ts';
import { tinhGanGiong } from '../src/utils/ganGiong.ts';
import { base, cmd, gioiHan, ket, nghe, nghi, tmp } from './lib/chrome.mjs';

const anh = path.resolve(process.argv[2] || tmp('asl-anh-'));
fs.mkdirSync(anh, { recursive: true });
gioiHan(140);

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
  const boChan = () => c('Fetch.disable');
  return { boChan, js, doi, mo, go, phim, chup, vua, xong, tai };
}

const TABS = { 'Tự sáng tạo': 'custom', 'Ảnh AI': 'image', 'Video AI': 'video', 'Explainer 3D': 'explainer', 'Art Motion': 'artmotion', Stickman: 'stickman' };
const soMau = (c) => STYLES.filter((s) => s.category === c).length;
const tab = (t) => `[...document.querySelectorAll('section button.rounded-full')].find(b=>b.textContent.startsWith(${JSON.stringify(t)})).click();await new Promise(k=>setTimeout(k,60));`;
const hetThe = `for(let b;b=nut('Xem thêm');){b.click();await new Promise(k=>setTimeout(k,30))}`;
const tenThe = `return $$('article h3').map(h=>h.textContent)`;
// Hai mẫu clip dọc 9:16
const DOC = 'ai-vid-ugc-handheld-9x16';
const DOC2 = 'ai-vid-crystal-emotion-35mm';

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
  for (const [q, can] of [['Paper Pop-Up', 'Giấy cắt dựng nổi trên bàn báo cũ'], ['@art-01-cave', 'Tranh hang động tiền sử'], ['truot van', 'Phim tài liệu lên đỉnh rồi lụi tàn'], ['UGC', 'KOC / Reviewer Cầm Sản Phẩm Nói Tự Nhiên'], ['phối đồ', 'Quay Tay Điện Thoại UGC 9:16 (Affiliate)'], ['quà tặng', 'Kể Chuyện Cảm Xúc Điện Ảnh 35mm']]) {
    await p.go(q);
    const r = await p.js(tenThe);
    ok(r.includes(can), `tìm "${q}" không ra "${can}"`);
  }
  await p.go('tiền');
  const tien = await p.js(hetThe + tenThe);
  ok(tien.includes('Sơ đồ hai hướng dòng tiền') && !tien.some((t) => /tiến hóa|tiền sử/.test(t)), 'tìm "tiền" ra nhầm: ' + tien.join(', '));
  await p.go('vũ trụ');
  ok(/vũ trụ/i.test((await p.js(tenThe))[0]), 'tìm "vũ trụ" không ra tên khớp trước');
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
  const idMo = STYLES.find((s) => s.nameVi === ten)?.id;
  ok(idMo && await p.js(`return $('h2').textContent===${JSON.stringify(ten)}&&location.hash===${JSON.stringify('#/mau/' + idMo)}`), 'mở thẻ đổi địa chỉ');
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
  await p.doi(`!$('.fixed h2')&&$('article')`, 'thư viện khi Back từ link mở thẳng');
  await p.js(`nut('Bỏ thích').click()`);
  await p.doi(`document.body.textContent.includes('Chưa có mẫu yêu thích')`, 'lời nhắn khi chưa thích mẫu nào');
  await p.mo(base + '/#/mau/khong-co');
  await p.doi(`!$('h2')&&!location.hash&&document.body.textContent.includes('Không tìm thấy mẫu')`, 'báo link sai');
  await p.mo(`${base}/#/mau/veo-koc-product-review`);
  ok(await p.js(`return document.body.textContent.includes('Dán vào một trong các công cụ: Veo 3.1')`), 'Video AI ghi công cụ theo dữ liệu');
  await p.js(`nut('Đóng').click();await new Promise(k=>setTimeout(k,200));nut('Thêm phong cách').click()`);
  await p.doi(`document.body.textContent.includes('Lưu tạm trên máy này')&&document.body.textContent.includes('Gửi lên Kho Chung')`, 'ghi chú ở form thêm mẫu');
  ok(await p.js(`return $('meta[name=robots]').content.includes('noindex')&&(await fetch($('link[rel=icon]').href)).ok`), 'noindex và favicon');
  p.xong();
}

/** Thịnh hành, bình chọn và thành phẩm: chạy được cả khi chưa nối cơ sở dữ liệu chung. */
async function congDong() {
  const p = await trang('cộng đồng', base + '/');
  await p.js(tab('Thịnh hành'));
  await p.doi(`$$('article').length>=24`, 'Thịnh hành có thẻ');
  await p.mo(`${base}/#/mau/ev-bento-keynote`);
  await p.doi(`$('.fixed h2')&&document.body.textContent.includes('Thành phẩm làm thật (0)')&&$('[data-gan-giong]')`, 'chi tiết có cả thành phẩm và mẫu gần giống');
  await p.js(`nut('Vote').click()`);
  await p.doi(`$$('.fixed button').some(b=>b.textContent.trim()==='Vote (1)')`, 'bình chọn cộng 1');
  await p.js(`nut('Vote').click();await new Promise(k=>setTimeout(k,300))`);
  ok(await p.js(`return $$('.fixed button').some(b=>b.textContent.trim()==='Vote (1)')`), 'bình chọn lần hai không cộng thêm');
  p.xong();
}

async function copyChoAi() {
  const p = await trang('Copy cho AI', base + '/');
  await p.js(tab('Explainer 3D'));
  await p.go('Spatial Glass');
  await p.js(`await navigator.clipboard.writeText('chưa chép');nut('Copy cho AI').click()`);
  await p.doi(`(await navigator.clipboard.readText()).startsWith('Claude, ')`, 'thẻ chép vào bảng nhớ tạm');
  const the = await p.js(`return navigator.clipboard.readText()`);
  ok(the.startsWith('Claude, ') && the.includes('[CHỦ ĐỀ CỦA BẠN]') && the.includes('Spatial Glass Walkthrough') && !(await p.js(`return location.hash`)), 'thẻ chép đoạn cho AI: ' + the);
  await p.mo(base + '/#/mau/ev-saas-spatial-tour');
  await p.doi(`$('.fixed h2')`, 'chi tiết để copy');
  // Xóa bảng nhớ tạm rồi chỉ bấm nút trong chi tiết, không bấm nút của thẻ phía sau
  await p.js(`await navigator.clipboard.writeText('chưa chép')`);
  await p.js(`$$('.fixed button').find(b=>b.textContent.includes('Copy cho AI')).click()`);
  await p.doi(`await navigator.clipboard.readText()===${JSON.stringify(the)}`, 'chi tiết chép cùng nội dung với thẻ');
  // Mọi link trong đoạn, của mọi mẫu đang hiện: link trong app phải mở được (link ngoài do check:links kiểm)
  const noiBo = STYLES.flatMap((s) => [s.demoTrangUrl, s.demoMaUrl, s.demoVideoUrl, s.clipDayDu, s.previewUrl, s.biaUrl, s.fileTai?.clip, s.fileTai?.anh, `/styles/${s.id}/STYLE.md`]).filter((u) => u?.startsWith('/'));
  const xau = [];
  await Promise.all(Array.from({ length: 8 }, async () => { for (let u; (u = noiBo.pop()); ) if (!(await fetch(base + u, { method: 'HEAD' })).ok) xau.push(u); }));
  ok(!xau.length, 'link chết: ' + xau.join(', '));
  const [cat, giu] = Object.entries(GIONG)[0];
  await p.mo(`${base}/#/mau/${cat}`);
  await p.doi(`$('h2')?.textContent===${JSON.stringify(STYLES.find((s) => s.id === giu).nameVi)}`, 'link mẫu đã cất mở mẫu giữ lại');
  await p.mo(`${base}/#/mau/${Object.keys(TAM_AN)[0]}`);
  await p.doi(`!$('h2')&&!location.hash&&$('article')&&document.body.textContent.includes('đang tạm ẩn')`, 'lời báo mẫu tạm ẩn');
  p.xong();
}

const DAU_FILE = { mp4: (b) => b.subarray(4, 8).toString() === 'ftyp', jpg: (b) => b[0] === 0xff && b[1] === 0xd8, png: (b) => b.subarray(1, 4).toString() === 'PNG', gif: (b) => b.subarray(0, 4).toString() === 'GIF8', webp: (b) => b.subarray(8, 12).toString() === 'WEBP' };
/** Bấm tải thật một mẫu ở mỗi nhóm rồi đọc file tải về. */
async function taiMau() {
  const p = await trang('tải mẫu', base + '/');
  for (const [id, duoi] of [['boss-notebook-cream-grid', 'mp4 jpg'], ['ai-img-case-93', 'jpg'], ['anh-gap-giay', 'jpg'], ['cb-y2k-streetwear-sticker-collage-style', 'jpg'], ['ev-bento-keynote', 'mp4 jpg'], ['ev-blackhole-glsl', 'mp4 jpg'], [DOC, 'mp4 jpg'], [DOC2, 'mp4 jpg'], ['art-01-cave', 'jpg'], ['stickman-a1', 'mp4 jpg']]) {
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

/** Clip veo nằm ở GitHub: giữ yêu cầu để xem dòng chờ, rồi cho hỏng để xem lời báo, nút thử lại và link gốc. */
async function chuClip(w, h) {
  const veo = STYLES.filter((s) => s.id.startsWith('veo-'));
  for (const [kieu, chu] of [['cho', 'Đang tải demo'], ['loi', 'Không tải được demo']]) {
    const chan = { mau: 'https://github.com/user-attachments/*', hong: kieu === 'loi' };
    const p = await trang(`clip ${kieu} ${w}`, base + '/', { w, h, chan });
    await p.js(tab('Video AI'));
    // Clip chỉ tải khi thẻ vào gần màn hình nên phải cuộn tới từng thẻ
    for (const s of w < 500 ? veo.slice(0, 3) : veo) {
      const the = `$$('article').find(a=>a.querySelector('h3').textContent===${JSON.stringify(s.nameVi)})`;
      await p.js(`${the}.scrollIntoView({block:'center'})`);
      await p.doi(`${the}.querySelector('[role=status]')?.textContent.includes('${chu}')`, `"${chu}" ở thẻ ${s.id}`);
      if (kieu === 'loi') ok(await p.js(`return ${the}.querySelector('[role=status] a').href===${JSON.stringify(s.sourceUrl)}&&${the}.querySelector('[role=status] button').textContent.includes('Thử lại')`), `${s.id}: lỗi có thử lại và link gốc`);
      ok(await p.js(`return !${the}.querySelector('[data-nhan]')`), `${s.id}: không ghi nhãn khi chưa có hình`);
    }
    await p.vua('thẻ ' + chu);
    await p.chup(`clip-${kieu}-the-${w}.png`);
    await p.mo(`${base}/#/mau/${veo[0].id}`);
    await p.doi(`$('.fixed [role=status]')?.textContent.includes('${chu}')`, `"${chu}" trong chi tiết`);
    if (kieu === 'loi') ok(await p.js(`return $('.fixed [role=status] a').href===${JSON.stringify(veo[0].sourceUrl)}`), 'chi tiết lỗi có link gốc');
    await p.chup(`clip-${kieu}-chi-tiet-${w}.png`);
    p.xong();
  }
}

/** Bìa và clip tự lưu: hỏng thì báo và thử lại được; ra khỏi màn hình thì dừng rồi gỡ clip. */
async function biaVaClip() {
  const the = `$$('article').find(a=>a.querySelector('video'))`;
  const chanBia = { mau: '*/demos/ev-*.webp', hong: true };
  let p = await trang('bìa hỏng', base + '/', { chan: chanBia });
  await p.js(tab('Explainer 3D'));
  await p.doi(`${the}.querySelector('video').readyState>=2&&!${the}.querySelector('[role=status]')`, 'clip hiện dù bìa hỏng', 20000);

  const chan = { mau: '*/demos/*', hong: true };
  p = await trang('bìa và clip hỏng', base + '/', { chan });
  await p.js(tab('Explainer 3D'));
  await p.doi(`${the}.querySelector('[role=status]')?.textContent.includes('Không tải được demo')`, 'báo hỏng khi mất cả bìa lẫn clip');
  await p.chup('hong-ca-hai-1300.png');
  await p.boChan();
  await p.js(`${the}.querySelector('[role=status] button').click()`);
  await p.doi(`${the}.querySelector('video').readyState>=2&&!${the}.querySelector('[role=status]')&&!location.hash`, 'bấm Thử lại thì hiện hình, không mở chi tiết', 20000);

  p = await trang('clip hỏng', base + '/', { chan: { mau: '*/demos/*.mp4', hong: true } });
  await p.js(tab('Explainer 3D'));
  await p.doi(`${the}.querySelector('[role=status]')?.textContent.includes('Không tải được clip')&&${the}.querySelector('[data-bia]').naturalWidth`, 'clip hỏng vẫn còn bìa và có lời báo');
  await p.chup('hong-clip-1300.png');

  p = await trang('tạm dừng', base + '/');
  await p.js(tab('Explainer 3D'));
  await p.doi(`!${the}.querySelector('video').paused&&${the}.querySelector('video').currentTime>0`, 'clip chạy khi trong màn hình');
  ok(await p.js(`return $$('article video').at(-1).getAttribute('src')===null`), 'thẻ ở xa chưa tải clip');
  await p.js(`const r=${the}.getBoundingClientRect();scrollTo(0,scrollY+r.bottom+60)`);
  await p.doi(`${the}.querySelector('video').paused`, 'clip dừng khi ra khỏi màn hình');
  await p.js(hetThe + `scrollTo(0,document.body.scrollHeight)`);
  await p.doi(`${the}.querySelector('video').getAttribute('src')===null`, 'gỡ clip khi thẻ đã xa');
  ok(await p.js(`return $$('article video[src]').length<=24`), 'không giữ quá nhiều clip cùng lúc');
  p.xong();
}

/** Nhóm con đã gom và bộ lọc "Mới thêm". */
async function nhomConVaMoi() {
  const p = await trang('nhóm con và mới thêm', base + '/');
  for (const [t, loai] of [['Ảnh AI', 'image'], ['Video AI', 'video']]) {
    const hang = `[...nut('Tất cả nhóm con').parentElement.querySelectorAll('button')]`;
    const ten = await p.js(tab(t) + `return ${hang}.slice(1).map(b=>b.textContent)`);
    ok(ten.join() === NHOM_CON[loai].join(), `${t}: nhóm con là ${ten}`);
    for (const n of ten) {
      const so = await p.js(`${hang}.find(b=>b.textContent===${JSON.stringify(n)}).click();await new Promise(k=>setTimeout(k,60));` + hetThe + `return $$('article').length`);
      const dung = STYLES.filter((s) => s.category === loai && s.subCategory === n).length;
      ok(so === dung, `${t} / ${n}: hiện ${so}, đúng là ${dung}`);
    }
  }
  const moi = mauMoi(STYLES);
  const thay = await p.js(tab('Mới thêm') + hetThe + tenThe);
  ok(thay.length === moi.size && STYLES.filter((s) => moi.has(s.id)).every((s) => thay.includes(s.nameVi)), `"Mới thêm" hiện ${thay.length}, đúng là ${moi.size}`);
  ok(thay.join() === xepXen(STYLES.filter((s) => moi.has(s.id)), true).map((s) => s.nameVi).join(), '"Mới thêm" xếp xen nhóm');
  for (const [t, loai] of [['Tất cả', ''], ['Ảnh AI', 'image']]) {
    const thu = await p.js(tab(t) + hetThe + tenThe);
    ok(thu.join() === xepXen(STYLES.filter((s) => !loai || s.category === loai)).map((s) => s.nameVi).join(), `${t}: mẫu cùng cảnh nằm xen giữa mẫu khác`);
  }
  await p.js(tab('Mới thêm'));
  await p.go('gấp giấy');
  ok((await p.js(tenThe))[0] === 'Thế Giới Gấp Giấy', 'tìm trong "Mới thêm"');
  p.xong();
}

/** Đầu trang: mọi nút một dòng, có nhãn; trên điện thoại vùng bấm đủ 44px. Thử cả khi có thêm nút Xuất JSON. */
async function dauTrang() {
  for (const w of [360, 390, 640, 1300]) {
    const p = await trang(`đầu trang ${w}`, base + '/', { w, h: 844 });
    for (const lan of ['thường', 'có Xuất JSON']) {
      if (lan !== 'thường') {
        await p.js(`localStorage.setItem('ai-style-library-custom-v1',JSON.stringify([{...${JSON.stringify(STYLES[0])},id:'thu-dau-trang'}]))`);
        await p.mo(base + '/');
      }
      const nutDau = await p.js(`return $$('header button').map(b=>{const r=b.getBoundingClientRect();return{ten:b.getAttribute('aria-label'),chu:b.innerText.trim(),w:r.width,h:r.height,t:r.top,l:r.left,r:r.right}})`);
      ok(nutDau.length === (lan === 'thường' ? 4 : 5), `${lan}: ${nutDau.length} nút đầu trang`);
      ok(nutDau.every((b) => b.ten), `${lan}: nút đầu trang có nhãn cho trình đọc màn hình`);
      ok(nutDau.every((b) => b.h <= 44 && Math.abs(b.t + b.h / 2 - nutDau[0].t - nutDau[0].h / 2) < 1 && b.l >= 0 && b.r <= w), `${lan}: nút đầu trang một dòng, nằm gọn trong màn hình`);
      ok(nutDau.every((b, i) => !i || b.l >= nutDau[i - 1].r), `${lan}: nút đầu trang không đè nhau`);
      if (w < 640) ok(nutDau.every((b) => b.w >= 44 && b.h >= 44), `${lan}: vùng bấm đủ 44px`);
      ok(nutDau.some((b) => b.chu === 'Gửi video'), `${lan}: nút Gửi video hiện chữ`);
      if (w >= 640) ok(nutDau.some((b) => b.chu === 'Kết nối AI'), `${lan}: màn rộng hiện chữ`);
      ok(await p.js(`const e=[...document.querySelectorAll('header span')].find(x=>x.textContent==='AI Style Library');const lg=$$('header div').find(x=>x.textContent==='AS').getBoundingClientRect();return ${lan !== 'thường' && w < 640 ? 'true' : w < 390 ? 'e.clientWidth>=60' : 'e.scrollWidth<=e.clientWidth'}&&lg.right<=$$('header button')[0].getBoundingClientRect().left&&e.clientHeight<=22&&document.documentElement.scrollWidth<=innerWidth`), `${lan}: tên trang một dòng, không tràn ngang`);
    }
    p.xong();
  }
}

/** Mẫu gần giống trong chi tiết: đủ 4, bấm chuyển mẫu, đóng một lần là về thư viện. */
async function ganGiong(w, h) {
  const p = await trang(`gần giống ${w}`, `${base}/#/mau/anh-gap-giay`, { w, h });
  const dung = tinhGanGiong(STYLES);
  const ten = (id) => STYLES.find((s) => s.id === id).nameVi;
  const doc = `$$('[data-gan-giong] p').map(e=>e.textContent)`;
  await p.doi(`${doc}.length===4`, '4 mẫu gần giống');
  const hien = await p.js(`return ${doc}`);
  ok(hien.join() === dung['anh-gap-giay'].map(ten).join(), 'mẫu gần giống đúng bảng tính sẵn: ' + hien);
  await p.js(`$('[data-gan-giong]').scrollIntoView()`);
  await p.doi(`$$('[data-gan-giong] img').every(i=>i.naturalWidth)`, 'hình mẫu gần giống');
  await p.vua('mẫu gần giống');
  await p.chup(`gan-giong-${w}.png`);
  await p.js(`$('[data-gan-giong] [aria-label^="Mở mẫu"]').click()`);
  await p.doi(`$('.fixed h2').textContent===${JSON.stringify(hien[0])}&&location.hash==='#/mau/${dung['anh-gap-giay'][0]}'`, 'chuyển sang mẫu gần giống');
  ok(await p.js(`return $('[data-gan-giong]').parentElement.scrollTop===0`), 'mẫu mới đọc lại từ đầu');
  await p.js(`nut('Đóng').click()`);
  await p.doi(`!$('.fixed h2')&&!location.hash&&$('article')`, 'đóng một lần là về thư viện');
  // Link kiểu cũ ?style= vẫn mở được và đóng được
  await p.mo(`${base}/?style=ev-blackhole-glsl`);
  await p.doi(`$('.fixed h2')?.textContent==='Hố đen theo thuyết tương đối'`, 'link ?style= mở đúng mẫu');
  await p.js(`nut('Đóng').click()`);
  await p.doi(`!$('.fixed h2')&&$('article')`, 'đóng được mẫu mở từ ?style=');
  p.xong();
}

/** So sánh: chọn 2-3 thẻ, xem cạnh nhau, copy đúng mẫu, Back và Esc quay lại, link mở thẳng. */
async function soSanh(w, h, dark) {
  const p = await trang(`so sánh ${w}`, base + '/', { w, h, dark });
  await p.js(tab('Mới thêm') + `nut('So sánh').click()`);
  await p.doi(`$('[data-thanh-so]')`, 'thanh so sánh');
  ok(await p.js(`return $('[data-thanh-so] button:not([aria-label])').disabled&&!$('article [aria-label^="Yêu thích"]')`), `${w}: chưa đủ 2 mẫu thì nút xem bị khóa`);
  await p.js(`for(const a of $$('article').slice(0,4)){a.click();await new Promise(k=>setTimeout(k,50))}`);
  ok(await p.js(`return $$('article [aria-pressed=true]').length===3&&document.body.textContent.includes('So sánh tối đa 3 mẫu')&&!location.hash`), `${w}: chọn tối đa 3, không mở chi tiết`);
  await p.vua('thanh so sánh');
  await p.js(`scrollTo(0,${w < 500 ? 700 : 330})`);
  await p.doi(`$('article [data-bia]').naturalWidth`, 'bìa thẻ đang chọn');
  await p.chup(`so-sanh-chon-${w}.png`);
  const ten = await p.js(tenThe);
  ok(await p.js(`const o=$$('[data-thanh-so] button').map(b=>b.getBoundingClientRect());return o.every((r,i)=>!i||o[i-1].right<=r.left+1)`), `${w}: nút trên thanh so sánh đè lên nhau`);
  await p.js(`$('[data-thanh-so] button:not([aria-label])').click()`);
  await p.doi(`$$('[data-so-sanh] section [data-bia]').filter(i=>i.naturalWidth).length===3`, '3 demo cạnh nhau', 12000);
  const d = await p.js(`return $$('[data-so-sanh] section').map(s=>{const r=s.getBoundingClientRect(),k=s.firstElementChild.getBoundingClientRect();return{t:Math.round(r.top),b:r.bottom,h:k.height,fit:getComputedStyle(s.querySelector('[data-bia]')).objectFit}})`);
  ok(d.every((x) => x.t >= 0 && x.b <= h && x.h > 150 && x.fit === 'contain'), `${w}: cả 3 demo phải nằm trọn màn hình ${JSON.stringify(d)}`);
  ok((new Set(d.map((x) => x.t)).size === 1) === w > 500, `${w}: máy tính xếp cột, điện thoại xếp chồng`);
  await p.vua('khung so sánh');
  await p.chup(`so-sanh-${w}.png`);
  await p.js(`$$('[data-so-sanh] section')[1].querySelector('h3').closest('button').click()`);
  await p.doi(`$('.fixed h2')?.textContent===${JSON.stringify(ten[1])}`, 'mở chi tiết từ so sánh');
  await p.js(`nut('Đóng').click()`);
  await p.doi(`$$('[data-so-sanh] section').length===3`, 'đóng chi tiết thì về so sánh');
  const link = await p.js(`return location.href`);
  await p.phim('Escape');
  await p.doi(`!$('[data-so-sanh]')&&$('[data-thanh-so]')&&!location.hash`, 'Esc về lại chỗ chọn');
  await p.js(`$('[data-thanh-so] [aria-label="Thoát so sánh"]').click()`);
  await p.doi(`!$('[data-thanh-so]')&&$('article [aria-label^="Yêu thích"]')`, 'thoát so sánh trả lại thẻ thường');
  await p.mo(link);
  await p.doi(`$$('[data-so-sanh] section').length===3`, 'link so sánh mở thẳng');
  // Hai mẫu có clip: clip phải chạy cạnh nhau
  await p.mo(`${base}/#/so-sanh/ev-blackhole-glsl,${DOC}`);
  await p.doi(`$$('[data-so-sanh] video').filter(v=>v.readyState>=2&&!v.paused).length===2`, 'hai clip chạy cạnh nhau', 15000);
  await p.vua('so sánh hai clip');
  await p.chup(`so-sanh-clip-${w}.png`);
  await p.mo(`${base}/#/so-sanh/khong-co,ev-blackhole-glsl`);
  await p.doi(`!$('[data-so-sanh]')&&!location.hash&&document.body.textContent.includes('không còn đủ 2 mẫu')`, 'báo link so sánh hỏng');
  if (w > 500) {
    await p.mo(`${base}/#/mau/anh-gap-giay`);
    await p.js(`nut('So sánh với 2 mẫu đầu').click()`);
    await p.doi(`$$('[data-so-sanh] section').length===3&&$('[data-so-sanh] h3').textContent==='Thế Giới Gấp Giấy'`, 'so sánh từ chi tiết');
  }
  p.xong();
}

/** Dùng bảng nhớ tạm nên chạy chung hàng với bài copy. */
async function copyTrongSoSanh() {
  const p = await trang('copy trong so sánh', `${base}/#/so-sanh/anh-gap-giay,anh-vai-chap`, { w: 390, h: 844 });
  await p.js(`await navigator.clipboard.writeText('chưa chép');$$('[data-so-sanh] section')[1].querySelectorAll('button')[1].click()`);
  await p.doi(`(await navigator.clipboard.readText()).includes('Vải Chắp Khâu Tay')`, 'copy đúng mẫu được chọn');
  const chu = await p.js(`return navigator.clipboard.readText()`);
  ok(chu.startsWith('Claude, ') && chu.includes('/anh-mau/atlas/anh-vai-chap.webp') && !chu.includes('Gấp Giấy'), 'đoạn copy trong so sánh: ' + chu);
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
  for (const [t, f] of [['Mới thêm', 'moi-them'], ['Ảnh AI', 'anh-ai'], ['Video AI', 'video'], ['Explainer 3D', 'explainer'], ['Art Motion', 'art-motion'], ['Stickman', 'stickman']]) {
    await p.js(tab(t) + `scrollTo(0,${w < 500 ? 520 : 330})`);
    // Ảnh động nặng: chỉ cần đã hiện, không chờ tải hết mọi khung
    await p.doi(`$$('article img').slice(0,2).every(i=>i.naturalWidth)`, `hình nhóm ${t}`, 20000);
    await p.vua('nhóm ' + t);
    await p.chup(`luoi-${f}-${ma}.png`);
  }
  ok(await p.js(tab('Tất cả') + hetThe + `return !document.body.textContent.includes('Chưa có hình mẫu')`), `${ma}: còn thẻ chưa có hình`);
  for (const [id, f] of [[DOC, 'doc'], [DOC2, 'doc-cho-pug'], ['ev-bento-keynote', 'demo-cu'], ['ev-blackhole-glsl', 'ngang'], ['veo-asmr-glass-fruit', 'veo'], ['ai-img-case-99', 'anh'], ['anh-khac-go-nhat', 'anh-moi']]) {
    await p.mo(`${base}/#/mau/${id}`);
    const M = `($('.fixed [data-chinh]')||$('.fixed [data-bia]'))`;
    {
      await p.doi(`(${M}).readyState>=2||(${M}).naturalWidth`, `media ${id}`, 12000);
      await nghi(150);
      const d = await p.js(`const m=${M},r=m.getBoundingClientRect(),k=m.parentElement.getBoundingClientRect();return{fit:getComputedStyle(m).objectFit,tl:(m.videoWidth||m.naturalWidth)/(m.videoHeight||m.naturalHeight),trong:r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth&&r.height<=k.height+1,h:r.height}`);
      ok(d.fit === 'contain' && d.trong && d.h > 150, `${ma}: ${id} bị cắt ${JSON.stringify(d)}`);
      if (id === DOC || id === DOC2) ok(d.tl < 1 && d.h > 300, `${ma}: clip dọc quá nhỏ ${JSON.stringify(d)}`);
    }
    const nhan = await p.js(`const v=$('.fixed video');return v&&{giay:v.duration,chu:[...v.parentElement.querySelectorAll('span')].map(e=>e.textContent.trim()).find(t=>/Video$/.test(t)),tieng:!!nut('Bật tiếng')}`);
    if (nhan) ok(nhan.tieng === !id.startsWith('ev-'), `${ma}: nút bật tiếng ${id} sai`);
    if (nhan) ok(nhan.chu === (nhan.giay <= 6 ? `${Math.round(nhan.giay)}s Video` : 'Video'), `${ma}: nhãn clip ${id} sai ${JSON.stringify(nhan)}`);
    await p.vua('chi tiết ' + id);
    ok(await p.js(`const m=$('.fixed .max-w-3xl');return m.scrollWidth<=m.clientWidth`), `${ma}: chi tiết ${id} tràn ngang`);
    await p.chup(`chi-tiet-${f}-${ma}.png`);
  }
  p.xong();
}

// Hai bài dùng bảng nhớ tạm chung của máy nên phải chạy lần lượt
const chay = async (viec) => {
  for (const r of await Promise.allSettled(viec.map((v) => v()))) if (r.status === 'rejected') hong.push(String(r.reason));
};
// Chạy hai đợt: mở quá nhiều trang có clip cùng lúc làm máy nghẽn và bài kiểm trượt oan
await chay([nhomVaTim, chanLuuTru, () => chuClip(1300, 900), () => chuClip(390, 844), biaVaClip]);
await chay([congDong, nhomConVaMoi, dauTrang, () => ganGiong(1300, 900), () => ganGiong(390, 844), () => soSanh(1300, 900, false), () => soSanh(390, 844, true)]);
await chay([() => thichVaLink().finally(copyChoAi).finally(copyTrongSoSanh), taiMau, () => giaoDien(1300, 900, false), () => giaoDien(1300, 900, true), () => giaoDien(390, 844, false), () => giaoDien(390, 844, true)]);
if (mangHong.size) console.log(`Ảnh/clip ngoài không tải được (${mangHong.size}):\n- ${[...mangHong].join('\n- ')}`);
console.log(`Ảnh chụp: ${anh}`);
if (hong.length) console.error(`Hỏng ${hong.length}, đạt ${dat}:\n- ${hong.join('\n- ')}`);
else console.log(`Giao diện đạt ${dat} kiểm tra.`);
ket(hong.length ? 1 : 0);
