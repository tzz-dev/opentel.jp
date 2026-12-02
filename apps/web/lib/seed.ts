import { digitsOf, isDomesticDigits, type Entry } from "./lookup.ts";

/** 分類の表示順。CSV の cat はここにあるものだけ許可する。 */
export const CATEGORY_ORDER = [
  "電力・ガス・水道",
  "公共機関",
  "交通",
  "物流",
  "通信",
  "銀行・カード",
  "小売・生活",
] as const;

export const HEADER = ["num", "name", "sub", "cat", "source_url", "checked_at", "spoofed"] as const;

/** RFC 4180 の最小実装（引用符・引用符内のカンマ/改行/"" に対応）。 */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const src = text.replace(/^﻿/, "");
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"') {
        if (src[i + 1] === '"') { cell += '"'; i++; } else quoted = false;
      } else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      rows.push(row); row = [];
    } else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => !(r.length === 1 && r[0].trim() === ""));
}

const NUM_RE = /^0\d{1,4}-\d{1,4}-\d{3,4}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** CSV 本文を検証して Entry の配列にする。問題があれば全件まとめて throw。 */
export function buildEntries(csv: string): Entry[] {
  const [head, ...body] = parseCsv(csv);
  const errors: string[] = [];
  if (!head || HEADER.some((h, i) => head[i]?.trim() !== h) || head.length !== HEADER.length) {
    throw new Error(`ヘッダーは ${HEADER.join(",")} である必要があります`);
  }

  const seen = new Map<string, number>();
  const entries: Entry[] = [];
  body.forEach((r, idx) => {
    const line = idx + 2;
    const err = (m: string) => errors.push(`${line} 行目: ${m}`);
    if (r.length !== HEADER.length) return err(`列数が ${r.length}（${HEADER.length} 必要）`);
    const [num, name, sub, cat, source, checked, spoofed] = r.map((s) => s.trim());

    const digits = digitsOf(num);
    if (!NUM_RE.test(num) || !isDomesticDigits(digits)) err(`番号の形式が不正: "${num}"（例 03-5321-1111）`);
    else if (seen.has(digits)) err(`番号が ${seen.get(digits)} 行目と重複: ${num}`);
    else seen.set(digits, line);

    if (!name) err("name が空");
    if (!sub) err("sub が空");
    if (!(CATEGORY_ORDER as readonly string[]).includes(cat)) err(`未知の分類: "${cat}"`);
    if (!/^https:\/\/[^\s/]+\//.test(source)) err(`source_url は https の URL が必要: "${source}"`);
    if (!DATE_RE.test(checked) || Number.isNaN(Date.parse(checked))) err(`checked_at は YYYY-MM-DD: "${checked}"`);
    if (spoofed !== "" && spoofed !== "true") err(`spoofed は空か true: "${spoofed}"`);

    entries.push({ num, name, sub, cat, source, checked, ...(spoofed === "true" ? { spoofed: true } : {}) });
  });

  if (errors.length) throw new Error(errors.join("\n"));
  return entries;
}
