import { CategoryBrowser } from "@/components/category-browser";
import { SearchPanel } from "@/components/search-panel";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CHECKED, RULES, STATS, TOTAL } from "@/lib/data";

const wrap = "mx-auto w-full max-w-[1060px] px-5";
const block = "py-16";
const h2 = "mb-2.5 text-[clamp(1.35rem,4vw,1.8rem)] leading-[1.45] font-black";
const secHead = "mb-[30px] max-w-[720px]";
const secP = "m-0 text-[.97rem] text-ink-2";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1">
        {/* Hero + search */}
        <div id="search" className="border-b border-line bg-gradient-to-b from-soft to-background">
          <div className={`${wrap} pt-14 pb-11 text-center`}>
            <h1 className="mb-3.5 text-[clamp(1.7rem,5.2vw,2.6rem)] leading-[1.4] font-black">
              知らない番号からの電話、<br />
              <span className="text-navy">出る前に調べる。</span>
            </h1>
            <p className="mx-auto mb-[30px] max-w-[640px] text-[clamp(.95rem,2.6vw,1.06rem)] text-ink-2">
              OpenTelは、企業・公共機関が公式サイトで公開している窓口番号だけを集めた電話番号データベースです。1件ごとに公式ページで確認し、出典と確認日を付けています。
            </p>
            <SearchPanel />

            <div className="mx-auto mt-11 grid max-w-[880px] border-t border-line max-[640px]:grid-cols-1 min-[641px]:grid-cols-3">
              {STATS.map((s) => (
                <div
                  key={s.num}
                  className="px-[18px] pt-5 pb-4 text-center max-[640px]:border-t max-[640px]:border-line max-[640px]:first:border-t-0 min-[641px]:border-l min-[641px]:border-line min-[641px]:first:border-l-0"
                >
                  <div className="text-[clamp(1.5rem,5vw,2.1rem)] leading-tight font-black text-navy tabular-nums">
                    {s.num}
                    <small className="text-[.55em] font-bold">{s.unit}</small>
                  </div>
                  <div className="mt-1.5 text-[.82rem] text-ink-2">{s.cap}</div>
                  <div className="mt-0.5 text-[.72rem] text-ink-3">{s.src}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Database */}
        <section id="database" className={block}>
          <div className={wrap}>
            <div className={secHead}>
              <h2 className={h2}>公式番号データベース</h2>
              <p className={secP}>
                収録しているのは、企業・機関が公式サイトで公開している窓口番号のみ。個人の電話番号は収録しません。番号帳サイトのユーザー投稿や、出典の分からない番号も使いません。全件に公式出典と確認日が付いています。
              </p>
            </div>
            <div className="mb-[22px] flex flex-wrap items-baseline gap-3">
              <span className="text-[2.4rem] leading-none font-black text-navy tabular-nums">{TOTAL}</span>
              <span className="font-bold">件を収録</span>
              <span className="text-[.85rem] text-ink-3">v1データベース／{CHECKED}時点・全件公式確認済み</span>
            </div>
            <CategoryBrowser />
          </div>
        </section>

        {/* Scam patterns */}
        <section id="tekuchi" className={`${block} border-y border-warn-line bg-warn-soft`}>
          <div className={wrap}>
            <div className={secHead}>
              <h2 className={h2}>詐欺の手口 ― こういう番号はまず疑う</h2>
              <p className={secP}>
                警察庁・総務省・IPAなどが公表している、犯行番号の「特徴」です。当てはまる番号がすべて詐欺というわけではありませんが、共通する型を知っておくだけで、多くの電話をその場で見分けられます。
              </p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-3.5">
              {RULES.map((r) => (
                <article key={r.id} className="rounded-[14px] border border-t-4 border-line border-t-warn bg-background px-[22px] py-5">
                  <span className="font-mono text-[.85rem] font-semibold tracking-[.1em] text-warn">{r.id}</span>
                  <h3 className="mt-1.5 mb-2 text-[1.08rem] leading-normal font-black">{r.title}</h3>
                  <span className="mb-2 block font-mono text-xl font-semibold tracking-[.03em]">{r.feat}</span>
                  <p className="m-0 text-[.9rem] text-ink-2">{r.body}</p>
                </article>
              ))}
            </div>
            <p className="mt-[18px] text-[.88rem] text-ink-3">
              ※ ここでの表示はすべて「注意喚起」です。特定の番号が詐欺であると断定するものではありません。
            </p>
          </div>
        </section>

        {/* Family */}
        <section id="family" className={block}>
          <div className={`${wrap} grid items-start gap-9 min-[761px]:grid-cols-2`}>
            <div>
              <h2 className={`${h2} mb-3`}>家族を守る ― 実家の「まず調べる場所」に</h2>
              <p className="m-0 text-ink-2">
                特殊詐欺の被害は、電話を受けたその場の判断で決まります。離れて暮らすご両親や祖父母には、「知らない番号は、まずここで調べる」という習慣を一つ作ってあげてください。OpenTelは登録も料金も不要で、番号を入れるだけです。
              </p>
            </div>
            <ol className="m-0 grid list-none gap-3 p-0">
              {[
                ["ホーム画面に置いてもらう", "スマホのホーム画面にOpenTelへのショートカットを追加しておくと、着信のあとワンタップで調べられます。設定は家族が訪問したときに済ませておくのがおすすめです。"],
                ["「お金の話は一度切る」を約束する", "銀行・警察・役所を名乗っても、お金の話が出たら一度切る。切ったあと、相手が言った番号ではなく、自分で調べた公式番号へかけ直す——この一手間で大半の詐欺は成立しません。"],
                ["家族だけの合言葉を決める", "「家族を名乗る電話」対策には合言葉が効きます。本人確認は、相手の言う番号ではなく、家族に直接かけ直して行ってください。"],
              ].map(([t, d], i) => (
                <li key={t} className="relative rounded-[14px] border border-line bg-background py-4 pr-[18px] pl-[58px]">
                  <span aria-hidden="true" className="absolute top-3.5 left-4 grid size-[30px] place-items-center rounded-full bg-navy-solid text-[.95rem] font-black text-white">
                    {i + 1}
                  </span>
                  <h3 className="mb-1 text-base font-bold">{t}</h3>
                  <p className="m-0 text-[.9rem] text-ink-2">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* App */}
        <section id="app" className={`${block} border-t border-line`}>
          <div className={wrap}>
            <div className={secHead}>
              <span className="mb-3.5 inline-block rounded-full bg-navy-solid px-3.5 py-[3px] text-[.78rem] font-bold text-white">
                アプリは開発中です
              </span>
              <h2 className={h2}>着信の瞬間に分かる、iPhoneアプリを開発中</h2>
              <p className={secP}>
                ウェブサイトでの確認に加えて、着信時にその場で番号の素性を表示するiPhoneアプリを開発しています。iPhoneでは、Appleが用意した次の2つの仕組みの範囲内で照合します。
              </p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3.5">
              {[
                ["事前登録データベースとの照合", "Call Directory", "端末にあらかじめ入れておいた公式番号データベースと照合し、着信画面に機関名を表示します。OpenTelの公式番号データベースが、そのままこの土台になります。"],
                ["暗号化したままのリアルタイム照合", "Live Caller ID Lookup（iOS 18.2以降）", "着信番号を暗号化したままサーバーへ問い合わせる仕組みで、アプリもサーバーも「どの番号がかかってきたか」を知ることはできません。プライバシーを保ったまま、その場で確認できます。"],
              ].map(([t, en, d]) => (
                <div key={t} className="rounded-[14px] border border-line bg-background px-6 py-[22px]">
                  <h3 className="mb-2 text-[1.05rem] font-black">{t}</h3>
                  <span className="mb-2.5 block font-mono text-[.8rem] text-ink-3">{en}</span>
                  <p className="m-0 text-[.92rem] text-ink-2">{d}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[.88rem] text-ink-3">
              なお警察庁は、詐欺対策アプリを公的に認定する「警察推奨」制度を始め、2026年3月にNTTタウンページ「詐欺対策」などのアプリが第一弾として公表されています。公式の後押しもあり、「着信前に調べる」習慣は広がりつつあります。
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
