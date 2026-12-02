import test from "node:test";
import assert from "node:assert/strict";
import { lookup, type Entry } from "./lookup.ts";

const e: Entry = { num: "03-5321-1111", name: "東京都庁", sub: "代表電話", cat: "公共機関", source: "https://example.jp/", checked: "2026-11-29" };
const db = { "0353211111": e };

test("公式番号にヒットする（ハイフン有無）", () => {
  assert.equal(lookup("03-5321-1111", db).kind, "verified");
  assert.equal(lookup("0353211111", db).kind, "verified");
});
test("全角数字・全角ハイフンを受け付ける", () => {
  assert.equal(lookup("０３－５３２１－１１１１", db).kind, "verified");
});
test("+81 は国内番号として照合し、R1 にしない", () => {
  assert.equal(lookup("+81 3-5321-1111", db).kind, "verified");
  assert.equal(lookup("+81 (0)3-5321-1111", db).kind, "verified");
  assert.equal(lookup("+81 90-1234-5678", db).kind, "unknown");
});
test("+81 以外の国際番号は R1", () => {
  assert.deepEqual(lookup("+1 202-555-0147", db), { kind: "rule", display: "+1 202-555-0147", rule: "r1" });
});
test("0101 始まりは R3、0110 終わりは R2", () => {
  assert.equal((lookup("0101-234-5678", db) as { rule: string }).rule, "r3");
  assert.equal((lookup("03-1234-0110", db) as { rule: string }).rule, "r2");
});
test("未登録は unknown", () => {
  assert.equal(lookup("03-1111-2222", db).kind, "unknown");
});
test("不正な入力は invalid、空は empty", () => {
  assert.equal(lookup("1", db).kind, "invalid");
  assert.equal(lookup("abc", db).kind, "invalid");
  assert.equal(lookup("+1", db).kind, "invalid");
  assert.equal(lookup("   ", db).kind, "empty");
});

test("0077 で始まる 8 桁の KDDI 無料番号だけは短い番号として受け付ける", () => {
  const au: Entry = { num: "0077-7-111", name: "au（KDDI）", sub: "お客さまセンター", cat: "通信", source: "https://example.jp/", checked: "2026-12-02" };
  const d = { "00777111": au };
  assert.equal(lookup("0077-7-111", d).kind, "verified");
  assert.equal(lookup("00777111", d).kind, "verified");
  assert.equal(lookup("0077-7-112", d).kind, "unknown");
  // 0077 以外の 8 桁は従来どおり不正
  assert.equal(lookup("0312-3456", d).kind, "invalid");
  assert.equal(lookup("0077-711", d).kind, "invalid");
});
