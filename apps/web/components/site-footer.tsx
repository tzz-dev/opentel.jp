import { CHECKED } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-soft">
      <div id="policy" className="mx-auto max-w-[1060px] px-5 pt-[52px]">
        <h2 className="mb-4 text-xl font-black">編集方針・出典</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[26px] text-[.9rem] text-ink-2">
          <div>
            <h3 className="mb-2 text-[.95rem] font-bold text-foreground">収録の基準</h3>
            <ul className="m-0 list-disc pl-5">
              <li>企業・機関が公式サイトで公開している窓口番号のみを収録</li>
              <li>個人の電話番号は収録しない</li>
              <li>1件ごとに公式ページを開いて確認し、出典URLと確認日を記録</li>
              <li>他社の番号帳サービスのユーザー投稿・評価は転用しない</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 text-[.95rem] font-bold text-foreground">数字の出典</h3>
            <ul className="m-0 list-disc pl-5">
              <li>2026年1–9月の特殊詐欺被害額 2,610.4億円／33,329件：警察庁「令和8年9月末における特殊詐欺の認知・検挙状況等について（暫定値）」</li>
              <li>2025年の被害額 1,423.1億円：警察庁（上記確定値資料）</li>
              <li>国際番号の割合75.5%：警察庁 SOS47「国際電話番号」ページ／電話が第一接触78.8%（21,940件／27,832件）：警察庁「令和7年における特殊詐欺及びSNS型投資・ロマンス詐欺の認知・検挙状況等について（確定値）」</li>
              <li>サポート詐欺の手口：IPA（情報処理推進機構）の注意喚起</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 text-[.95rem] font-bold text-foreground">確認の体制</h3>
            <p className="m-0">
              番号の新設・変更・廃止は、各機関の公式発表に合わせて随時確認しています。表示内容に誤りを見つけた場合は、各機関の公式サイトの情報が優先されます。
            </p>
          </div>
        </div>
        <div className="mt-7 rounded-[14px] border border-line bg-background px-5 py-4 text-[.88rem] text-ink-2">
          <strong>ご注意：</strong>
          本サイトの判定は注意喚起を目的としたもので、特定の番号が詐欺であると断定するものではありません。また、データベースに登録がない番号は「未確認」であり、それ自体は詐欺の証拠でも安全の証拠でもありません。不審な電話を受けた場合は、最寄りの警察署または警察相談専用電話「#9110」へご相談ください。
        </div>
        <div className="flex flex-wrap justify-between gap-3.5 pt-[22px] pb-[34px] text-[.8rem] text-ink-3">
          <span>OpenTel</span>
          <span>データ最終確認：{CHECKED}</span>
        </div>
      </div>
    </footer>
  );
}
