"use client";

import { useState } from "react";
import { CATEGORIES, entriesByCategory, formatDate } from "@/lib/data";

export function CategoryBrowser() {
  const [open, setOpen] = useState<string | null>(null);
  const cat = CATEGORIES.find((c) => c.name === open);
  const entries = cat ? entriesByCategory(cat.name) : [];

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(215px,1fr))] gap-3">
        {CATEGORIES.filter((c) => c.count > 0).map((c) => {
          const expanded = open === c.name;
          return (
            <button
              key={c.name}
              type="button"
              aria-expanded={expanded}
              aria-controls="cat-detail"
              onClick={() => setOpen(expanded ? null : c.name)}
              className="flex min-h-11 w-full cursor-pointer items-baseline justify-between gap-2.5 rounded-[14px] border border-line bg-background px-5 py-[18px] text-left hover:border-navy aria-expanded:border-navy aria-expanded:bg-panel"
            >
              <span className="font-bold">{c.name}</span>
              <span className="text-[1.3rem] font-black whitespace-nowrap text-navy tabular-nums">
                {c.count}
                <small className="text-[.7rem] font-medium text-ink-3"> 件</small>
              </span>
            </button>
          );
        })}
      </div>

      <div id="cat-detail" aria-live="polite">
        {cat && (
          <div className="mt-3 rounded-[14px] border border-line bg-background px-3.5 py-1.5 min-[561px]:px-5">
            <ul className="m-0 list-none p-0">
              {entries.map((e) => (
                <li
                  key={e.num}
                  className="grid gap-x-3 gap-y-0.5 border-b border-line py-2.5 text-[.93rem] last:border-b-0 min-[561px]:grid-cols-[auto_1fr_auto]"
                >
                  <span className="font-mono font-semibold whitespace-nowrap">{e.num}</span>
                  <span>
                    <span aria-hidden="true" className="mr-1.5 inline-block size-2 rounded-full bg-ok align-[1px]" />
                    {e.name}（{e.sub}）
                  </span>
                  <span className="text-[.82rem] whitespace-nowrap text-ink-3">
                    <a href={e.source} target="_blank" rel="noopener noreferrer" className="underline">
                      出典
                    </a>
                    ・{formatDate(e.checked)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
