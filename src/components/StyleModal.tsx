import { useEffect, useRef, useState } from 'react';
import { X, Copy, Check, Sparkles, FileCode2, Wand2, Play, Pause, ExternalLink, Volume2, VolumeX, Heart, Link2, ClipboardPaste, Bot, Columns3, GalleryVertical, Flame, Plus } from 'lucide-react';
import type { StyleItem } from '../data/styles';
import { tenNhomNhuCau } from '../data/nhom-nhu-cau';
import { StylePreview } from './StylePreview';
import { moTaKetQua, noiDan } from '../utils/huongDan';
import { copyChoAi } from '../utils/copyChoAi';
import { TaiMau } from './TaiMau';
import { LiveStudioPanel } from './LiveStudioPanel';
import { buildStyleMd } from '../utils/styleMarkdown';
import { AI_PLATFORMS, buildPlatformPrompt, type AiPlatformId } from '../utils/aiHandoff';
import type { StyleProof, StyleStat } from '../utils/community';

interface Props {
  style: StyleItem | null;
  onClose: () => void;
  isFav: boolean;
  onToggleFav: () => void;
  link: string;
  isUserStyle: boolean;
  ganGiong: StyleItem[];
  onMoMau: (id: string) => void;
  onSoSanh: (ids: string[]) => void;
  onPhongChieu: (id: string) => void;
  stat?: StyleStat;
  hasVoted: boolean;
  onUpvote: (id: string) => void;
  onRecordUse: (id: string) => void;
  proofs: StyleProof[];
  isLiveDb: boolean;
  onAddProof: (payload: { styleId: string; author: string; toolUsed: string; mediaUrl: string; note: string }) => Promise<void>;
}

export function StyleModal({
  style,
  onClose,
  isFav,
  onToggleFav,
  link,
  isUserStyle,
  ganGiong,
  onMoMau,
  onSoSanh,
  onPhongChieu,
  stat,
  hasVoted,
  onUpvote,
  onRecordUse,
  proofs,
  isLiveDb,
  onAddProof,
}: Props) {
  const [activeTab, setActiveTab] = useState<'builder' | 'studio' | 'prompt' | 'md'>('builder');
  const [platform, setPlatform] = useState<AiPlatformId>('claude');
  const [subject, setSubject] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [showProofForm, setShowProofForm] = useState(false);
  const [proofAuthor, setProofAuthor] = useState('');
  const [proofTool, setProofTool] = useState('Google Flow / Veo 3');
  const [proofUrl, setProofUrl] = useState('');
  const [proofNote, setProofNote] = useState('');
  const [submittingProof, setSubmittingProof] = useState(false);

  // Chuyển sang mẫu gần giống thì đọc lại từ đầu
  const thanRef = useRef<HTMLDivElement | null>(null);
  const cuonRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    thanRef.current?.scrollTo(0, 0);
    cuonRef.current?.scrollTo(0, 0);
  }, [style?.id]);

  if (!style) return null;

  // Mẫu dựng bằng code (Explainer / Stickman / Tự sáng tạo) chỉ dùng cho Claude/Agent, không hiện Flow/Grok gây mâu thuẫn
  const isCodeCategory = style.category === 'explainer' || style.category === 'stickman' || style.category === 'custom';
  const availablePlatforms = isCodeCategory
    ? AI_PLATFORMS.filter((p) => p.id === 'claude')
    : style.category === 'image'
      ? AI_PLATFORMS.filter((p) => p.id === 'claude' || p.id === 'midjourney')
      : AI_PLATFORMS;
  const effectivePlatform: AiPlatformId = availablePlatforms.some((p) => p.id === platform)
    ? platform
    : availablePlatforms[0].id;

  const combinedPrompt = buildPlatformPrompt(style, subject, effectivePlatform, location.origin, isUserStyle);
  const styleMd = buildStyleMd(style);
  const directSpecUrl = `${location.origin}/s/${style.id}.md`;
  const hasPauseControl = Boolean(style.demoVideoUrl) || (style.motionType === 'lightsweep' && Boolean(style.previewUrl)) || Boolean(style.customDemo);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const mauNutCopy = copiedKey === 'ai' ? 'nut-xong bg-emerald-700 text-white' : 'bg-[#E5A93C] hover:bg-[#F0B84B] text-black';
  const copyMau = () => {
    handleCopy(copyChoAi(style, location.origin, !isUserStyle), 'ai');
    onRecordUse(style.id);
  };

  return (
    <div
      data-chi-tiet
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/88 backdrop-blur-xl sm:p-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={style.nameVi}
        className="w-full max-w-6xl bg-[#0C0D10] border-t sm:border border-white/12 rounded-t-2xl sm:rounded-2xl shadow-[0_32px_100px_rgba(0,0,0,0.85)] overflow-hidden max-h-[96dvh] sm:max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div ref={cuonRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:overflow-hidden grid auto-rows-max lg:auto-rows-auto grid-cols-1 lg:grid-cols-12">
        {/* Left: Cinematic Preview Stage */}
        <div className="relative lg:col-span-6 bg-[#050507] flex items-center justify-center lg:border-r border-white/10 min-h-[210px] lg:min-h-[560px]">
          <div data-san className="w-full">
            <StylePreview key={style.id} style={style} tall playing={playing} muted={muted} />
          </div>
          <button
            onClick={onClose}
            aria-label="Đóng"
            className="absolute top-3 left-3 z-30 w-9 h-9 rounded-full bg-black/75 hover:bg-black text-white flex items-center justify-center border border-white/15 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <button
            onClick={() => onPhongChieu(style.id)}
            aria-label="Xem trong Phòng chiếu"
            className="absolute bottom-2 left-1.5 sm:bottom-3 sm:left-3 z-30 w-9 h-9 sm:w-auto sm:h-auto justify-center sm:px-3 sm:py-1.5 rounded-full sm:rounded-lg bg-black/80 hover:bg-black text-white text-xs font-semibold border border-white/20 flex items-center gap-1.5 transition cursor-pointer"
          >
            <GalleryVertical className="w-3.5 h-3.5" />
            <span className="sr-only sm:not-sr-only">Phòng chiếu</span>
          </button>
          {hasPauseControl && (
            <div className="absolute bottom-2 right-1.5 sm:bottom-3 sm:right-3 z-30 flex flex-col sm:flex-row items-center gap-2">
              {style.demoVideoUrl && !style.khongTieng && (
                <button
                  onClick={() => setMuted((m) => !m)}
                  className="w-9 h-9 sm:w-auto sm:h-auto justify-center sm:px-3 sm:py-1.5 rounded-full sm:rounded-lg bg-black/80 hover:bg-black text-white text-xs font-semibold border border-white/20 flex items-center gap-1.5 transition cursor-pointer"
                >
                  {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#F5C563]" />}
                  <span className="sr-only sm:not-sr-only">{muted ? 'Bật tiếng' : 'Đang có tiếng'}</span>
                </button>
              )}
              <button
                onClick={() => setPlaying((p) => !p)}
                className="w-9 h-9 sm:w-auto sm:h-auto justify-center sm:px-3 sm:py-1.5 rounded-full sm:rounded-lg bg-black/80 hover:bg-black text-white text-xs font-semibold border border-white/20 flex items-center gap-1.5 transition cursor-pointer"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span className="sr-only sm:not-sr-only">{playing ? 'Tạm dừng' : 'Chạy Demo'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Right: Scrollable Studio Console (natural single scroll on mobile, independent scroll on desktop) */}
        <div ref={thanRef} className="lg:col-span-6 p-4 sm:p-6 lg:overflow-y-auto lg:max-h-[92vh] space-y-5 min-w-0">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex-1 min-w-[240px]">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <button
                  onClick={() => handleCopy(style.tag, 'tag')}
                  className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#E5A93C]/15 text-[#F5C563] border border-[#E5A93C]/30 hover:bg-[#E5A93C]/25 transition flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{style.tag}</span>
                  {copiedKey === 'tag' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                </button>
                <span className="text-xs text-zinc-400">{tenNhomNhuCau(style)}</span>
                <span className="text-xs tabular-nums text-zinc-400">· {style.aspectRatio}</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-[28px] font-normal tracking-[-0.02em] leading-tight text-white">{style.nameVi}</h2>
              {style.tenAnh && style.tenAnh !== style.nameVi && <p className="text-xs text-zinc-400 mt-0.5">{style.tenAnh}</p>}
              <p className="text-sm text-zinc-400 mt-1">{style.summaryVi}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => onUpvote(style.id)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  hasVoted
                    ? 'bg-orange-500/20 border-orange-400/40 text-orange-300'
                    : 'bg-white/[0.05] hover:bg-white/10 border-white/10 text-zinc-300'
                }`}
                title="Bình chọn phong cách chất lượng"
              >
                <Flame className={`w-3.5 h-3.5 ${hasVoted ? 'fill-orange-400 text-orange-400' : ''}`} />
                <span>{stat?.upvotes ? `Vote (${stat.upvotes})` : 'Vote'}</span>
              </button>
              <button
                onClick={onToggleFav}
                aria-pressed={isFav}
                className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs text-zinc-300 flex items-center gap-1.5 transition cursor-pointer"
              >
                <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{isFav ? 'Đã thích' : 'Yêu thích'}</span>
              </button>
              <button
                onClick={() => handleCopy(link, 'link')}
                title={isUserStyle ? 'Mẫu tự thêm: link chỉ mở được trên trình duyệt này' : 'Chép link mở thẳng mẫu này'}
                className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs text-zinc-300 flex items-center gap-1.5 transition cursor-pointer"
              >
                {copiedKey === 'link' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Link2 className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'link' ? 'Đã chép link' : 'Chép link'}</span>
              </button>
            {style.sourceUrl && (
            <a
              href={style.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs text-zinc-300 flex items-center gap-1.5 transition"
            >
              <span>Nguồn gốc</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            )}
            </div>
          </div>

          {/* Hai việc chính: đưa AI đọc demo, và tải mẫu cho Flow/Grok */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
            <div className="min-w-0">
              <button
                onClick={copyMau}
                className={`hidden w-full px-4 py-2.5 rounded-xl text-sm font-bold lg:flex items-center justify-center gap-2 transition cursor-pointer ${mauNutCopy}`}
              >
                {copiedKey === 'ai' ? <Check className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                {copiedKey === 'ai' ? 'Đã copy!' : 'Copy cho AI'}
              </button>
              <p className="mt-1.5 text-xs text-zinc-400">
                Dán vào Claude rồi thay [CHỦ ĐỀ CỦA BẠN].
                {style.demoTrangUrl && (
                  <>
                    {' '}
                    <a href={style.demoTrangUrl} target="_blank" rel="noreferrer" className="text-[#F5C563] underline">
                      Mở demo đầy đủ
                    </a>
                  </>
                )}
              </p>
            </div>
            <TaiMau key={style.id} style={style} />
          </div>

          {/* Nơi dán prompt và kết quả thử */}
          <div className="bg-[#E5A93C]/10 border border-[#E5A93C]/25 rounded-xl p-3.5 text-sm">
            <div className="flex items-start gap-2 text-[#F5C563] font-semibold">
              <ClipboardPaste className="w-4 h-4 mt-0.5 shrink-0" />
              <p>{noiDan(style)}</p>
            </div>
            <div className="mt-2 text-xs text-zinc-300">
              {style.ketQuaThu?.length ? (
                <ul className="space-y-1">
                  {style.ketQuaThu.map((k) => (
                    <li key={`${k.congCu}-${k.ngay}`}>Đã thử: {moTaKetQua(k)}</li>
                  ))}
                </ul>
              ) : (
                'Chưa thử: chưa có ai ghi kết quả dùng thật cho mẫu này.'
              )}
            </div>
            {isUserStyle && <p className="mt-2 text-xs text-zinc-300">Mẫu tự thêm: link chỉ mở được trên trình duyệt này.</p>}
          </div>

          {/* Compatible Tools & Best For */}
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-3.5">
              <div className="text-zinc-400 font-semibold mb-2">Hợp dùng cho</div>
              <div className="flex flex-wrap gap-1.5">
                {style.bestFor.map((b) => (
                  <span key={b} className="px-2 py-1 rounded-md bg-white/[0.05] text-zinc-200">
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-3.5">
              <div className="text-zinc-400 font-semibold mb-2">Công cụ AI tương thích</div>
              <div className="flex flex-wrap gap-1.5">
                {style.compatibleTools.map((t) => (
                  <span key={t} className="px-2 py-1 rounded-md bg-[#E5A93C]/10 text-[#F5C563] border border-[#E5A93C]/20 font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div>
            <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 pb-2.5 mb-3.5">
              <button
                onClick={() => setActiveTab('builder')}
                className={`px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  activeTab === 'builder' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Wand2 className="w-3.5 h-3.5" />
                Ghép Prompt
              </button>
              <button
                onClick={() => setActiveTab('studio')}
                className={`px-2.5 py-1.5 rounded-lg text-[11.5px] font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  activeTab === 'studio'
                    ? 'bg-[#E5A93C] text-black'
                    : 'bg-[#E5A93C]/15 text-[#F5C563] hover:bg-[#E5A93C]/25 border border-[#E5A93C]/30'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Tạo ảnh ngay
              </button>
              <button
                onClick={() => setActiveTab('prompt')}
                className={`px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  activeTab === 'prompt' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Prompt gốc
              </button>
              <button
                onClick={() => setActiveTab('md')}
                className={`px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  activeTab === 'md' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5" />
                STYLE.md
              </button>
            </div>

            {activeTab === 'builder' && (
              <div className="space-y-3">
                {availablePlatforms.length > 1 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {availablePlatforms.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setPlatform(p.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                          effectivePlatform === p.id
                            ? 'bg-[#E5A93C] text-black'
                            : 'bg-white/[0.05] text-zinc-300 hover:bg-white/10'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                )}
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">
                    Nhập sản phẩm hoặc chủ đề muốn tạo (để trống sẽ dùng ví dụ mẫu):
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={style.exampleSubject}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0C0F] border border-white/15 text-sm text-white placeholder:text-zinc-400 focus:outline-none focus:border-[#E5A93C]"
                  />
                </div>
                <div className="relative bg-[#0B0C0F] border border-white/10 rounded-xl p-4">
                  <pre className="text-xs font-mono text-zinc-200 whitespace-pre-wrap leading-relaxed max-h-56 overflow-y-auto pr-24">
                    {combinedPrompt}
                  </pre>
                  <button
                    onClick={() => handleCopy(combinedPrompt, 'combined')}
                    className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-[#E5A93C] hover:bg-[#F0B84B] text-black text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    {copiedKey === 'combined' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedKey === 'combined' ? 'Đã copy!' : 'Copy Prompt'}
                  </button>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`https://chatgpt.com/?q=${encodeURIComponent(combinedPrompt)}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => onRecordUse(style.id)}
                      className="px-3 py-1.5 rounded-lg bg-white text-black hover:bg-zinc-200 text-xs font-bold inline-flex items-center gap-1.5 transition"
                    >
                      Mở thẳng ChatGPT <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={`https://claude.ai/new?q=${encodeURIComponent(combinedPrompt)}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => onRecordUse(style.id)}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/15 text-white border border-white/15 text-xs font-bold inline-flex items-center gap-1.5 transition"
                    >
                      Mở thẳng Claude <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  {!isUserStyle && (
                    <a
                      href={directSpecUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-mono text-zinc-400 hover:text-[#F5C563] underline"
                    >
                      /s/{style.id}.md
                    </a>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'studio' && (
              <LiveStudioPanel
                style={style}
                initialSubject={subject}
                onRecordUse={onRecordUse}
              />
            )}

            {activeTab === 'prompt' && (
              <div className="space-y-3">
                <div className="relative bg-[#0B0C0F] border border-white/10 rounded-xl p-4">
                  <p className="text-xs font-mono text-zinc-200 leading-relaxed max-h-56 overflow-y-auto pr-24">
                    {style.stylePrompt}
                  </p>
                  <button
                    onClick={() => handleCopy(style.stylePrompt, 'raw')}
                    className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-white text-black hover:bg-zinc-200 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    {copiedKey === 'raw' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedKey === 'raw' ? 'Đã copy!' : 'Copy'}
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {style.keywords.map((kw) => (
                    <button
                      key={kw}
                      onClick={() => handleCopy(kw, kw)}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-white/10 text-zinc-300 border border-white/10 transition cursor-pointer"
                    >
                      {copiedKey === kw ? '✓ Đã copy' : kw}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'md' && (
              <div className="relative bg-[#0B0C0F] border border-white/10 rounded-xl p-4">
                <pre className="text-xs font-mono text-zinc-300 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto pr-24">
                  {styleMd}
                </pre>
                <button
                  onClick={() => handleCopy(styleMd, 'md')}
                  className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-[#E5A93C] hover:bg-[#F0B84B] text-black text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                >
                  {copiedKey === 'md' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'md' ? 'Đã copy!' : 'Copy STYLE.md'}
                </button>
              </div>
            )}
          </div>

          {ganGiong.length > 0 && (
            <div data-gan-giong className="border-t border-white/10 pt-4">
              <div className="flex items-center justify-between gap-3 mb-3">
                <h3 className="text-sm font-bold text-white">Mẫu gần giống</h3>
                <button
                  onClick={() => onSoSanh([style.id, ...ganGiong.slice(0, 2).map((s) => s.id)])}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs text-zinc-300 flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Columns3 className="w-3.5 h-3.5" /> So sánh với 2 mẫu đầu
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ganGiong.map((s) => (
                  <div key={s.id} className="relative group min-w-0">
                    <div className="rounded-lg overflow-hidden border border-white/10 group-hover:border-white/40 transition">
                      {s.biaUrl || (s.previewUrl && !s.customDemo) ? (
                        <img src={s.biaUrl || s.previewUrl} alt="" loading="lazy" className="w-full aspect-[16/10] object-cover object-[50%_35%] bg-neutral-900" />
                      ) : (
                        <StylePreview style={s} playing={false} />
                      )}
                    </div>
                    <p className="mt-1.5 text-xs text-zinc-300 leading-snug line-clamp-2">{s.nameVi}</p>
                    <button onClick={() => onMoMau(s.id)} aria-label={`Mở mẫu ${s.nameVi}`} className="absolute inset-0 z-20 cursor-pointer" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Góc Thành Phẩm Làm Thật (Live Community Proofs) */}
          <div className="pt-4 border-t border-white/10 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Thành phẩm làm thật ({proofs.length})</span>
                  {stat && (stat.uses > 0 || stat.upvotes > 0) && (
                    <span className="text-[11px] font-mono font-normal text-zinc-400">
                      · {stat.uses} lượt dùng · {stat.upvotes} vote
                    </span>
                  )}
                </h3>
                <p className="text-xs text-zinc-400">
                  {isLiveDb
                    ? 'Đồng bộ trực tiếp cho cả team & cộng đồng.'
                    : 'Ghim link ảnh/video thành phẩm bạn tạo ra từ phong cách này (đồng bộ toàn cầu ngay khi nối Supabase).'}
                </p>
              </div>
              <button
                onClick={() => setShowProofForm((v) => !v)}
                className="px-3 py-1.5 rounded-lg bg-white/[0.07] hover:bg-white/15 border border-white/10 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{showProofForm ? 'Đóng form' : 'Ghim thành phẩm'}</span>
              </button>
            </div>

            {showProofForm && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!/^https?:\/\//i.test(proofUrl.trim())) return;
                  setSubmittingProof(true);
                  await onAddProof({
                    styleId: style.id,
                    author: proofAuthor.trim() || 'Thành viên',
                    toolUsed: proofTool.trim() || 'AI',
                    mediaUrl: proofUrl.trim(),
                    note: proofNote.trim(),
                  });
                  setSubmittingProof(false);
                  setProofUrl('');
                  setProofNote('');
                  setShowProofForm(false);
                }}
                className="rounded-xl bg-[#0B0C0F] border border-white/10 p-3.5 space-y-2.5 text-xs"
              >
                <div className="grid sm:grid-cols-2 gap-2.5">
                  <input
                    value={proofAuthor}
                    onChange={(e) => setProofAuthor(e.target.value)}
                    placeholder="Tên bạn (VD: Hoàng Nam)"
                    className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white placeholder:text-zinc-400"
                  />
                  <input
                    value={proofTool}
                    onChange={(e) => setProofTool(e.target.value)}
                    placeholder="Công cụ đã dùng (VD: Flow, Grok, Claude)"
                    className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white placeholder:text-zinc-400"
                  />
                </div>
                <input
                  required
                  type="url"
                  value={proofUrl}
                  onChange={(e) => setProofUrl(e.target.value)}
                  placeholder="Dán link ảnh / video thành phẩm (https://...)"
                  className="w-full px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white placeholder:text-zinc-400"
                />
                <input
                  value={proofNote}
                  onChange={(e) => setProofNote(e.target.value)}
                  placeholder="Ghi chú ngắn (VD: Chạy 1 phát ra đúng màu, mất 20 giây)"
                  className="w-full px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white placeholder:text-zinc-400"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submittingProof}
                    className="px-4 py-2 rounded-lg bg-[#E5A93C] hover:bg-[#F0B84B] text-black font-bold cursor-pointer disabled:opacity-50"
                  >
                    {submittingProof ? 'Đang lưu...' : 'Đăng thành phẩm'}
                  </button>
                </div>
              </form>
            )}

            {proofs.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-2.5">
                {proofs.map((p) => (
                  <a
                    key={p.id}
                    href={p.media_url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 p-3 flex flex-col gap-1.5 transition"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-white truncate">{p.author}</span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#E5A93C]/15 text-[#F5C563] shrink-0">
                        {p.tool_used}
                      </span>
                    </div>
                    {p.note && <p className="text-xs text-zinc-300 line-clamp-2">{p.note}</p>}
                    <span className="text-[11px] font-mono text-zinc-400 truncate flex items-center gap-1">
                      Xem thành phẩm <ExternalLink className="w-3 h-3 shrink-0" />
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
        </div>

        {/* Điện thoại, máy bảng dọc: việc chính luôn trong tầm ngón cái. Nằm ngoài phần cuộn nên không che nội dung cuối. */}
        <div data-thanh-day className="lg:hidden shrink-0 border-t border-white/10 bg-[#0C0D10] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button
            onClick={copyMau}
            className={`w-full h-12 rounded-xl text-[15px] font-bold flex items-center justify-center gap-2 transition cursor-pointer ${mauNutCopy}`}
          >
            {copiedKey === 'ai' ? <Check className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            {copiedKey === 'ai' ? 'Đã copy!' : 'Copy cho AI'}
          </button>
        </div>
      </div>
    </div>
  );
}
