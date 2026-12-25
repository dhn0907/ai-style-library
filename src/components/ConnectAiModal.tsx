import { useState } from 'react';
import { X, Copy, Check, Cpu, Terminal, Globe, Image as ImageIcon, ExternalLink } from 'lucide-react';
import { REVERSE_IMAGE_PROMPT } from '../utils/aiHandoff';

interface Props {
  open: boolean;
  onClose: () => void;
  totalStyles: number;
  webMcpActive: boolean;
}

export function ConnectAiModal({ open, onClose, totalStyles, webMcpActive }: Props) {
  const [copied, setCopied] = useState<string | null>(null);
  if (!open) return null;

  const origin = window.location.origin;
  const skillCmd = 'npx skills add dhn0907/ai-style-library';
  const mcpUrl = `${origin}/api/mcp`;
  const llmsUrl = `${origin}/llms.txt`;
  const mcpConfig = JSON.stringify(
    {
      mcpServers: {
        'ai-style-library': {
          url: mcpUrl,
        },
      },
    },
    null,
    2,
  );

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {}
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#12141A] text-white border border-white/10 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E5A93C]/15 text-[#F5C563] border border-[#E5A93C]/30 flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold">Kết nối AI-Native 2026</h2>
              <p className="text-xs text-zinc-400">
                Cho phép mọi AI Agent tự cài, tự tìm và đọc trực tiếp {totalStyles} phong cách
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Đóng"
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* 1. skills.sh 1-line install */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-white">
                <Terminal className="w-4 h-4 text-[#F5C563]" />
                <span>1. Cài vào não AI bằng 1 dòng lệnh (skills.sh)</span>
              </div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                Claude · Cursor · Antigravity
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              Cài 1 lần duy nhất để AI trên máy tự thuộc toàn bộ kho phong cách — không cần mở web copy-paste nữa.
            </p>
            <div className="flex items-center justify-between gap-2 bg-[#0B0C0F] border border-white/10 rounded-lg px-3.5 py-2.5">
              <code className="text-xs font-mono text-[#F5C563] truncate">{skillCmd}</code>
              <button
                onClick={() => copy(skillCmd, 'skill')}
                className="px-2.5 py-1 rounded-md bg-white text-black text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer hover:bg-zinc-200"
              >
                {copied === 'skill' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied === 'skill' ? 'Đã copy' : 'Copy'}
              </button>
            </div>
          </div>

          {/* 2. Remote MCP Server */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-white">
                <Cpu className="w-4 h-4 text-sky-400" />
                <span>2. Cổng Remote MCP miễn phí (/api/mcp)</span>
              </div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-sky-500/15 text-sky-300">
                3 tools: search · spec · mix
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              Gắn địa chỉ này vào phần MCP của Claude / Cursor / Antigravity để AI tự tra cứu và trộn phong cách ngay trong ô chat.
            </p>
            <div className="relative bg-[#0B0C0F] border border-white/10 rounded-lg p-3">
              <pre className="text-xs font-mono text-zinc-200 overflow-x-auto pr-20">{mcpConfig}</pre>
              <button
                onClick={() => copy(mcpConfig, 'mcp')}
                className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                {copied === 'mcp' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied === 'mcp' ? 'Đã copy' : 'Copy JSON'}
              </button>
            </div>
          </div>

          {/* 3. llms.txt + Zero-token Reverse Image lookup */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-white">
                <Globe className="w-4 h-4 text-amber-400" />
                <span>3. Mục lục cho mọi AI (/llms.txt) &amp; Tìm từ ảnh (0đ token)</span>
              </div>
              <a
                href={llmsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-[#F5C563] hover:underline flex items-center gap-1"
              >
                Mở llms.txt <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="text-xs text-zinc-400">
              Muốn tìm phong cách giống 1 ảnh/video bạn thích mà <strong>không tốn token của web</strong>? Bấm nút dưới rồi dán kèm ảnh vào ChatGPT / Claude / Gemini của chính bạn:
            </p>
            <button
              onClick={() => copy(REVERSE_IMAGE_PROMPT, 'reverse')}
              className="w-full py-2.5 px-4 rounded-xl bg-[#E5A93C] hover:bg-[#F0B84B] text-black text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              {copied === 'reverse' ? <Check className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
              {copied === 'reverse'
                ? 'Đã copy! Giờ mở ChatGPT/Claude, thả ảnh vào và dán'
                : 'Copy câu lệnh: Tìm phong cách khớp nhất từ ảnh của bạn (0đ)'}
            </button>
          </div>

          {/* 4. WebMCP Status Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${webMcpActive ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              <span>
                <strong>WebMCP (W3C 2026):</strong>{' '}
                {webMcpActive
                  ? 'Đang bật — Trình duyệt AI đã nhận 3 công cụ của trang này'
                  : 'Đã tích hợp sẵn — Tự kích hoạt khi mở trên trình duyệt AI hỗ trợ WebMCP'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
