export { clsx as cn } from "clsx";

/** Same curve as `--ease-out-expo` in globals.css. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function formatDate(date: string): string {
  const [y, m, d] = date.split("-");
  return `${d}.${m}.${y}`;
}

export function formatDateLong(date: string): string {
  const [y, m, d] = date.split("-");
  return `${Number(d)} tháng ${Number(m)}, ${y}`;
}

export function removeAccents(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}
