// data/entries.csv を検証して lib/entries.generated.json を生成する。
//   node scripts/build-data.ts          生成
//   node scripts/build-data.ts --check  生成物が最新か確認（CI/prebuild 用）
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { buildEntries } from "../lib/seed.ts";

const csv = new URL("../data/entries.csv", import.meta.url);
const out = new URL("../lib/entries.generated.json", import.meta.url);

let json: string;
try {
  json = JSON.stringify(buildEntries(readFileSync(csv, "utf8")), null, 2) + "\n";
} catch (e) {
  console.error(`data/entries.csv の検証に失敗しました:\n${(e as Error).message}`);
  process.exit(1);
}

if (process.argv.includes("--check")) {
  if (!existsSync(out) || readFileSync(out, "utf8") !== json) {
    console.error("lib/entries.generated.json が古いです。`pnpm data:build` を実行してください。");
    process.exit(1);
  }
  console.log("entries.generated.json は最新です。");
} else {
  writeFileSync(out, json);
  console.log(`${JSON.parse(json).length} 件を書き出しました。`);
}
