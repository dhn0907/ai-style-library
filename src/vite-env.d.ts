/** Mẫu gần giống của từng mẫu, tính lúc build (xem vite.config.ts và utils/ganGiong.ts). */
declare module 'virtual:gan-giong' {
  const ganGiong: Record<string, string[]>;
  export default ganGiong;
}
