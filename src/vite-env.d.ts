/** Mẫu gần giống của từng mẫu, tính lúc build (xem vite.config.ts và utils/ganGiong.ts). */
declare module 'virtual:gan-giong' {
  const ganGiong: Record<string, string[]>;
  export default ganGiong;
}

/** Màu chính của từng mẫu, 3 chữ số hex mỗi mẫu theo thứ tự STYLES (xem vite.config.ts và utils/mauNen.ts). */
declare module 'virtual:mau-hinh' {
  const mau: string;
  export default mau;
}
