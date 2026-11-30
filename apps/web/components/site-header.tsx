import { LogoMark } from "@/components/logo";

const NAV = [
  ["#search", "番号を調べる"],
  ["#database", "公式番号データベース"],
  ["#tekuchi", "詐欺の手口"],
  ["#family", "家族を守る"],
  ["#app", "アプリについて"],
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1060px] flex-wrap items-center gap-x-4 gap-y-1 px-5 py-2.5 min-[761px]:min-h-16 min-[761px]:gap-x-7 min-[761px]:py-0">
        <a href="#top" aria-label="OpenTel トップ" className="flex shrink-0 items-center gap-2.5 no-underline">
          <LogoMark />
          <span>
            <span className="block text-[1.35rem] leading-none font-black">
              Open<span className="text-navy">Tel</span>
            </span>
            <span className="mt-[3px] block text-[.66rem] tracking-[.14em] text-ink-3">知らない番号、まず調べる</span>
          </span>
        </a>
        <nav aria-label="メインナビゲーション" className="w-full min-[761px]:ml-auto min-[761px]:w-auto">
          <ul className="m-0 flex list-none flex-wrap gap-1 p-0">
            {NAV.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center rounded-lg px-2.5 text-[.9rem] font-medium whitespace-nowrap text-ink-2 no-underline hover:bg-soft hover:text-navy min-[761px]:px-3"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
