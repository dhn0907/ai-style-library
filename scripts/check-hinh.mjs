#!/usr/bin/env node
// Cuộn hết từng nhóm với bộ nhớ trống trên mạng giả lập 10 Mbps, trễ 120 ms: sau 2,5 giây ở mỗi màn hình
// không thẻ nào được trống, và mọi thẻ trừ veo- phải có hình thật.
// Dùng: npm run build && npm run check:hinh   (DIST=/thư/mục/dist để đo bản khác, CHO=1500 để đổi thời gian chờ)
import { STYLES } from '../src/data/library.ts';
import { NHOM_NHU_CAU, nhomNhuCau } from '../src/data/nhom-nhu-cau.ts';
import { base, cmd, gioiHan, ket, nghi } from './lib/chrome.mjs';

const CHO = Number(process.env.CHO || 2500);
gioiHan(115);

const phien = async (w, h) => {
  const { browserContextId } = await cmd('Target.createBrowserContext');
  const { targetId } = await cmd('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await cmd('Target.attachToTarget', { targetId, flatten: true });
  const c = (m, p) => cmd(m, p, sessionId);
  if (w) await c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 500 });
  await c('Emulation.setFocusEmulationEnabled', { enabled: true });
  const js = async (e) => {
    const r = await c('Runtime.evaluate', { expression: `(async()=>{${e}})()`, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description);
    return r.result.value;
  };
  return { c, js, dong: () => cmd('Target.disposeBrowserContext', { browserContextId }) };
};
// Trang riêng để đọc điểm ảnh của ảnh chụp: khung một màu là khung trống, dù trang có nói gì
const soi = await phien();
const doPhang = (png, o) =>
  soi.js(`const b=await createImageBitmap(await (await fetch('data:image/png;base64,${png}')).blob());const cv=new OffscreenCanvas(b.width,b.height),x=cv.getContext('2d');x.drawImage(b,0,0);
    return ${JSON.stringify(o)}.map(([l,t,w,h])=>{const d=x.getImageData(l,t,w,h).data;let s=0,q=0,n=0;for(let i=0;i<d.length;i+=16){const v=d[i]*.3+d[i+1]*.6+d[i+2]*.1;s+=v;q+=v*v;n++}return Math.sqrt(Math.max(0,q/n-(s/n)**2))})`);

const dang = {};
setTimeout(() => console.error('Đang chậm ở: ' + JSON.stringify(dang)), 95000).unref();
const tong = { man: 0, the: 0, hinh: 0, chu: 0, do: 0, trong: 0 };
const hong = [];
async function nhom(ten, w, h, phan = 0, soPhan = 1) {
  const { c, js, dong } = await phien(w, h);
  await c('Page.navigate', { url: base + '/' });
  for (let i = 0; i < 100 && !(await js(`return !!document.querySelector('article')`).catch(() => 0)); i++) await nghi(50);
  // Chọn nhóm và mở hết "Tải thêm ngay" khi mạng bị chặn, rồi mới bật mạng 10 Mbps để đo từ đầu
  await c('Network.enable');
  await c('Network.emulateNetworkConditions', { offline: false, latency: 120, downloadThroughput: 1.25e6, uploadThroughput: 1.25e6 });
  const cao = await js(`const nut=t=>[...document.querySelectorAll('button')].find(b=>b.textContent.includes(t));
    [...document.querySelectorAll('section button.rounded-full')].find(b=>b.textContent.startsWith(${JSON.stringify(ten)})).click();
    for(let b,i=0;i<20;i++){await new Promise(k=>setTimeout(k,40));(b=nut('Tải thêm ngay'))&&b.click()}
    const g=document.querySelector('article').parentElement.getBoundingClientRect();return [g.top+scrollY,g.bottom+scrollY]`);
  const so = Math.ceil((cao[1] - cao[0]) / h);
  const [tu, den] = [Math.floor((so * phan) / soPhan), Math.floor((so * (phan + 1)) / soPhan)];
  // Phần sau bắt đầu từ màn liền trước (phần trước đã đo màn đó) như người cuộn tới, không nhảy thẳng từ trang vừa mở
  if (tu) {
    await js(`scrollTo(0,${Math.round(cao[0] + (tu - 1) * h)})`);
    await nghi(CHO);
  }
  for (let i = tu; i < den; i++) {
    dang[`${ten} ${w}px phần ${phan + 1}`] = `màn ${i + 1}, tới màn ${den}`;
    await js(`scrollTo(0,${Math.round(cao[0] + i * h)})`);
    await nghi(CHO);
    const the = await js(`return [...document.querySelectorAll('article')].flatMap(a=>{const k=a.firstElementChild.firstElementChild,r=k.getBoundingClientRect();
      const t=Math.max(0,r.top+r.height*.2),d=Math.min(innerHeight,r.bottom);if(d-t<60)return[];
      const co=[...k.querySelectorAll('img[data-bia],img[data-chinh],img:not([aria-hidden])')].some(m=>m.complete&&m.naturalWidth&&getComputedStyle(m).opacity>0)||[...k.querySelectorAll('video')].some(v=>v.readyState>=2);
      return [{ten:a.querySelector('h3').textContent,o:[r.left,t,r.width,d-t].map(Math.round),co:co||!k.querySelector('img,video'),chu:!!k.querySelector('[role=status]'),veo:k.querySelector('video')?.dataset.veo==='1'||!!k.querySelector('video')&&!k.querySelector('img')}]})`);
    const { data } = await c('Page.captureScreenshot', { format: 'png' });
    const lech = await doPhang(data, the.map((t) => t.o));
    tong.man++;
    the.forEach((t, j) => {
      tong.the++;
      const hinh = t.co && lech[j] > 3;
      if (hinh) tong.hinh++;
      else if (t.chu) tong.chu++;
      else if (lech[j] > 3) tong.do++;
      else tong.trong++;
      // Clip veo- nằm ở máy chủ ngoài và không có bìa: chỉ cần dòng trạng thái
      if (!hinh && !(t.chu && t.veo)) hong.push(`${ten} ${w}px, màn ${i + 1}/${so}: "${t.ten}" ${t.chu ? 'mới có dòng trạng thái' : lech[j] > 3 ? 'hiện nhưng chưa tải xong' : 'trống'} (độ lệch ${lech[j].toFixed(1)})`);
    });
  }
  delete dang[`${ten} ${w}px phần ${phan + 1}`];
  await dong();
}

const chia = (ten, w, h, soPhan) => Array.from({ length: soPhan }, (_, i) => () => nhom(ten, w, h, i, soPhan));
const viec = [
  ...NHOM_NHU_CAU.flatMap((n) => chia(n.ten, 1300, 900, STYLES.filter((s) => nhomNhuCau(s) === n.id).length > 70 ? 2 : 1)),
  ...chia('Bán hàng', 390, 844, 3), ...['Góc máy & ánh sáng', 'Hoạt hình & nhân vật', 'Thủ công & chất liệu'].flatMap((t) => chia(t, 390, 844, 2)), ...chia('Game & màn hình', 390, 844, 2),
];
// Mỗi lúc 12 trang: mở hết gần 30 trang một lượt thì máy nghẽn, hình đã về mà trang chưa kịp ghi nhận, bài trượt oan
await Promise.all(Array.from({ length: 12 }, async () => {
  for (let v; (v = viec.pop()); ) await v().catch((e) => hong.push(String(e)));
}));
const ke = `${tong.man} màn hình, ${tong.the} lượt thẻ: ${tong.hinh} có hình, ${tong.chu} có dòng trạng thái, ${tong.do} hiện nhưng chưa tải xong, ${tong.trong} trống`;
if (hong.length) console.error(`Hình chưa đạt (${ke}). Hỏng ${hong.length}:\n- ${hong.join('\n- ')}`);
else console.log(`Hình đạt: ${ke}.`);
ket(hong.length ? 1 : 0);
