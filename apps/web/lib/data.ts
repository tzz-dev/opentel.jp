import { digitsOf, type Entry } from "./lookup";
import { CATEGORY_ORDER } from "./seed";
import generated from "./entries.generated.json";

// 収録データは data/entries.csv が正本。`pnpm data:build` で entries.generated.json を生成する。
const ENTRIES: Entry[] = generated;

export const DB: Record<string, Entry> = Object.fromEntries(
  ENTRIES.map((e) => [digitsOf(e.num), e]),
);

/** 分類ごとの収録件数（実データから集計。表示順は CATEGORY_ORDER）。 */
export const CATEGORIES: { name: string; count: number }[] = CATEGORY_ORDER.map((name) => ({
  name,
  count: ENTRIES.filter((e) => e.cat === name).length,
}));

export const TOTAL = ENTRIES.length;

/** 最終確認日（収録データのうち最新の checked） */
export const CHECKED = formatDate(ENTRIES.map((e) => e.checked).sort().at(-1) ?? "");

/** "2026-11-29" → "2026年11月29日" */
export function formatDate(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${m[1]}年${+m[2]}月${+m[3]}日` : iso;
}

export const entriesByCategory = (cat: string) => ENTRIES.filter((e) => e.cat === cat);

export const SAMPLE_QUERIES = ["0120-995-001", "03-5321-1111", "+1 202-555-0147"];

export const STATS = [
  {
    num: "2,610.4",
    unit: "億円",
    cap: "2026年1–9月の特殊詐欺の被害額（33,329件・暫定値）。2025年1年分をすでに上回っています",
    src: "出典：警察庁「令和8年9月末における特殊詐欺の認知・検挙状況等について（暫定値）」",
  },
  {
    num: "75.5",
    unit: "%",
    cap: "令和7年中に特殊詐欺に使われた電話番号のうち、「+」から始まる国際電話番号の割合（約）",
    src: "出典：警察庁 SOS47「国際電話番号」ページ",
  },
  {
    num: "78.8",
    unit: "%",
    cap: "令和7年中の特殊詐欺の認知件数のうち、最初の接触手段が「電話」だった割合（21,940件／27,832件）",
    src: "出典：警察庁「令和7年における特殊詐欺及びSNS型投資・ロマンス詐欺の認知・検挙状況等について（確定値）」",
  },
];

export const RULES = [
  {
    id: "RULE 1",
    title: "「+」から始まる国際電話",
    feat: "+81 ではなく +1 / +44 …",
    body: "警察庁によると、令和7年中に特殊詐欺に使われた電話番号の約75.5%は国際電話番号でした。海外に心当たりがなければ、出ない・折り返さないのが基本です。正規の機関が国際電話で連絡してくることはまずありません。",
  },
  {
    id: "RULE 2",
    title: "末尾「0110」で、警察を名乗る",
    feat: "…-0110",
    body: "警察署の代表番号が「0110」で終わることを逆手に取った手口です。本物の警察が、電話でお金を振り込むよう指示することはありません。いったん切って、自分で調べた警察署の番号へかけ直してください。",
  },
  {
    id: "RULE 3",
    title: "「0101」から始まるサポート詐欺",
    feat: "0101-…",
    body: "パソコンに「ウイルス感染」の偽警告を出し、表示された番号へ電話させてサポート料金を騙し取る手口で、IPAが注意を呼びかけています。警告画面の番号には絶対に電話しないでください。",
  },
  {
    id: "RULE 4",
    title: "本物の公式番号が「表示」される",
    feat: "なりすまし表示",
    body: "発信者番号は偽装できます。警察や銀行など、実在する公式番号が詐欺電話の着信画面に表示される事例が報告されています。画面の番号が公式番号でも、そのまま信用せず、切ってから公式番号へかけ直すのが確実です。",
  },
];
