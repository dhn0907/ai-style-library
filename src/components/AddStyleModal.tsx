import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import type { StyleCategory, StyleItem } from '../data/styles';

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (item: StyleItem) => void;
}

export function AddStyleModal({ open, onClose, onAdd }: Props) {
  const [nameVi, setNameVi] = useState('');
  const [tag, setTag] = useState('');
  const [category, setCategory] = useState<StyleCategory>('custom');
  const [previewUrl, setPreviewUrl] = useState('');
  const [demoVideoUrl, setDemoVideoUrl] = useState('');
  const [tools, setTools] = useState('Nano Banana, Google Flow, Claude Code');
  const [summaryVi, setSummaryVi] = useState('');
  const [stylePrompt, setStylePrompt] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameVi.trim() || !stylePrompt.trim()) return;
    const cleanSlug = (tag.trim() || nameVi.trim())
      .toLowerCase()
      .replace(/^@/, '')
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-|-$/g, '') || `custom-${Date.now()}`;

    const newItem: StyleItem = {
      id: `user-${cleanSlug}-${Date.now()}`,
      tag: `@${cleanSlug}`,
      nameVi: nameVi.trim(),
      nameEn: nameVi.trim(),
      category,
      subCategory: 'Phong cách tự thêm',
      sourceRepo: 'Tự lưu bởi Team',
      sourceUrl: '',
      previewUrl: previewUrl.trim(),
      demoVideoUrl: demoVideoUrl.trim() || undefined,
      isAnimatedDemo: Boolean(demoVideoUrl.trim()) || previewUrl.toLowerCase().endsWith('.gif') || previewUrl.toLowerCase().endsWith('.webp'),
      summaryVi: summaryVi.trim() || 'Phong cách mới do đội nhóm sưu tầm hoặc tự sáng tạo.',
      bestFor: ['Lưu trữ nội bộ', 'Dùng lại nhanh cho team'],
      compatibleTools: tools.split(',').map((t) => t.trim()).filter(Boolean),
      aspectRatio: '9:16 / 16:9',
      keywords: [cleanSlug, 'custom style'],
      stylePrompt: stylePrompt.trim(),
      fullStyleMd: `# ${nameVi.trim()}\n\n- **Tag:** \`@${cleanSlug}\`\n\n## Style Prompt\n\`\`\`text\n${stylePrompt.trim()}\n\`\`\`\n`,
      exampleSubject: 'sản phẩm hoặc chủ đề của bạn',
    };
    onAdd(newItem);
    setNameVi('');
    setTag('');
    setPreviewUrl('');
    setDemoVideoUrl('');
    setSummaryVi('');
    setStylePrompt('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#12141A] border border-white/10 rounded-2xl shadow-2xl p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <h2 className="text-lg font-bold text-white">Thêm phong cách mới vào kho</h2>
            <p className="text-xs text-zinc-400">Lưu phong cách bạn tự sáng tạo hoặc sưu tầm được.</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mb-4 px-3 py-2.5 rounded-xl bg-[#E5A93C]/10 border border-[#E5A93C]/25 text-xs text-[#F5C563] leading-relaxed">
          Mẫu bạn thêm chỉ lưu trên trình duyệt này. Người khác và máy khác không thấy; xóa dữ liệu trình duyệt là mất. Muốn giữ lại, bấm "Xuất JSON" ở đầu trang.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Tên phong cách *</label>
              <input
                required
                value={nameVi}
                onChange={(e) => setNameVi(e.target.value)}
                placeholder="VD: Studio Sản Phẩm Minimal"
                className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white focus:outline-none focus:border-[#E5A93C]"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Nhóm phong cách</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as StyleCategory)}
                className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white focus:outline-none focus:border-[#E5A93C]"
              >
                <option value="custom">Tự sáng tạo</option>
                <option value="image">Ảnh AI</option>
                <option value="video">Video AI</option>
                <option value="explainer">Explainer 3D & Code</option>
                <option value="artmotion">Art Motion (Hội họa)</option>
                <option value="stickman">Stickman Director</option>
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Từ khóa gọi nhanh (@tag)</label>
              <input
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="VD: @studio-minimal"
                className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-[#E5A93C]"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Công cụ AI tương thích</label>
              <input
                value={tools}
                onChange={(e) => setTools(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white text-xs focus:outline-none focus:border-[#E5A93C]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Link ảnh / GIF xem trước</label>
              <input
                value={previewUrl}
                onChange={(e) => setPreviewUrl(e.target.value)}
                placeholder="https://... hoặc /previews/..."
                className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white text-xs focus:outline-none focus:border-[#E5A93C]"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">Link Video Demo 5s (.mp4)</label>
              <input
                value={demoVideoUrl}
                onChange={(e) => setDemoVideoUrl(e.target.value)}
                placeholder="/demos/ten-style.mp4 hoặc https://..."
                className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white text-xs focus:outline-none focus:border-[#E5A93C]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-zinc-400 mb-1">Mô tả ngắn</label>
            <input
              value={summaryVi}
              onChange={(e) => setSummaryVi(e.target.value)}
              placeholder="Hợp dùng cho loại ảnh/video nào..."
              className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white text-xs focus:outline-none focus:border-[#E5A93C]"
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 mb-1">Đoạn Prompt chuẩn hoặc STYLE.md *</label>
            <textarea
              required
              rows={4}
              value={stylePrompt}
              onChange={(e) => setStylePrompt(e.target.value)}
              placeholder="Dán đoạn mô tả phong cách để AI hiểu ngay..."
              className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-[#E5A93C]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-xs font-semibold cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#E5A93C] hover:bg-[#F0B84B] text-black text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Lưu vào thư viện
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
