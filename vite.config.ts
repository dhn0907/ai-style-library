import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { STYLES } from './src/data/library'
import { tinhGanGiong } from './src/utils/ganGiong'
import { fileBia, lanLuot, mauChinh } from './scripts/lib/hinh-bia.mjs'

/** Đưa styles/<id>/STYLE.md lên web để link trong "Copy cho AI" mở được. */
function styleMd(): Plugin {
  const goc = path.resolve(__dirname, 'styles')
  return {
    name: 'style-md',
    configureServer(server) {
      server.middlewares.use('/styles', (req, res, next) => {
        const id = /^\/([a-z0-9-]+)\/STYLE\.md$/.exec((req.url ?? '').split('?')[0])?.[1]
        const f = id && path.join(goc, id, 'STYLE.md')
        if (!f || !fs.existsSync(f)) return next()
        res.setHeader('content-type', 'text/markdown; charset=utf-8')
        res.end(fs.readFileSync(f))
      })
    },
    generateBundle() {
      for (const id of fs.readdirSync(goc)) {
        const f = path.join(goc, id, 'STYLE.md')
        if (fs.existsSync(f)) this.emitFile({ type: 'asset', fileName: `styles/${id}/STYLE.md`, source: fs.readFileSync(f) })
      }
    },
  }
}

/** "Mẫu gần giống" tính sẵn từ dữ liệu lúc build, trình duyệt chỉ đọc bảng kết quả. */
function ganGiong(): Plugin {
  const ten = 'virtual:gan-giong'
  return {
    name: 'gan-giong',
    resolveId: (id) => (id === ten ? '\0' + ten : undefined),
    load: (id) => (id === '\0' + ten ? `export default ${JSON.stringify(tinhGanGiong(STYLES))}` : undefined),
  }
}

/** Màu chính của từng mẫu, lấy từ ảnh bìa trong kho: 3 chữ số hex mỗi mẫu, nối liền theo thứ tự STYLES. Không đọc được thì để "---". */
function mauHinh(): Plugin {
  const ten = 'virtual:mau-hinh'
  return {
    name: 'mau-hinh',
    resolveId: (id) => (id === ten ? '\0' + ten : undefined),
    async load(id) {
      if (id !== '\0' + ten) return
      const mau = await lanLuot(STYLES, async (s) => {
        const f = fileBia(s)
        return f ? (await mauChinh(f)).map((x) => Math.round(x / 17).toString(16)).join('') : '---'
      })
      return `export default ${JSON.stringify(mau.join(''))}`
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), styleMd(), ganGiong(), mauHinh()],
})
