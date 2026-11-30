import { digitsOf, type Entry } from "./lookup";

/** 最終確認日（v1 データベース） */
export const CHECKED = "2026年11月29日";

// 原型段階のデモ収録（公式確認済み）。正式版は種子CSVから生成する。
const ENTRIES: Entry[] = [
  { num: "0120-995-001", name: "東京電力エナジーパートナー", sub: "規制料金向け窓口", cat: "電力・ガス・水道" },
  { num: "03-5321-1111", name: "東京都庁", sub: "代表電話", cat: "公共機関" },
  { num: "045-671-2121", name: "横浜市役所", sub: "代表電話", cat: "公共機関" },
  { num: "0570-200-222", name: "東京メトロ", sub: "お客様センター", cat: "交通" },
  { num: "0120-860-777", name: "三菱UFJ銀行", sub: "公式窓口", cat: "銀行・カード" },
  { num: "052-951-1611", name: "愛知県警察本部", sub: "代表電話", cat: "公共機関", spoofed: true },
];

export const DB: Record<string, Entry> = Object.fromEntries(
  ENTRIES.map((e) => [digitsOf(e.num), e]),
);

/** 分類ごとの収録件数（全件）。demo は原型で表示している代表例。 */
export const CATEGORIES: { name: string; count: number }[] = [
  { name: "電力・ガス・水道", count: 55 },
  { name: "公共機関", count: 32 },
  { name: "交通", count: 24 },
  { name: "物流", count: 16 },
  { name: "通信", count: 14 },
  { name: "銀行・カード", count: 7 },
  { name: "小売・生活", count: 5 },
];

export const TOTAL = CATEGORIES.reduce((a, c) => a + c.count, 0);

export const entriesByCategory = (cat: string) => ENTRIES.filter((e) => e.cat === cat);

export const SAMPLE_QUERIES = ["0120-995-001", "03-5321-1111", "052-951-1611", "+1 202-555-0147"];

export const STATS = [
  {
    num: "2,610.4",
    unit: "億円",
    cap: "2026年1–9月の特殊詐欺の被害額（33,329件）。2025年1年分をすでに上回っています",
    src: "出典：総務省 特殊詐欺対策ワーキンググループ資料／警察庁",
  },
  {
    num: "75.5",
    unit: "%",
    cap: "犯行に使われた電話番号のうち、「+」から始まる国際番号の割合",
    src: "出典：総務省 特殊詐欺対策ワーキンググループ資料",
  },
  {
    num: "78.8",
    unit: "%",
    cap: "特殊詐欺の最初の接触手段が「電話」だった割合",
    src: "出典：総務省 特殊詐欺対策ワーキンググループ資料",
  },
];

export const RULES = [
  {
    id: "RULE 1",
    title: "「+」から始まる国際電話",
    feat: "+81 ではなく +1 / +44 …",
    body: "犯行に使われた番号の75.5%は国際番号でした。海外に心当たりがなければ、出ない・折り返さないのが基本です。正規の機関が国際電話で連絡してくることはまずありません。",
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
    body: "発信者番号は偽装できます。愛知県警察本部の実在する番号 052-951-1611 が、詐欺電話の表示に使われた事例があります。画面の番号が公式番号でも、そのまま信用せず、切ってから公式番号へかけ直すのが確実です。",
  },
];
