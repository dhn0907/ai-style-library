/** localStorage có thể bị chặn (duyệt riêng tư, chính sách máy). Khi đó app vẫn chạy, chỉ không nhớ qua lần sau. */
export function docMang<T>(key: string, hopLe: (x: unknown) => x is T): T[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(v) ? v.filter(hopLe) : [];
  } catch {
    return [];
  }
}

export function ghi(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Bị chặn hoặc hết chỗ: bỏ qua
  }
}
