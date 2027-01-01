// Máy chủ tĩnh cho thư mục dist và Chrome headless, dùng chung cho check-ui và check-hinh.
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';

// DIST=/đường/dẫn để thử một bản build khác
const dist = path.resolve(process.env.DIST || path.join(import.meta.dirname, '../../dist'));
export const tmp = (p) => fs.mkdtempSync(path.join(os.tmpdir(), p));

const MIME = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', md: 'text/markdown; charset=utf-8', mp4: 'video/mp4' };
// Chạy đúng file api/community.js như Vercel, nhưng luôn ở chế độ chưa nối cơ sở dữ liệu để bài kiểm không ghi vào số liệu thật
delete process.env.SUPABASE_URL;
delete process.env.SUPABASE_ANON_KEY;
const { default: congDong } = await import('../../api/community.js');
const goiApi = async (q, r) => {
  let body = '';
  for await (const x of q) body += x;
  r.status = (ma) => ((r.statusCode = ma), r);
  r.json = (d) => r.setHeader('content-type', 'application/json').end(JSON.stringify(d));
  await congDong(Object.assign(q, { body, query: {} }), r);
};

const doiHuong = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '../../vercel.json'), 'utf8')).rewrites.map((r) => new RegExp(`^${r.source.replace(/\/:\w+\*/, '(/[^/]+)*')}/?$`));

const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/api/community') return goiApi(q, r).catch(() => r.writeHead(500).end());
  // Như Vercel: thư mục có index.html thì trả file đó; /m/<id> không có mẫu thì theo "rewrites" trong vercel.json
  let f = path.join(dist, u);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f) && doiHuong.some((x) => x.test(u))) f = path.join(dist, 'index.html');
  if (!f.startsWith(dist + path.sep) || !fs.existsSync(f)) return r.writeHead(404).end();
  const type = MIME[path.extname(f).slice(1)] || 'application/octet-stream';
  if (q.method === 'HEAD') return r.writeHead(200, { 'content-type': type }).end();
  const buf = fs.readFileSync(f);
  const m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || '');
  if (!m) return r.writeHead(200, { 'content-type': type, 'accept-ranges': 'bytes' }).end(buf);
  const [a, b] = [+m[1], m[2] ? +m[2] : buf.length - 1];
  r.writeHead(206, { 'content-type': type, 'accept-ranges': 'bytes', 'content-range': `bytes ${a}-${b}/${buf.length}` }).end(buf.subarray(a, b + 1));
});
await new Promise((k) => srv.listen(0, '127.0.0.1', k));
export const base = `http://127.0.0.1:${srv.address().port}`;

export const nghi = (ms) => new Promise((k) => setTimeout(k, ms));

// Cả máy chỉ một Chrome ẩn một lúc. Script ngoài repo cũng xếp chung hàng này: giữ đúng cổng, tên file pid và tiền tố 'asl-c-'.
// Xếp hàng ngay lúc import nên thời gian chờ không tính vào gioiHan().
const CONG = 47391; // cổng làm khoá: script chết kiểu gì hệ điều hành cũng tự nhả
const PID = path.join(os.tmpdir(), 'asl-chrome.pid');
const CHO_LUOT = 600; // giây
const giuCong = () =>
  new Promise((k, no) => {
    const s = net.createServer((c) => c.destroy());
    s.once('error', (e) => (e.code === 'EADDRINUSE' ? k(false) : no(e)));
    s.listen(CONG, '127.0.0.1', () => k(true));
  });
// Script trước vừa bị kill -9 thì cổng đã nhả nhưng Chrome của nó còn sống thêm khoảng 1 giây
const chromeCuConSong = () => {
  const pid = fs.existsSync(PID) ? Number(fs.readFileSync(PID, 'utf8')) : 0;
  return pid > 1 && String(spawnSync('ps', ['-p', String(pid), '-o', 'command='], { encoding: 'utf8' }).stdout).includes('asl-c-');
};
const han = Date.now() + CHO_LUOT * 1000;
for (let giu = false, bao = false; !(giu ||= await giuCong()) || chromeCuConSong(); await nghi(300)) {
  if (Date.now() > han) throw new Error(`Chờ ${CHO_LUOT} giây chưa tới lượt: ${giu ? `Chrome ẩn cũ chưa tắt (pid trong ${PID})` : `script khác vẫn giữ cổng ${CONG}`}.`);
  if (!bao) console.error('Đang chờ Chrome ẩn của script khác tắt...');
  bao = true;
}

// Mọi đường thoát (xong, lỗi không ai bắt, bị ngắt) đều qua 'exit'
for (const [s, ma] of [['SIGINT', 130], ['SIGTERM', 143], ['SIGHUP', 129]]) process.on(s, () => process.exit(ma));
const chrome = spawn(
  process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', '--remote-debugging-port=0', '--no-first-run', '--disable-extensions', `--user-data-dir=${tmp('asl-c-')}`, 'about:blank'],
  { stdio: ['ignore', 'ignore', 'pipe'] },
);
process.on('exit', () => chrome.kill('SIGKILL'));
if (chrome.pid) {
  fs.writeFileSync(PID, String(chrome.pid));
  // Script bị kill -9 thì không tự dọn được: tiến trình canh này tắt Chrome hộ, rồi tự thoát
  const canh = 'while kill -0 "$1" 2>/dev/null; do kill -0 "$2" 2>/dev/null || { kill -9 "$1"; exit; }; sleep 1; done';
  spawn('/bin/sh', ['-c', canh, 'canh-chrome', String(chrome.pid), String(process.pid)], { detached: true, stdio: 'ignore' }).unref();
}
export const ket = (c) => process.exit(c);
/** Quá giờ thì dừng hẳn, không để Chrome treo lại. */
export const gioiHan = (giay) => setTimeout(() => (console.error(`Quá ${giay} giây, dừng.`), ket(1)), giay * 1000).unref();
const wsUrl = await new Promise((k, no) => {
  let b = '';
  // Không mở được thì thoát ngay, đừng giữ lượt của script khác
  setTimeout(() => no(new Error('Chrome ẩn không sẵn sàng sau 30 giây.')), 30000).unref();
  chrome.on('exit', () => no(new Error('Chrome ẩn tắt trước khi sẵn sàng.')));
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
export const nghe = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (!m.id) return nghe.forEach((f) => f(m));
  const [k, no] = cho.get(m.id);
  cho.delete(m.id);
  m.error ? no(new Error(m.error.message)) : k(m.result);
};
export const cmd = (method, params = {}, sessionId) =>
  new Promise((k, no) => (cho.set(++so, [k, no]), ws.send(JSON.stringify({ id: so, method, params, sessionId }))));
