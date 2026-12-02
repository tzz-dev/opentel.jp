import test from "node:test";
import assert from "node:assert/strict";
import { buildEntries, parseCsv } from "./seed.ts";
import { readFileSync } from "node:fs";

const H = "num,name,sub,cat,source_url,checked_at,spoofed\n";
const ok = "03-5321-1111,東京都庁,代表電話,公共機関,https://www.metro.tokyo.lg.jp/,2026-11-29,\n";

test("parseCsv: 引用符内のカンマ・改行・\"\" を扱う", () => {
  assert.deepEqual(parseCsv('a,"b,c","d\n""e"""\r\nx,y,z\n'), [["a", "b,c", 'd\n"e"'], ["x", "y", "z"]]);
});
test("正常な行を Entry にする（spoofed は true のときだけ付く）", () => {
  const [e] = buildEntries(H + ok);
  assert.equal(e.num, "03-5321-1111");
  assert.equal(e.spoofed, undefined);
  assert.equal(buildEntries(H + ok.replace(",\n", ",true\n"))[0].spoofed, true);
});
test("不正な行はすべて行番号つきで報告する", () => {
  const bad = H + ok + ok + "0353-1,x,y,謎,http://a.jp/,2026-13-40,yes\n";
  assert.throws(() => buildEntries(bad), (e: Error) => {
    for (const m of ["3 行目: 番号が 2 行目と重複", "4 行目: 番号の形式", "未知の分類", "https", "checked_at", "spoofed"])
      assert.ok(e.message.includes(m), m);
    return true;
  });
});
test("ヘッダー違いは拒否", () => {
  assert.throws(() => buildEntries("num,name\n"), /ヘッダー/);
});
test("同梱の data/entries.csv が検証を通り、生成物と一致している", () => {
  const csv = readFileSync(new URL("../data/entries.csv", import.meta.url), "utf8");
  const gen = JSON.parse(readFileSync(new URL("./entries.generated.json", import.meta.url), "utf8"));
  assert.deepEqual(buildEntries(csv), gen);
});
