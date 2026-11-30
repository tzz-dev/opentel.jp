"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ResultCard } from "@/components/result-card";
import { DB, SAMPLE_QUERIES } from "@/lib/data";
import { lookup, type LookupResult } from "@/lib/lookup";

export function SearchPanel() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<LookupResult>({ kind: "empty" });
  const resultRef = useRef<HTMLDivElement>(null);

  function run(q: string) {
    setResult(lookup(q, DB));
    // 結果カードが画面外にある場合（スマホ）に備えて、描画後にスクロールする
    requestAnimationFrame(() =>
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
    );
  }

  return (
    <>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
        }}
        className="mx-auto flex max-w-[680px] flex-col gap-2.5 rounded-2xl border-2 border-navy bg-background p-2 shadow-card min-[521px]:flex-row"
      >
        <input
          type="tel"
          inputMode="tel"
          autoComplete="off"
          spellCheck={false}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="電話番号を入力（例：0120-995-001）"
          aria-label="電話番号"
          className="min-w-0 flex-1 bg-transparent px-3 py-2.5 font-mono text-[clamp(1.15rem,4.6vw,1.5rem)] font-semibold tracking-[.04em] outline-none placeholder:font-sans placeholder:text-[clamp(.95rem,3.8vw,1.15rem)] placeholder:font-normal placeholder:tracking-normal placeholder:text-ink-3"
        />
        <Button
          type="submit"
          className="h-auto min-h-11 shrink-0 rounded-[10px] bg-navy-solid px-[30px] py-3 text-[1.05rem] font-bold text-white hover:bg-navy-2 dark:hover:bg-navy-solid/80"
        >
          調べる
        </Button>
      </form>

      <div className="mt-[18px] flex flex-wrap justify-center gap-2" aria-label="試せる番号の例">
        <span className="self-center text-[.82rem] text-ink-3">試しに調べてみる：</span>
        {SAMPLE_QUERIES.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => {
              setValue(q);
              run(q);
            }}
            className="min-h-10 cursor-pointer rounded-full border border-line bg-background px-3.5 py-1.5 font-mono text-[.85rem] text-ink-2 hover:border-navy hover:text-navy"
          >
            {q}
          </button>
        ))}
      </div>
      <p className="mt-4 text-[.82rem] text-ink-3">
        入力した番号は、このページの中だけで照合します。サーバーへ送信されることはありません。
      </p>

      <div ref={resultRef} aria-live="polite" className="mx-auto mt-[26px] max-w-[680px] text-left">
        <ResultCard result={result} />
      </div>
    </>
  );
}
