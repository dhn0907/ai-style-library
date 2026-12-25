export interface MauTimDuoc {
  category: string;
  subCategory: string;
  aspectRatio: string;
}
export interface Tang {
  coDau: string[];
  khongDau: string[];
}
export function boDau(text: string): string;
export function giuDau(text: string): string;
export function timMau<T extends MauTimDuoc>(items: T[], query: string, tangCua: (s: T) => Tang): T[];
export function boNhoTang<T extends object>(cacTruong: (s: T) => string[][]): (s: T) => Tang;
