export type Entry = {
  /** 表示用の番号（ハイフン付き） */
  num: string;
  name: string;
  sub: string;
  cat: string;
  /** 公式出典ページ（番号が掲載されている公式サイトの URL） */
  source: string;
  /** 最終確認日（YYYY-MM-DD） */
  checked: string;
  /** 発信者番号の偽装に使われた事例がある公式番号 */
  spoofed?: boolean;
};

export type RuleId = "r1" | "r2" | "r3";

export type LookupResult =
  | { kind: "empty" }
  | { kind: "invalid"; display: string }
  | { kind: "verified"; display: string; entry: Entry }
  | { kind: "rule"; display: string; rule: RuleId }
  | { kind: "unknown"; display: string };

export const digitsOf = (num: string) => num.replace(/\D/g, "");

/**
 * 入力を正規化する。全角→半角、+81 → 国内表記(0始まり)。
 * 戻り値の intl が true のときは日本以外の国際番号。
 */
export function normalize(raw: string):
  | { ok: true; digits: string; intl: boolean }
  | { ok: false } {
  const s = raw.normalize("NFKC").trim();
  const plus = s.startsWith("+");
  let digits = s.replace(/\D/g, "");

  if (plus) {
    if (digits.startsWith("81")) {
      // +81 (0)3-... のように 0 が重複して書かれる場合も吸収する
      const rest = digits.slice(2).replace(/^0/, "");
      digits = "0" + rest;
    } else {
      // E.164 は最大 15 桁
      return digits.length >= 6 && digits.length <= 15
        ? { ok: true, digits, intl: true }
        : { ok: false };
    }
  }
  if (!digits.startsWith("0") || digits.length < 10 || digits.length > 11) {
    return { ok: false };
  }
  return { ok: true, digits, intl: false };
}

export function lookup(raw: string, db: Record<string, Entry>): LookupResult {
  const display = raw.trim();
  if (!display) return { kind: "empty" };

  const n = normalize(raw);
  if (!n.ok) return { kind: "invalid", display };

  if (!n.intl && db[n.digits]) {
    return { kind: "verified", display, entry: db[n.digits] };
  }
  if (n.intl) return { kind: "rule", display, rule: "r1" };
  if (n.digits.startsWith("0101")) return { kind: "rule", display, rule: "r3" };
  if (n.digits.endsWith("0110")) return { kind: "rule", display, rule: "r2" };
  return { kind: "unknown", display };
}
