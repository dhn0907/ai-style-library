#!/usr/bin/env node
// Mở bản đã build bằng Chrome headless và thử như người dùng, ở 1300px và 390px, nền sáng và tối.
// Dùng: npm run build && npm run check:ui [-- thư_mục_lưu_ảnh]   (CHROME=/đường/dẫn/chrome nếu cần)
import fs from 'node:fs';
import path from 'node:path';
import { STYLES } from '../src/data/library.ts';
import { GIONG, TAM_AN } from '../src/data/demo.ts';
import { NHOM_NHU_CAU, nhomNhuCau } from '../src/data/nhom-nhu-cau.ts';
import { xepMuc, xepXen } from '../src/utils/xepXen.ts';
import { MAU_NOI_BAT, xepTrangDau } from '../src/data/trang-dau.ts';
import { copyChoAi as doanMacDinh } from '../src/utils/copyChoAi.ts';
import { tinhGanGiong } from '../src/utils/ganGiong.ts';
import { kichThuoc } from './lib/kich-thuoc.mjs';
import { base, cmd, gioiHan, ket, nghe, nghi, tmp } from './lib/chrome.mjs';

const anh = path.resolve(process.argv[2] || tmp('asl-anh-'));
fs.mkdirSync(anh, { recursive: true });
// Mỗi đợt kiểm có 70 giây
gioiHan(70 * (process.env.DOT?.split(',').length ?? 6));
// Bài chưa xong lúc sắp hết giờ: ghi ra để biết kẹt ở đâu
const dangLam = new Set();
setTimeout(() => console.error('Đang chậm ở: ' + [...dangLam].join(' | ') + `. Hỏng tới lúc này: ${hong.join(' | ')}`), 65000 * (process.env.DOT?.split(',').length ?? 6)).unref();

let dat = 0;
const hong = [];
const ok = (dung, ten) => (dung ? dat++ : hong.push(ten));
const mangHong = new Set();
/** Trang đã mở trong đợt này; hết đợt thì đóng, để clip của đợt trước không chạy ngầm làm nghẽn đợt sau. */
const dangMo = [];

async function trang(ten, url, { w = 1300, h = 900, dark = false, init = '', chan, giam = false } = {}) {
  const { browserContextId } = await cmd('Target.createBrowserContext');
  dangMo.push(browserContextId);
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
  if (giam) await c('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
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
    // Lưới thẻ theo sau ô tìm một nhịp: chờ tới khi nó hiện đúng kết quả của từ vừa gõ
    await doi(`$('main').dataset.tim===${JSON.stringify(t)}`, `kết quả tìm "${t}" trong 1 giây`, 1000);
    const { o, tim } = await js(`return {o:$('input[type=text]').value,tim:$('main').dataset.tim}`);
    if (tim !== t) hong.push(`${ten}: ô tìm đang là "${o}", lưới đang theo "${tim}"`);
    await nghi(40);
  };
  const phim = async (key) => {
    for (const type of ['keyDown', 'keyUp']) await c('Input.dispatchKeyEvent', { type, key, code: key === ' ' ? 'Space' : key, windowsVirtualKeyCode: { Escape: 27, Tab: 9, ' ': 32, ArrowUp: 38, ArrowDown: 40, ArrowLeft: 37, ArrowRight: 39 }[key] });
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
  return { c, boChan, js, doi, mo, go, phim, chup, vua, xong, tai };
}

const mauNhom = (ten) => STYLES.filter((s) => nhomNhuCau(s) === NHOM_NHU_CAU.find((n) => n.ten === ten).id);
const tab = (t) => `[...document.querySelectorAll('section button.rounded-full')].find(b=>b.textContent.startsWith(${JSON.stringify(t)})).click();await new Promise(k=>setTimeout(k,60));`;
const hetThe = `for(let b;b=nut('Tải thêm ngay');){b.click();await new Promise(k=>setTimeout(k,30))}`;
const tenThe = `return $$('article h3').map(h=>h.textContent)`;
// Hai mẫu clip dọc 9:16
const DOC = 'ai-vid-ugc-handheld-9x16';
const DOC2 = 'ai-vid-crystal-emotion-35mm';

const TEN_CU = 'Mới thêm|Thịnh hành|Độc bản|Explainer 3D|3D Explainer|Art Motion|Stickman|Ảnh AI|Video AI|Tự sáng tạo';
async function nhomVaTim() {
  const p = await trang('nhóm và tìm', base + '/');
  ok(await p.js(`return document.body.textContent.includes('${STYLES.length} mẫu')`), 'tổng số lấy từ dữ liệu');
  for (const t of [...NHOM_NHU_CAU.map((n) => n.ten), 'Bán hàng', 'Kiến thức']) {
    const n = await p.js(tab(t) + hetThe + `return $$('article').length`);
    ok(n === mauNhom(t).length, `nhóm ${t}: hiện ${n}, đúng là ${mauNhom(t).length}`);
  }
  // Tên phân loại bên trong không được hiện ra cho người xem
  // (trừ mã gọi như @stickman-a1: đổi mã thì link và lệnh cũ hỏng)
  const lo = (goc) => `const w=document.createTreeWalker(${goc},NodeFilter.SHOW_TEXT),r=[];while(w.nextNode()){const t=w.currentNode.data.trim();if(/${TEN_CU}/i.test(t)&&!t.startsWith('@')&&!w.currentNode.parentElement.closest('script,style'))r.push(t.slice(0,80))}return r`;
  const loTrang = await p.js(tab('Tất cả') + hetThe + lo('document.body'));
  ok(!loTrang.length, 'trang còn lộ tên phân loại cũ: ' + loTrang);
  for (const id of ['stickman-a1', 'ev-bento-keynote', 'art-01-cave', 'boss-mascot-owl-explainer', 'ai-img-case-99', DOC]) {
    await p.js(`location.hash='#/mau/${id}'`);
    await p.doi(`$('.fixed h2')`, 'chi tiết ' + id);
    const loMau = await p.js(lo(`$('.fixed')`));
    ok(!loMau.length, `chi tiết ${id} còn lộ tên phân loại cũ: ${loMau}`);
    await p.js(`$('.fixed [aria-label="Đóng"]').click()`);
    await p.doi(`!$('.fixed h2')`, 'đóng chi tiết ' + id);
  }
  for (const [a, b] of [['ban do', 'bản đồ'], ['so lieu', 'số liệu'], ['quang cao', 'quảng cáo']]) {
    await p.go(a);
    const x = await p.js(hetThe + tenThe);
    await p.go(b);
    const y = await p.js(hetThe + tenThe);
    // Gõ không dấu được ra thêm vài mẫu trùng chữ khác dấu ("bán đồ", "bàn đồ"), nhưng không được thiếu mẫu nào
    ok(y.length > 5 && y.every((t) => x.includes(t)) && x.length <= y.length * 1.3, `tìm "${a}" (${x.length}) khác "${b}" (${y.length})`);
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
  await p.js(tab('Số liệu & bản đồ') + `nut('Yêu thích ').click()`);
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
  ok(link === `${base}/m/${idMo}`, 'chép link đúng: ' + link);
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

/** Bình chọn và thành phẩm: chạy được cả khi chưa nối cơ sở dữ liệu chung. */
async function congDong() {
  const p = await trang('cộng đồng', base + '/');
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
  await p.js(tab('Game & màn hình'));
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

/** Sang mẫu trước/sau ngay trong chi tiết: nút, phím, vuốt; đang gõ thì không sang; Back một lần là về lưới. */
async function chuyenMau(w, h) {
  const p = await trang(`chuyển mẫu ${w}`, base + '/', { w, h });
  const ds = xepMuc(mauNhom('Phim & kể chuyện')).map((s) => s.id);
  const o = (i, ten) => p.doi(`location.hash==='#/mau/${ds[i]}'&&$('.fixed h2').textContent===${JSON.stringify(STYLES.find((s) => s.id === ds[i]).nameVi)}`, `${ten}: mẫu thứ ${i + 1}`, 1500);
  await p.js(tab('Phim & kể chuyện') + `scrollTo(0,400);$('article[data-id="${ds[0]}"]').click()`);
  await o(0, 'mở mẫu đầu');
  const dai = await p.js('return history.length');
  ok(await p.js(`return !nut('Mẫu trước:')&&!!nut('Mẫu sau:')`), `${w}: mẫu đầu không có nút lùi`);
  await p.js(`nut('Mẫu sau:').click()`);
  await o(1, 'nút sau');
  await p.phim('ArrowRight');
  await o(2, 'phím phải');
  await p.phim('ArrowLeft');
  await o(1, 'phím trái');
  await p.js(`nut('Mẫu trước:').click()`);
  await o(0, 'nút trước');
  await p.phim('ArrowLeft');
  await o(0, 'mẫu đầu, phím trái đứng yên');
  await p.js(`$('.fixed input[type=text]').focus()`);
  await p.c('Input.insertText', { text: 'trà đào' });
  await p.phim('ArrowRight');
  await p.phim('ArrowLeft');
  await o(0, 'đang gõ thì không sang');
  if (w < 500) {
    const vuot = async (dx, dy) => {
      const r = await p.js(`$('.fixed [role=dialog]>div').scrollTo(0,0);const r=$('.fixed [data-hinh]').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}`);
      await p.c('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [r] });
      for (let i = 1; i <= 6; i++) await p.c('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: r.x + (dx * i) / 6, y: r.y + (dy * i) / 6 }] }), await nghi(16);
      await p.c('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    };
    await vuot(-130, 8);
    await o(1, 'vuốt sang trái');
    await vuot(130, 8);
    await o(0, 'vuốt sang phải');
    await vuot(-15, -120);
    await nghi(300);
    await o(0, 'vuốt dọc chỉ cuộn');
  }
  await p.js(`document.activeElement.blur()`);
  for (let i = 1; i <= 4; i++) await p.phim('ArrowRight'), await o(i, 'phím phải');
  ok(await p.js(`return $('.fixed input[type=text]').value==='trà đào'&&history.length===${dai}`), `${w}: chủ đề giữ khi sang mẫu, lịch sử không dài thêm`);
  await p.js('history.back()');
  await p.doi(`!$('.fixed h2')&&!location.hash&&scrollY>200`, 'Back một lần là về lưới');
  await p.js(`$('article').click()`);
  await p.doi(`$('.fixed h2')`, 'mở lại');
  ok(await p.js(`return $('.fixed input[type=text]').value===''`), `${w}: đóng rồi mở lại thì chủ đề trống`);
  p.xong();
}

/** Nút "Copy cho AI" trong chi tiết: mặc định y hệt nội dung cũ, có gõ hay chọn công cụ thì theo đúng. Dùng bảng nhớ tạm nên chạy chung hàng. */
async function copyTheoLuaChon() {
  const p = await trang('copy theo lựa chọn', base + '/');
  const NUT = `$$('[data-chi-tiet] button').filter(b=>b.offsetWidth&&/Copy cho AI|Đã copy/.test(b.textContent))`;
  const chep = async () => {
    await p.js(`await navigator.clipboard.writeText('chưa chép');${NUT}[0].click()`);
    await p.doi(`(await navigator.clipboard.readText())!=='chưa chép'`, 'chép vào bảng nhớ tạm', 1500);
    return p.js('return navigator.clipboard.readText()');
  };
  const dat = async (chu) => {
    await p.js(`const e=$('.fixed input[type=text]');e.focus();e.select()`);
    await p.c('Input.insertText', { text: chu });
  };
  const theoLoai = ['image', 'video', 'explainer', 'artmotion', 'stickman', 'custom'].map((c) => STYLES.find((s) => s.category === c));
  for (const s of [...theoLoai, STYLES.find((x) => x.clipDayDu), STYLES.find((x) => x.demoMaUrl)]) {
    await p.js(`location.hash='#/mau/${s.id}'`);
    await p.doi(`$('.fixed h2')?.textContent===${JSON.stringify(s.nameVi)}`, 'chi tiết ' + s.id);
    ok((await chep()) === doanMacDinh(s, base, true), `${s.id}: nội dung chép mặc định khác bản cũ`);
    ok(await p.js(`return ${NUT}.length===1&&!$$('[data-chi-tiet] button').some(b=>b.offsetWidth&&b.textContent.includes('Copy Prompt'))`), `${s.id}: phải còn đúng một nút copy chính`);
  }
  const v = STYLES.find((s) => s.id === DOC);
  await p.js(`location.hash='#/mau/${DOC}'`);
  await p.doi(`$('.fixed h2')?.textContent===${JSON.stringify(v.nameVi)}`, 'mẫu video');
  await dat('nến thơm $& quế');
  ok((await chep()) === doanMacDinh(v, base, true).replace('[CHỦ ĐỀ CỦA BẠN]', () => 'nến thơm $& quế'), 'chủ đề đã gõ vào đúng chỗ');
  await p.js(`nut('Google Flow / Veo 3').click()`);
  const flow = await chep();
  ok(flow.startsWith('[Google Flow') && flow.includes('nến thơm $& quế') && flow.includes(v.stylePrompt), 'chọn Google Flow thì chép prompt cho Flow');
  ok(flow === (await p.js(`return $('[data-doan-copy]').textContent`)) && (await p.js(`return $$('[data-chep-gi]').some(e=>e.offsetWidth&&e.textContent.includes('Google Flow'))`)), 'đoạn xem trước và dòng chú thích khớp với đoạn đã chép');
  await p.js(`nut('Prompt gốc').click();await new Promise(k=>setTimeout(k,60));nut('Chép prompt gốc').click()`);
  await p.doi(`await navigator.clipboard.readText()===${JSON.stringify(v.stylePrompt)}`, 'nút phụ chép prompt gốc');
  await p.js(`$$('[data-chi-tiet] button').find(b=>b.textContent==='STYLE.md').click();await new Promise(k=>setTimeout(k,60));nut('Chép STYLE.md').click()`);
  await p.doi(`await navigator.clipboard.readText()===nut('Chép STYLE.md').parentElement.querySelector('pre').textContent&&(await navigator.clipboard.readText()).includes(${JSON.stringify(v.stylePrompt)})`, 'nút phụ chép STYLE.md');
  await p.js(`$('.fixed [aria-label="Đóng"]').click()`);
  await p.doi(`!$('.fixed h2')`, 'đóng');
  await p.js(`location.hash='#/mau/${DOC}'`);
  await p.doi(`$('.fixed h2')`, 'mở lại');
  ok((await chep()) === doanMacDinh(v, base, true), 'đóng rồi mở lại thì về nội dung mặc định');
  p.xong();
}

/** Máy tính: hình cao hết khung (dọc, vuông), hình ngang rộng hết cột; hai cột không tràn. */
async function chiTietLon() {
  const p = await trang('chi tiết hình lớn', base + '/', { w: 1440, h: 900 });
  for (const [id, kieu] of [['bh-nguyen-lieu-bung', 'cao'], ['anh-gap-giay', 'cao'], ['mo-bieu-tuong-app', 'cao'], ['cv-chocolate-ribbon', 'rong']]) {
    await p.js(`location.hash='#/mau/${id}'`);
    await p.doi(`$('.fixed [data-bia]')?.naturalWidth`, 'hình ' + id);
    const d = await p.js(`await new Promise(k=>setTimeout(k,450));const r=$('.fixed [data-hinh]').getBoundingClientRect(),k=$('[data-chi-tiet] [role=dialog]').getBoundingClientRect(),t=$('.fixed h2').getBoundingClientRect(),s=$('.fixed [data-san]').parentElement;return{cao:r.height/k.height,rong:r.width/s.clientWidth,w:r.width,chu:k.right-t.left,ho:r.right-t.left,nen:getComputedStyle(s).backgroundColor}`);
    ok((kieu === 'cao' ? d.cao > 0.98 : d.w > 850) && d.rong > 0.99 && d.chu > 380 && d.ho <= 0 && d.nen !== 'rgb(9, 9, 11)', `${id}: hình chưa lớn hết khung ${JSON.stringify(d)}`);
    await p.js(`location.hash=''`);
    await p.doi(`!$('.fixed h2')`, 'đóng ' + id);
  }
  p.xong();
}

/** /m/<id> của mọi mẫu: đủ thẻ og, ảnh có thật đúng cỡ, không lộ tên phân loại bên trong. */
async function theChiaSe() {
  const doc = async (duong) => {
    const r = await fetch(base + duong);
    const html = r.ok ? await r.text() : '';
    const the = Object.fromEntries([...html.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)"/g)].map((m) => [m[1], m[2].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')]));
    return { html, the, title: /<title>(.*?)<\/title>/s.exec(html)?.[1] ?? '' };
  };
  const anhDat = new Map();
  const kiemAnh = async (u) => {
    if (!/^https:\/\//.test(u)) return 'địa chỉ ảnh không đầy đủ';
    const duong = new URL(u).pathname;
    if (!anhDat.has(duong)) {
      const r = await fetch(base + duong);
      const b = Buffer.from(await r.arrayBuffer());
      anhDat.set(duong, !r.ok ? 'ảnh không có' : b[0] !== 0xff || kichThuoc(b)?.join() !== '1200,630' ? 'ảnh sai cỡ' : b.length > 200 * 1024 ? `ảnh nặng ${b.length}` : '');
    }
    return anhDat.get(duong);
  };
  // Mã mẫu trong địa chỉ được bỏ qua (vd stickman-a1): đổi mã thì link cũ hỏng
  const LO = new RegExp(TEN_CU, 'i');
  const xau = [];
  const hang = [...STYLES];
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let s; (s = hang.pop()); ) {
      const { the, title } = await doc(`/m/${s.id}`);
      const trongKho = !s.customDemo && (s.biaUrl || s.previewUrl)?.startsWith('/');
      const loi = [
        the['og:title'] !== s.nameVi && 'og:title', the['og:description'] !== s.summaryVi && 'og:description', !the['og:url']?.endsWith(`/m/${s.id}`) && 'og:url',
        the['twitter:card'] !== 'summary_large_image' && 'twitter:card', !the['og:image']?.endsWith(trongKho ? `/og/${s.id}.jpg` : '/og-chung.jpg') && 'og:image',
        await kiemAnh(the['og:image'] ?? ''), LO.test((title + Object.values(the).join('|')).replaceAll(s.id, '')) && 'lộ tên phân loại',
      ].filter(Boolean);
      if (loi.length) xau.push(`${s.id}: ${loi}`);
    }
  }));
  ok(!xau.length, `/m/<id>: ${xau.length} mẫu sai: ${xau.slice(0, 5).join('; ')}`);
  const chu = await doc('/');
  ok(chu.the['og:image']?.endsWith('/og-chung.jpg') && !(await kiemAnh(chu.the['og:image'])) && chu.the['og:title'] && chu.the['og:description'] && !LO.test(chu.title + Object.values(chu.the).join('|')), 'trang chủ có bộ thẻ og riêng');
  console.log(`Thẻ chia sẻ: ${STYLES.length} mẫu, ${anhDat.size} ảnh`);
}

/** Mở link /m/<id>: vào thẳng mẫu; Đóng thì về trang chủ; link sai thì báo; link cũ vẫn chạy. */
async function moLinkGui() {
  const p = await trang('link gửi', base + '/');
  const ten = (id) => JSON.stringify(STYLES.find((s) => s.id === id).nameVi);
  const [a] = STYLES.map((s) => s.id);
  await p.mo(`${base}/m/${DOC}`);
  await p.doi(`$('.fixed h2')?.textContent===${ten(DOC)}&&location.pathname==='/m/${DOC}'`, '/m/<id> mở thẳng mẫu');
  await p.js(`nut('Mẫu sau:').click()`);
  await p.doi(`location.pathname==='/'&&location.hash.startsWith('#/mau/')&&!location.hash.endsWith('${DOC}')`, 'sang mẫu khác thì địa chỉ không còn dính mẫu cũ');
  await p.js(`$('.fixed [aria-label="Đóng"]').click()`);
  await p.doi(`!$('.fixed h2')&&location.pathname==='/'&&!location.hash&&$('article')`, 'đóng thì về trang chủ');
  await p.mo(`${base}/m/${a}/`);
  await p.doi(`$('.fixed h2')?.textContent===${ten(a)}`, '/m/<id>/ có gạch cuối');
  await p.js('history.back()');
  await p.doi(`!$('.fixed h2')&&location.pathname==='/'&&$('article')`, 'Back về trang chủ');
  const [cat, giu] = Object.entries(GIONG)[0];
  await p.mo(`${base}/m/${cat}`);
  await p.doi(`$('.fixed h2')?.textContent===${ten(giu)}`, '/m/ của mẫu đã cất mở mẫu giữ lại');
  await p.mo(`${base}/m/khong-co`);
  await p.doi(`!$('h2')&&location.pathname==='/'&&$('article')&&document.body.textContent.includes('Không tìm thấy mẫu')`, '/m/ sai thì về trang chủ có lời báo');
  await p.mo(`${base}/m/${Object.keys(TAM_AN)[0]}`);
  await p.doi(`!$('h2')&&location.pathname==='/'&&document.body.textContent.includes('đang tạm ẩn')`, '/m/ của mẫu tạm ẩn có lời báo');
  await p.mo(`${base}/?kit=${a},${DOC}`);
  await p.doi(`$$('article').length===2`, 'link ?kit= cũ');
  await p.js(`$('article').click()`);
  await p.doi(`$('.fixed h2')&&location.search.includes('kit=')&&location.hash.startsWith('#/mau/')`, 'mở mẫu trong bộ giữ nguyên ?kit=');
  await p.js('history.back()');
  await p.doi(`!$('.fixed h2')&&$$('article').length===2`, 'Back về đúng bộ');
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
    // Clip chỉ tải khi thẻ vào gần màn hình nên tìm tên để thẻ lên đầu
    for (const s of w < 500 ? veo.slice(0, 3) : veo) {
      const the = `$$('article').find(a=>a.querySelector('h3').textContent===${JSON.stringify(s.nameVi)})`;
      await p.go(s.nameVi);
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
  await p.js(tab('Số liệu & bản đồ'));
  await p.doi(`${the}.querySelector('video').readyState>=2&&!${the}.querySelector('[role=status]')`, 'clip hiện dù bìa hỏng', 20000);

  const chan = { mau: '*/demos/*', hong: true };
  p = await trang('bìa và clip hỏng', base + '/', { chan });
  await p.js(tab('Số liệu & bản đồ'));
  await p.doi(`${the}.querySelector('[role=status]')?.textContent.includes('Không tải được demo')`, 'báo hỏng khi mất cả bìa lẫn clip');
  await p.chup('hong-ca-hai-1300.png');
  await p.boChan();
  await p.js(`${the}.querySelector('[role=status] button').click()`);
  await p.doi(`${the}.querySelector('video').readyState>=2&&!${the}.querySelector('[role=status]')&&!location.hash`, 'bấm Thử lại thì hiện hình, không mở chi tiết', 20000);

  p = await trang('clip hỏng', base + '/', { chan: { mau: '*/demos/*.mp4', hong: true } });
  await p.js(tab('Số liệu & bản đồ'));
  await p.doi(`${the}.querySelector('[role=status]')?.textContent.includes('Không tải được clip')&&${the}.querySelector('[data-bia]').naturalWidth`, 'clip hỏng vẫn còn bìa và có lời báo');
  await p.chup('hong-clip-1300.png');

  p = await trang('tạm dừng', base + '/');
  await p.js(tab('Số liệu & bản đồ'));
  await p.doi(`!${the}.querySelector('video').paused&&${the}.querySelector('video').currentTime>0`, 'clip chạy khi trong màn hình');
  ok(await p.js(`return $$('article video').at(-1).getAttribute('src')===null`), 'thẻ ở xa chưa tải clip');
  await p.js(`const r=${the}.getBoundingClientRect();scrollTo(0,scrollY+r.bottom+60)`);
  await p.doi(`${the}.querySelector('video').paused`, 'clip dừng khi ra khỏi màn hình');
  await p.js(hetThe + `scrollTo(0,document.body.scrollHeight)`);
  await p.doi(`${the}.querySelector('video').getAttribute('src')===null`, 'gỡ clip khi thẻ đã xa');
  ok(await p.js(`return $$('article video[src]').length<=24`), 'không giữ quá nhiều clip cùng lúc');
  p.xong();
}

/** Bộ lọc dạng và khung hình, cộng dồn với nhóm; thứ tự thẻ xếp xen. */
async function boLoc() {
  const p = await trang('bộ lọc', base + '/');
  await p.js(tab('Bán hàng') + `nut('Bộ lọc').click();await new Promise(k=>setTimeout(k,60))`);
  const bam = (t) => `$$('section .rounded-2xl button').find(b=>b.textContent===${JSON.stringify(t)}).click();await new Promise(k=>setTimeout(k,60));`;
  const dem = async (ten, viec, dk) => {
    const so = await p.js(viec + hetThe + `return $$('article').length`);
    const dung = mauNhom('Bán hàng').filter(dk).length;
    ok(dung > 0 && so === dung, `lọc ${ten}: hiện ${so}, đúng là ${dung}`);
  };
  const [anh, doc, ngang] = [(s) => s.category === 'image', (s) => s.aspectRatio.includes('9:16'), (s) => s.aspectRatio.includes('16:9')];
  await dem('Ảnh', bam('Ảnh'), anh);
  await dem('Video', bam('Video'), (s) => !anh(s));
  await dem('Video dọc', bam('Dọc 9:16'), (s) => !anh(s) && doc(s));
  await dem('Video ngang', bam('Ngang 16:9'), (s) => !anh(s) && ngang(s));
  await dem('khung khác', bam('Tất cả') + bam('Vuông và khung khác'), (s) => !doc(s) && !ngang(s));
  await dem('bỏ lọc', bam('Mọi khung'), () => true);
  await p.js(tab('Thủ công & chất liệu'));
  await p.go('gấp giấy');
  ok((await p.js(tenThe))[0] === 'Thế Giới Gấp Giấy', 'tìm trong một nhóm');
  p.xong();
  // Màn hẹp chỉ có một cột nên thứ tự thẻ trên trang là thứ tự xếp; màn rộng chia cột nên không so được
  const d = await trang('thứ tự thẻ', base + '/', { w: 390, h: 844 });
  ok((await d.js(tab('Bán hàng') + hetThe + tenThe)).join() === xepMuc(mauNhom('Bán hàng')).map((s) => s.nameVi).join(), 'nhóm xếp xen ảnh với video');
  ok((await d.js(tab('Tất cả') + hetThe + tenThe)).join() === xepTrangDau(xepXen(STYLES)).map((s) => s.nameVi).join(), 'Tất cả: 12 thẻ đầu theo trang-dau.ts, rồi mẫu cùng cảnh nằm xen giữa mẫu khác');
  d.xong();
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
      const nutDau = await p.js(`return $$('header button').filter(b=>b.offsetWidth).map(b=>{const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;return{bam:[[-21,0],[21,0],[0,-21],[0,21]].every(([a,c])=>b.contains(document.elementFromPoint(x+a,y+c))),ten:b.getAttribute('aria-label'),chu:b.innerText.trim(),w:r.width,h:r.height,t:r.top,l:r.left,r:r.right}})`);
      // Tìm bằng ảnh, đổi nền, Gửi video; màn rộng thêm Kết nối AI, Thêm phong cách và (khi có mẫu tự thêm) Xuất JSON
      ok(nutDau.length === (w < 640 ? 3 : lan === 'thường' ? 5 : 6), `${lan}: ${nutDau.length} nút đầu trang`);
      ok(nutDau.every((b) => b.ten), `${lan}: nút đầu trang có nhãn cho trình đọc màn hình`);
      ok(nutDau.every((b) => b.h <= 44 && Math.abs(b.t + b.h / 2 - nutDau[0].t - nutDau[0].h / 2) < 1 && b.l >= 0 && b.r <= w), `${lan}: nút đầu trang một dòng, nằm gọn trong màn hình`);
      ok(nutDau.every((b, i) => !i || b.l >= nutDau[i - 1].r), `${lan}: nút đầu trang không đè nhau`);
      if (w < 640) ok(nutDau.every((b) => b.bam), `${lan}: vùng bấm đủ 44px`);
      ok(nutDau.some((b) => b.chu === 'Gửi video'), `${lan}: nút Gửi video hiện chữ`);
      if (w >= 768) ok(nutDau.some((b) => b.chu === 'Kết nối AI'), `${lan}: màn rộng hiện chữ`);
      ok(await p.js(`const e=[...document.querySelectorAll('header span')].find(x=>x.textContent==='AI Style Library');const lg=$$('header div').find(x=>x.textContent==='AS').getBoundingClientRect();return ${w < 768 ? '!e.offsetWidth' : 'e.offsetWidth>0&&e.scrollWidth<=e.offsetWidth'}&&lg.right<=$('header input').getBoundingClientRect().left&&e.offsetHeight<=28&&document.documentElement.scrollWidth<=innerWidth`), `${lan}: tên trang một dòng, không tràn ngang`);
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
  ok(await p.js(`return $('[data-gan-giong]').parentElement.scrollTop===0&&$('.fixed [role=dialog]>div').scrollTop===0`), 'mẫu mới đọc lại từ đầu');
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
  await p.js(tab('Tranh vẽ') + `nut('So sánh').click()`);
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

/** Thẻ nào cũng vừa khít hình: tỉ lệ khung lệch tỉ lệ hình dưới 3%, không có nền mờ. Chỉ hình ngoài khoảng 9:16 đến 1,9:1 mới được cắt. */
async function khungVuaHinh(w, h) {
  const p = await trang(`khung thẻ ${w}`, base + '/', { w, h });
  await p.js(hetThe);
  const kq = await p.js(`const ds=$$('article');for(const a of ds)for(const i of a.querySelectorAll('[data-bia]'))i.loading='eager';
    for(let n=0;n<100&&ds.some(a=>{const i=a.querySelector('[data-bia]');return i&&!i.complete});n++)await new Promise(k=>setTimeout(k,100));
    const lech=[];let do_=0;for(const a of ds){const i=a.querySelector('[data-bia]');if(!i?.naturalWidth)continue;do_++;const r=a.querySelector('[data-hinh]').getBoundingClientRect(),t=Math.min(1.9,Math.max(.5625,i.naturalWidth/i.naturalHeight));if(Math.abs(1-r.width/r.height/t)>.03||a.querySelector('img[aria-hidden]'))lech.push(a.querySelector('h3').textContent)}return{do_,lech}`);
  ok(kq.do_ >= STYLES.length - 25, `${w}: chỉ đo được ${kq.do_} thẻ`);
  ok(!kq.lech.length, `${w}: ${kq.lech.length} thẻ còn dải mờ hoặc lệch khung: ${kq.lech.slice(0, 5)}`);
  console.log(`Khung thẻ ${w}: đo ${kq.do_}, lệch ${kq.lech.length}`);
  p.xong();
}

/** Chữ nhỏ (dưới 18px) đạt 4,5:1 với nền, ở cả hai nền. Chữ nằm trên hình không đo được bằng cách này nên bỏ qua. */
const CHU_MO = (goc) => `const cv=document.createElement('canvas').getContext('2d',{willReadFrequently:true});const mau=s=>{cv.clearRect(0,0,1,1);cv.fillStyle=s;cv.fillRect(0,0,1,1);const d=[...cv.getImageData(0,0,1,1).data];d[3]/=255;return d};
  const sang=c=>{const[r,g,b]=c.map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};const de=(t,d)=>[0,1,2].map(i=>t[i]*t[3]+d[i]*(1-t[3]));
  const kem=[];for(const e of document.querySelectorAll(${JSON.stringify(goc)})){if(e.closest('[data-hinh],[data-khung-the],[data-khung-noi-bat],article .absolute,svg,script,button:disabled')||!e.offsetWidth)continue;
    const chu=e.matches('input')?e.placeholder:[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.data).join('').trim();if(!chu)continue;const s=getComputedStyle(e);if(parseFloat(s.fontSize)>=18)continue;
    let op=1;const lop=[];for(let q=e;q;q=q.parentElement){const c=getComputedStyle(q);op*=+c.opacity;const b=mau(c.backgroundColor);if(b[3])lop.push(b);if(b[3]>.98)break}
    if(!op)continue;let nen=[7,7,8];for(const b of lop.reverse())nen=de(b,nen);const c=mau(e.matches('input')?getComputedStyle(e,'::placeholder').color:s.color);c[3]*=op;const t=de(c,nen);
    const[a,b]=[sang(t),sang(nen)].sort((x,y)=>y-x);const ti=(a+.05)/(b+.05);if(ti<4.5)kem.push(chu.slice(0,24)+' '+s.fontSize+' '+ti.toFixed(1))}return [...new Set(kem)]`;
async function docDuoc() {
  for (const dark of [true, false]) {
    const ten = dark ? 'nền tối' : 'nền sáng';
    const p = await trang(`chữ ${ten}`, base + '/', { init: `try{localStorage.setItem('ai-style-library-theme-v1','${dark ? 'dark' : 'light'}')}catch{}` });
    await p.js(`nut('Bộ lọc').click();await new Promise(k=>setTimeout(k,500))`);
    const trangDau = await p.js(CHU_MO('header *,section *,main *'));
    ok(!trangDau.length, `${ten}: chữ nhỏ dưới 4,5:1 ở trang: ${trangDau.slice(0, 8)}`);
    await p.js(`location.hash='#/mau/ev-bento-keynote'`);
    await p.doi(`$('.fixed h2')`, 'chi tiết để đo chữ');
    await p.js(`await new Promise(k=>setTimeout(k,500))`);
    const chiTiet = await p.js(CHU_MO('.fixed [role=dialog] *'));
    ok(!chiTiet.length, `${ten}: chữ nhỏ dưới 4,5:1 ở chi tiết: ${chiTiet.slice(0, 8)}`);
    p.xong();
  }
}

/** Đầu trang: bìa mẫu nổi bật có trong 1 giây, nút chọn mẫu đổi đúng, bìa kế tiếp tải trước. */
async function noiBat(w, h) {
  // Giữ mọi clip lại không cho tải: hình vẫn phải hiện nhờ ảnh bìa
  const p = await trang(`mẫu nổi bật ${w}`, base + '/', { w, h, chan: { mau: '*/demos/*.mp4' } });
  const thay = (i) => `(()=>{const i=$('[data-lop="${MAU_NOI_BAT[i]}"] img');return i?.complete&&i.naturalWidth>0})()`;
  await p.doi(thay(0), 'bìa mẫu nổi bật đầu tiên', 1000);
  ok(await p.js(`const r=$('[data-khung-noi-bat]').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.width>300`), `${w}: khung nổi bật nằm trọn trong màn hình đầu`);
  ok(await p.js(`return $('[data-nhom=all]').getBoundingClientRect().bottom<=innerHeight`), `${w}: thấy thanh nhóm trong màn hình đầu`);
  await p.doi(thay(1), 'tải trước bìa mẫu kế tiếp', 3000);
  if (w >= 1024) {
    await p.js(`$$('[data-chon-noi-bat]')[3].click()`);
    await p.doi(thay(3) + `&&$('[data-ten-noi-bat]').textContent===${JSON.stringify(STYLES.find((s) => s.id === MAU_NOI_BAT[3]).nameVi)}`, 'đổi sang mẫu nổi bật 04', 1000);
  }
  p.xong();
}

/** Điện thoại: mục đang chọn hiện trọn; trang chi tiết có thanh dính đáy, không che nội dung cuối. */
async function dienThoai(w, h) {
  const p = await trang(`điện thoại ${w}`, base + '/', { w, h });
  for (const n of [...NHOM_NHU_CAU.map((x) => x.id), 'fav', 'all']) {
    await p.js(`$('[data-nhom="${n}"]').click();await new Promise(k=>{let c=0,t;const el=$('[data-nhom]').parentElement;const x=()=>{const s=el.scrollLeft;c=s===t?c+1:0;t=s;c>8?k():requestAnimationFrame(x)};setTimeout(x,60)})`);
    ok(await p.js(`const b=$('[data-nhom="${n}"]'),r=b.getBoundingClientRect(),o=b.parentElement.getBoundingClientRect();const mo=b.parentElement.nextElementSibling?.offsetWidth||0;return r.left>=o.left-1&&r.right<=o.right-mo+1`), `${w}: mục ${n} đang chọn bị che`);
  }
  await p.mo(`${base}/#/mau/vh-manh-ghep`);
  await p.doi(`$('[data-thanh-day] button')`, 'thanh dính đáy');
  const d = await p.js(`await new Promise(k=>setTimeout(k,500));const b=$('[data-thanh-day] button').getBoundingClientRect(),c=$('.fixed [role=dialog]>div');const hinh=$('.fixed [data-hinh]').getBoundingClientRect(),san=$('.fixed [data-hinh]').parentElement.parentElement.getBoundingClientRect();c.scrollTo(0,c.scrollHeight);const cuoi=c.getBoundingClientRect().bottom;return{day:innerHeight-b.bottom,cao:b.height,che:cuoi-$('[data-thanh-day]').getBoundingClientRect().top,cuon:c.scrollHeight>c.clientHeight,tran:hinh.bottom-san.bottom}`);
  ok(d.day >= 0 && d.day <= 24 && d.cao >= 44, `${w}: nút Copy cho AI phải dính đáy ${JSON.stringify(d)}`);
  ok(d.che <= 1 && d.cuon, `${w}: thanh đáy che nội dung ${JSON.stringify(d)}`);
  ok(d.tran <= 1, `${w}: hình trong chi tiết đè lên chữ ${JSON.stringify(d)}`);
  await p.chup(`dien-thoai-chi-tiet-${w}.png`);
  p.xong();
}

/** Hiệu ứng: hình phóng từ thẻ vào chi tiết và thu về, thẻ hiện lần lượt, mẫu nổi bật dừng đúng lúc. */
async function hieuUng(w, h, coVT) {
  const p = await trang(`hiệu ứng ${w}${coVT ? '' : ' không có View Transitions'}`, base + '/', { w, h, init: coVT ? '' : 'delete Document.prototype.startViewTransition;' });
  const gia = `document.getAnimations().map(a=>a.effect.pseudoElement||'')`;
  const khoe = coVT ? `${gia}.includes('::view-transition-group(hinh-mau)')` : `$('[data-chi-tiet]')?.getAnimations().length>0`;
  const cho = `await new Promise(k=>setTimeout(k,600));`;
  await p.js(cho);
  // Đổi nhóm: các thẻ trong màn hình hiện lần lượt, xong dưới 0,5 giây, chỉ dùng transform và opacity
  const luot = await p.js(`$('[data-nhom=phim]').click();await new Promise(k=>setTimeout(k,40));return $$('article').flatMap(a=>a.getAnimations().filter(x=>x.effect.getTiming().fill==='backwards').map(x=>{const t=x.effect.getTiming();return{cho:t.delay,het:t.delay+t.duration,trong:a.getBoundingClientRect().top<innerHeight+11,kieu:Object.keys(x.effect.getKeyframes()[0]).filter(k=>!['offset','easing','composite','computedOffset'].includes(k)).sort().join()}}))`);
  ok(luot.length >= 1 && luot.every((x) => x.trong && x.het < 500 && x.kieu === 'opacity,transform') && (w < 500 || new Set(luot.map((x) => x.cho)).size > 2), `${w}: thẻ hiện lần lượt sai ${JSON.stringify(luot)}`);
  await p.js(cho);
  const id = await p.js(`return $('article').dataset.id`);
  for (const [cach, dong] of [['nút Đóng', () => p.js(`$('.fixed [aria-label="Đóng"]').click()`)], ['Esc', () => p.phim('Escape')], ['Back', () => p.js('history.back()')]]) {
    await p.js(`$('article').click()`);
    await p.doi(khoe, `hình phóng ra khi mở (${cach})`, 350);
    await p.doi(`location.hash==='#/mau/${id}'&&$('.fixed h2')`, 'chi tiết đã mở', 1000);
    await p.js(cho);
    ok(await p.js(`return !document.getAnimations().some(a=>a.effect.pseudoElement?.startsWith('::view-transition'))&&!$$('[style*=view-transition-name]').some(e=>e.style.viewTransitionName)`), `${w}: mở xong còn sót tên chuyển cảnh`);
    // Theo dõi từ trước khi đóng, vì lượt thu về chỉ dài 0,36 giây
    await p.js(`window.daThu=false;const t0=performance.now();(function x(){if(${khoe})window.daThu=true;if(performance.now()-t0<900)requestAnimationFrame(x)})()`);
    await dong();
    await p.doi(`!$('.fixed h2')&&!location.hash&&$('article').dataset.id==='${id}'`, `đóng bằng ${cach}`, 1200);
    ok(await p.js(cho + `return window.daThu`), `${w}: không thu hình về khi đóng bằng ${cach}`);
  }
  // Hai lớp hình chồng nhau không được cộng sáng (mặc định của trình duyệt), nếu không hình cháy trắng giữa chừng
  if (coVT) {
    const tron = await p.js(`$('article').click();let v=[];for(let i=0;i<60&&!v.length;i++){await new Promise(requestAnimationFrame);if(${khoe})v=['old','new'].flatMap(l=>['root','hinh-mau'].map(t=>getComputedStyle(document.documentElement,'::view-transition-'+l+'('+t+')').mixBlendMode))}${cho}history.back();${cho}return v`);
    ok(tron.length === 4 && tron.every((x) => x === 'normal'), `${w}: chuyển cảnh trộn màu kiểu ${tron}`);
  }
  // Copy xong nút đổi trạng thái ngay
  await p.js(`await navigator.clipboard.writeText('x').catch(()=>{});$('article').click();` + cho);
  await p.js(`$$('[data-chi-tiet] button').filter(b=>b.offsetWidth).find(b=>b.textContent.includes('Copy cho AI')).click()`);
  await p.doi(`$$('[data-chi-tiet] button').some(b=>b.offsetWidth&&b.classList.contains('nut-xong')&&b.textContent.includes('Đã copy'))`, 'nút Copy cho AI đổi trạng thái', 300);
  p.xong();
}

/** Mẫu nổi bật tự đổi theo vạch tiến độ; dừng khi rê chuột và khi đang mở chi tiết. */
async function vachTienDo() {
  const p = await trang('vạch tiến độ', base + '/', { w: 1440, h: 900 });
  const chay = `$('[data-vach]').getAnimations()[0]?.playState`;
  await p.doi(`${chay}==='running'`, 'vạch tiến độ chạy');
  const [x, y] = await p.js(`const r=$('[data-khung-noi-bat]').getBoundingClientRect();return[r.left+80,r.top+80]`);
  await p.c('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  await p.doi(`${chay}==='paused'`, 'vạch dừng khi rê chuột', 800);
  await p.c('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 100, y: 200 });
  await p.doi(`${chay}==='running'`, 'vạch chạy lại khi rời chuột', 800);
  await p.js(`$('[data-khung-noi-bat]').click()`);
  await p.doi(`$('.fixed h2')&&${chay}==='paused'&&$('[data-khung-noi-bat] video').paused`, 'vạch và clip dừng khi mở chi tiết', 2000);
  await p.js('history.back()');
  await p.doi(`!$('.fixed h2')&&${chay}==='running'`, 'vạch chạy lại khi đóng chi tiết', 2000);
  await p.js(`window.scrollTo(0,1500)`);
  await p.doi(`${chay}==='paused'`, 'vạch dừng khi cuộn khuất', 800);
  await p.js(`window.scrollTo(0,0);$('[data-vach]').getAnimations()[0].currentTime=6400`);
  await p.doi(`$('[data-ten-noi-bat]').textContent===${JSON.stringify(STYLES.find((s) => s.id === MAU_NOI_BAT[1]).nameVi)}`, 'hết vạch thì sang mẫu kế', 1500);
  p.xong();
}

/** Máy đặt giảm chuyển động: không hiệu ứng nào chạy, mẫu nổi bật đứng yên, mọi thứ vẫn bấm được. */
async function giamChuyenDong() {
  const p = await trang('giảm chuyển động', base + '/', { w: 1440, h: 900, giam: true, init: `const g=Document.prototype.startViewTransition;window.soVT=0;if(g)Document.prototype.startViewTransition=function(f){window.soVT++;return g.call(this,f)};` });
  await p.js(`await new Promise(k=>setTimeout(k,500))`);
  ok(await p.js(`return !$('[data-vach]')&&!$('[data-khung-noi-bat] video')&&$('[data-khung-noi-bat] img').naturalWidth>0`), 'giảm chuyển động: mẫu nổi bật phải đứng yên, còn ảnh bìa');
  const ten = await p.js(`return $('[data-ten-noi-bat]').textContent`);
  await p.js(`$('[data-nhom=phim]').click();await new Promise(k=>setTimeout(k,30))`);
  ok(await p.js(`return document.getAnimations().length===0`), 'giảm chuyển động: đổi nhóm không có hiệu ứng');
  await p.js(`$('article').click();await new Promise(k=>setTimeout(k,30))`);
  ok(await p.js(`return !!$('.fixed h2')&&window.soVT===0&&document.getAnimations().length===0`), 'giảm chuyển động: chi tiết mở ngay, không chuyển cảnh');
  await p.phim('Escape');
  await p.doi(`!$('.fixed h2')&&!location.hash`, 'đóng được chi tiết');
  await p.js(`$('[data-nhom=all]').click()`);
  await nghi(7000);
  ok(await p.js(`return $('[data-ten-noi-bat]').textContent`) === ten, 'giảm chuyển động: mẫu nổi bật không tự đổi');
  p.xong();
}

/** Phòng chiếu: mở, lướt bằng ngón tay, con lăn, phím; một clip chạy, tối đa 3 mẫu được dựng; tim, copy, Back, hết danh sách. */
const PHONG = `$('[data-phong-mau]:not([inert])')`;
const MAU_PHONG = `${PHONG}?.dataset.phongMau`;
async function phongChieu(w, h, dark) {
  const p = await trang(`phòng chiếu ${w}`, base + '/', { w, h, dark });
  const dt = w < 500;
  const dsNhom = xepMuc(mauNhom('Bán hàng')).map((s) => s.id);
  const o = async (i, ten) => p.doi(`${MAU_PHONG}===${JSON.stringify(dsNhom[i])}`, `mẫu thứ ${i + 1} (${ten})`, 2500);
  const vuot = async (dx, dy) => {
    const [x, y] = [w / 2, h / 2];
    await p.c('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let i = 1; i <= 6; i++) await p.c('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (dx * i) / 6, y: y + (dy * i) / 6 }] }), await nghi(16);
    await p.c('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  const lan = (deltaY) => p.c('Input.dispatchMouseEvent', { type: 'mouseWheel', x: w / 2, y: h / 2, deltaX: 0, deltaY });
  const nhip = async (ten) => {
    const d = await p.js(`return{mau:$$('[data-phong-mau]').length,chay:$$('video').filter(v=>!v.paused).length,src:$$('[data-phong-chieu] video[src]').length}`);
    ok(d.mau <= 3 && d.chay <= 1 && d.src <= 2, `phòng chiếu ${w}: ${ten} ${JSON.stringify(d)}`);
  };
  await p.js(tab('Bán hàng') + `scrollTo(0,500);$$('[data-mo-phong]').find(b=>b.offsetWidth).click()`);
  await o(0, 'mở từ trang đầu');
  await p.doi(`location.hash==='#/phong-chieu/${dsNhom[0]}'`, 'địa chỉ ghi mẫu đang xem');
  ok(await p.js(`return $('[data-phong-chieu]').contains(document.activeElement)&&$('[data-goi-y]').textContent.includes(${dt} ? 'Vuốt lên' : 'Lăn chuột')&&$('[data-phong-so]').textContent==='1 / ${dsNhom.length}'`), `phòng chiếu ${w}: tiêu điểm, gợi ý, số thứ tự lúc mở`);
  await nhip('vừa mở');
  await p.chup(`phong-chieu-${w}-${dark ? 'toi' : 'sang'}.png`);
  if (dt) {
    await vuot(0, -60 * 5);
    await o(1, 'vuốt lên');
    await vuot(0, -10);
    await vuot(-200, 20);
    await nghi(450);
    await o(1, 'chạm nhẹ hay vuốt ngang thì đứng yên');
    await vuot(0, 300);
    await o(0, 'vuốt xuống');
    await vuot(0, 300);
    await nghi(450);
    await o(0, 'mẫu đầu không lùi được nữa');
    ok(await p.js(`const r=${PHONG}.getBoundingClientRect();return Math.abs(r.top)<1&&Math.abs(r.height-innerHeight)<1`), `phòng chiếu ${w}: mẫu dính đúng một màn hình`);
  } else {
    // Bàn di: một cú vuốt kèm đuôi quán tính nhỏ dần chỉ sang một mẫu
    for (const d of [4, 18, 60, 110, 140, 120, 100, 84, 70, 60, 52, 45, 40, 40, 34, 30, 26, 22, 19, 16, 14, 12, 10, 8, 7, 6, 5, 4, 3, 2, 2, 1, 1]) await lan(d), await nghi(22);
    await o(1, 'một cú vuốt bàn di');
    await nghi(300);
    await lan(120);
    await o(2, 'một nấc con lăn');
    await nghi(600);
    await lan(-120);
    await o(1, 'lăn ngược');
    await p.phim('ArrowUp');
    await o(0, 'phím lên');
    await nghi(300);
  }
  ok(await p.js(`return !$('[data-goi-y]')`), `phòng chiếu ${w}: gợi ý mất sau lần lướt đầu`);
  // Hai chục lượt phím: luôn tối đa 3 mẫu, một clip
  for (let i = 1; i <= 12; i++) {
    await p.phim('ArrowDown');
    await o(i, 'phím xuống');
    await nhip(`mẫu ${i + 1}`);
  }
  const clip = dsNhom.findIndex((id, i) => i > 12 && STYLES.find((s) => s.id === id).demoVideoUrl && !STYLES.find((s) => s.id === id).khongTieng);
  for (let i = 13; i <= clip; i++) await p.phim('ArrowDown'), await o(i, 'phím xuống');
  const V = `${PHONG}.querySelector('video')`;
  await p.doi(`!${V}.paused&&${V}.currentTime>0&&${V}.muted`, 'clip đang xem tự chạy, chưa có tiếng');
  await p.js(`document.activeElement.blur()`);
  await p.phim(' ');
  await p.doi(`${V}.paused&&nut('Chạy clip')`, 'phím cách dừng clip');
  await p.phim(' ');
  await p.doi(`!${V}.paused`, 'phím cách chạy tiếp');
  await p.js(`${PHONG}.querySelector('[aria-label="Bật tiếng"]').click()`);
  await p.doi(`!${V}.muted`, 'bật tiếng');
  const tieng2 = dsNhom.findIndex((id, i) => i > clip && STYLES.find((s) => s.id === id).demoVideoUrl);
  for (let i = clip + 1; i <= tieng2; i++) await p.phim('ArrowDown'), await o(i, 'phím xuống');
  await p.doi(`!${V}.muted&&!${V}.paused`, 'mẫu sau vẫn giữ tiếng');
  const id = dsNhom[tieng2];
  await p.js(`${PHONG}.querySelector('[aria-label^="Yêu thích"]').click()`);
  await p.doi(`JSON.parse(localStorage.getItem('ai-style-library-favorites-v1')).includes('${id}')&&${PHONG}.querySelector('[aria-label^="Bỏ thích"]')`, 'tim vào chung mục Yêu thích');
  // Trình đọc màn hình và phím Tab không ra khỏi khung
  for (let i = 0; i < 9; i++) await p.phim('Tab');
  ok(await p.js(`const a=document.activeElement;return a.matches('button')&&$('[data-phong-chieu]').contains(a)&&!a.closest('[inert]')`), `phòng chiếu ${w}: Tab ra khỏi khung`);
  // Mở chi tiết rồi Back: về đúng mẫu đang xem. Back lần nữa: về lưới, đúng chỗ cũ
  await p.js(`${PHONG}.querySelector('[aria-label^="Mở chi tiết"]').click()`);
  await p.doi(`location.hash==='#/mau/${id}'&&$('[data-chi-tiet] h2')&&!$('[data-phong-chieu]')`, 'mở chi tiết từ Phòng chiếu');
  await p.js('history.back()');
  await o(tieng2, 'Back từ chi tiết');
  await p.js('history.back()');
  await p.doi(`!$('[data-phong-chieu]')&&!location.hash&&$('[data-nhom="ban-hang"]').ariaPressed==='true'&&scrollY>300`, 'một lần Back là về lưới, đúng nhóm, đúng chỗ');
  await p.doi(`!$$('[data-phong-chieu] video').length`, 'đóng rồi không còn clip nào của Phòng chiếu');
  // Từ chi tiết vào Phòng chiếu ở đúng mẫu đó; hết danh sách; về thẳng thư viện qua hai lớp
  await p.go('serum');
  const tim = await p.js(`return $$('article').map(a=>a.dataset.id)`);
  ok(tim.length > 1 && tim.length < 30, `phòng chiếu: từ khóa thử ra ${tim.length} mẫu`);
  await p.js(`$$('article').at(-1).click()`);
  await p.doi(`nut('Xem trong Phòng chiếu')`, 'nút Phòng chiếu trong chi tiết');
  await p.js(`nut('Xem trong Phòng chiếu').click()`);
  const cuoi = await p.js(`return $$('article').at(-1).dataset.id`);
  await p.doi(`${MAU_PHONG}==='${cuoi}'&&$('[data-phong-so]').textContent.endsWith('/ ${tim.length}')`, 'vào đúng mẫu, đúng danh sách đang tìm');
  for (let i = 0; i < tim.length && !(await p.js(`return !${PHONG}`)); i++) await p.phim('ArrowDown'), await nghi(250);
  await p.doi(`$('[data-phong-het]:not([inert])')?.textContent.includes('xem hết ${tim.length} mẫu')`, 'màn cuối');
  await p.chup(`phong-chieu-het-${w}.png`);
  await p.js(`nut('Xem lại từ đầu').click()`);
  await p.doi(`$('[data-phong-so]').textContent==='1 / ${tim.length}'`, 'xem lại từ đầu');
  for (let i = 0; i < tim.length; i++) await p.phim('ArrowDown'), await nghi(250);
  await p.js(`nut('Về thư viện').click()`);
  await p.doi(`!$('[data-phong-chieu]')&&!$('[data-chi-tiet]')&&!location.hash&&$('article')`, 'về thẳng thư viện');
  // Link riêng, link mẫu đã cất, link sai
  await p.mo(`${base}/#/phong-chieu/${dsNhom[5]}`);
  await o(5, 'link riêng');
  await p.phim('Escape');
  await p.doi(`!$('[data-phong-chieu]')&&!location.hash&&$('article')`, 'Esc thoát, kể cả khi vào từ link');
  await p.mo(`${base}/#/phong-chieu/khong-co`);
  await p.doi(`!$('[data-phong-chieu]')&&!location.hash&&document.body.textContent.includes('Không tìm thấy mẫu')`, 'báo link Phòng chiếu sai');
  await p.vua('sau Phòng chiếu');
  p.xong();
}

/** Lướt liền 30 mẫu trên mạng giả lập 10 Mbps, trễ 120 ms: bìa có ngay, clip cũ dừng hẳn, bộ nhớ không phình. */
async function phongChieuDai() {
  const p = await trang('phòng chiếu 30 mẫu', `${base}/#/phong-chieu`, { w: 390, h: 844 });
  await p.doi(MAU_PHONG, 'mẫu đầu');
  await p.c('Network.enable');
  await p.c('Network.emulateNetworkConditions', { offline: false, latency: 120, downloadThroughput: 1.25e6, uploadThroughput: 1.25e6 });
  await p.c('Performance.enable');
  const nho = async () => {
    await p.c('HeapProfiler.collectGarbage');
    const m = Object.fromEntries((await p.c('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]));
    return { heap: m.JSHeapUsedSize / 1e6, nut: m.Nodes };
  };
  await nghi(1000);
  const cho = [];
  const moc = [];
  for (let i = 1; i <= 30; i++) {
    cho.push(await p.js(`const cu=${MAU_PHONG},t=performance.now();dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown'}));for(;performance.now()-t<3000;await new Promise(requestAnimationFrame)){const m=${PHONG},b=m?.querySelector('[data-bia]');if(m?.dataset.phongMau!==cu&&(!b||b.complete&&b.naturalWidth&&!b.classList.contains('opacity-0')))break}return Math.round(performance.now()-t)`));
    await nghi(500);
    const d = await p.js(`const v=$$('video').filter(v=>!v.paused);return{chay:v.length,cu:v.filter(x=>x.closest('[inert]')||!x.closest('[data-phong-chieu]')).length,src:$$('[data-phong-chieu] video[src]').length,mau:$$('[data-phong-mau]').length}`);
    ok(d.chay <= 1 && !d.cu && d.src <= 2 && d.mau <= 3, `30 mẫu, mẫu ${i + 1}: còn clip cũ ${JSON.stringify(d)}`);
    if (i % 10 === 0) moc.push(await nho());
  }
  const lau = Math.max(...cho);
  ok(lau < 300, `30 mẫu: có mẫu chờ bìa ${lau} ms: ${cho}`);
  ok(moc[2].heap - moc[0].heap < 5 && moc[2].nut < moc[0].nut * 1.15, `30 mẫu: bộ nhớ tăng ${JSON.stringify(moc)}`);
  console.log(`Phòng chiếu 30 mẫu: bìa chậm nhất ${lau} ms, giữa ${cho.sort((a, b) => a - b)[15]} ms; bộ nhớ sau 10, 20, 30 mẫu ${moc.map((m) => m.heap.toFixed(1) + ' MB/' + m.nut + ' nút').join(', ')}`);
  p.xong();
}

/** Nút copy trong Phòng chiếu chép y như trong chi tiết và cộng một lượt dùng. Dùng bảng nhớ tạm nên chạy chung hàng. */
async function copyTrongPhong() {
  const p = await trang('copy trong Phòng chiếu', `${base}/#/phong-chieu/${DOC}`, { w: 390, h: 844 });
  await p.doi(`${MAU_PHONG}==='${DOC}'`, 'mẫu cần chép');
  const dung = `(JSON.stringify(Object.entries(localStorage)).match(/${DOC}[^}]*?uses[^0-9]*(\\d+)/)?.[1]??'0')`;
  const truoc = Number(await p.js(`return ${dung}`));
  await p.js(`await navigator.clipboard.writeText('chưa chép');[...${PHONG}.querySelectorAll('button')].find(b=>b.textContent.includes('Copy cho AI')).click()`);
  await p.doi(`await navigator.clipboard.readText()===${JSON.stringify(doanMacDinh(STYLES.find((s) => s.id === DOC), base, true))}`, 'chép đúng nội dung', 2000);
  await p.doi(`${PHONG}.textContent.includes('Đã copy')`, 'nút báo đã copy', 1500);
  ok(Number(await p.js(`return ${dung}`)) === truoc + 1, 'Phòng chiếu: copy phải cộng một lượt dùng');
  p.xong();
}

async function phongChieuGiam() {
  const p = await trang('phòng chiếu giảm chuyển động', `${base}/#/phong-chieu/bh-nguyen-lieu-bung`, { giam: true });
  await p.doi(`${PHONG}?.querySelector('[data-bia]').naturalWidth&&nut('Chạy clip')`, 'bìa và nút chạy');
  await nghi(700);
  ok(await p.js(`return $$('[data-phong-chieu] video').every(v=>v.paused)`), 'giảm chuyển động: clip không tự chạy');
  await p.js(`nut('Chạy clip').click()`);
  await p.doi(`!${PHONG}.querySelector('video').paused`, 'bấm thì clip chạy');
  ok(await p.js(`const cu=${MAU_PHONG};dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown'}));await new Promise(k=>setTimeout(k,40));const m=${PHONG};return m.dataset.phongMau!==cu&&Math.abs(m.getBoundingClientRect().top)<1&&!document.getAnimations().some(a=>a.effect.target?.closest('[data-phong-chieu]'))`), 'giảm chuyển động: sang mẫu tức thì');
  p.xong();
}

async function giaoDien(w, h, dark) {
  const ma = `${w}-${dark ? 'toi' : 'sang'}`;
  const p = await trang(ma, base + '/', { w, h, dark });
  await p.vua('trang đầu');
  for (const [t, f] of [['Bán hàng', 'ban-hang'], ['Kiến thức', 'kien-thuc'], ['Số liệu & bản đồ', 'so-lieu'], ['Hoạt hình & nhân vật', 'nhan-vat'], ['Tranh vẽ', 'tranh'], ['Góc máy & ánh sáng', 'goc-may']]) {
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
    const nhan = await p.js(`const v=$('.fixed video');return v&&{giay:v.duration,chu:[...v.parentElement.querySelectorAll('span')].map(e=>e.textContent.trim()).find(t=>/^Clip/.test(t)),tieng:!!nut('Bật tiếng')}`);
    if (nhan) ok(nhan.tieng === !id.startsWith('ev-'), `${ma}: nút bật tiếng ${id} sai`);
    if (nhan) ok(nhan.chu === (nhan.giay <= 6 ? `Clip ${Math.round(nhan.giay)} giây` : 'Clip'), `${ma}: nhãn clip ${id} sai ${JSON.stringify(nhan)}`);
    await p.vua('chi tiết ' + id);
    ok(await p.js(`const m=$('.fixed [role=dialog]>div');return m.scrollWidth<=m.clientWidth`), `${ma}: chi tiết ${id} tràn ngang`);
    await p.chup(`chi-tiet-${f}-${ma}.png`);
  }
  p.xong();
}

// Hai bài dùng bảng nhớ tạm chung của máy nên phải chạy lần lượt
const chay = async (viec) => {
  const lam = viec.map((v) => {
    const ten = v.name || String(v).replace('() => ', '').slice(0, 60);
    dangLam.add(ten);
    return v().finally(() => dangLam.delete(ten));
  });
  for (const r of await Promise.allSettled(lam)) if (r.status === 'rejected') hong.push(String(r.reason));
  for (const id of dangMo.splice(0)) await cmd('Target.disposeBrowserContext', { browserContextId: id }).catch(() => {});
};
// Chạy từng đợt: mở quá nhiều trang có clip cùng lúc làm máy nghẽn và bài kiểm trượt oan
// DOT=1,3 để chỉ chạy vài đợt khi đang sửa
const DOT = [
  [nhomVaTim, chanLuuTru, () => chuClip(1300, 900), () => chuClip(390, 844), biaVaClip],
  [congDong, boLoc, dauTrang, () => ganGiong(1300, 900), () => ganGiong(390, 844), () => soSanh(1300, 900, false), () => soSanh(390, 844, true), theChiaSe, moLinkGui],
  [() => thichVaLink().finally(copyChoAi).finally(copyTrongSoSanh).finally(copyTheoLuaChon).finally(copyTrongPhong), taiMau, () => giaoDien(1300, 900, false), () => giaoDien(1300, 900, true), () => giaoDien(390, 844, false), () => giaoDien(390, 844, true)],
  [() => khungVuaHinh(1300, 900), () => khungVuaHinh(390, 844), docDuoc, () => noiBat(1440, 900), () => noiBat(390, 844), () => noiBat(360, 740), () => dienThoai(390, 844), () => dienThoai(360, 740), () => chuyenMau(1440, 900), () => chuyenMau(390, 844), chiTietLon],
  [() => hieuUng(1440, 900, true).finally(() => hieuUng(390, 844, true)).finally(() => hieuUng(1440, 900, false)), vachTienDo, giamChuyenDong],
  [() => phongChieu(1440, 900, true), () => phongChieu(390, 844, false), phongChieuGiam, phongChieuDai],
];
const chonDot = process.env.DOT?.split(',').map(Number);
for (const [i, viec] of DOT.entries()) if (!chonDot || chonDot.includes(i + 1)) await chay(viec);
if (mangHong.size) console.log(`Ảnh/clip ngoài không tải được (${mangHong.size}):\n- ${[...mangHong].join('\n- ')}`);
console.log(`Ảnh chụp: ${anh}`);
if (hong.length) console.error(`Hỏng ${hong.length}, đạt ${dat}:\n- ${hong.join('\n- ')}`);
else console.log(`Giao diện đạt ${dat} kiểm tra.`);
ket(hong.length ? 1 : 0);
