import { CHECKED, TOTAL } from "@/lib/data";
import type { LookupResult, RuleId } from "@/lib/lookup";

const RULE_COPY: Record<RuleId, { title: string; body: string; steps: string[] }> = {
  r1: {
    title: "国際番号からの着信です",
    body: "「+」から始まる番号は国際電話です。犯行に使われた番号の75.5%が国際番号でした（2026年1–9月・総務省資料）。海外に心当たりがなければ、出ない・折り返さないでください。",
    steps: [
      "心当たりがなければ電話に出ない",
      "折り返し電話をしない（高額な通話料が請求される手口もあります）",
      "実在の機関を名乗っていた場合は、公式サイトの番号を自分で調べてかけ直す",
    ],
  },
  r2: {
    title: "末尾「0110」の番号には注意",
    body: "警察署の番号が「0110」で終わることを悪用し、警察を名乗る詐欺の型として知られています。警察を名乗る電話であれば、本物の警察が電話でお金を振り込むよう指示することはありません。",
    steps: [
      "その場で指示に従わず、一度電話を切る",
      "相手の言う番号ではなく、自分で調べた警察署・公式番号へかけ直す",
      "不安な場合は警察相談専用電話「#9110」へ相談する",
    ],
  },
  r3: {
    title: "「0101」から始まる番号には注意",
    body: "パソコンの偽警告から誘導する「サポート詐欺」で使われる番号の型として、IPAが注意を呼びかけています。警告画面に表示された番号へ電話をかけること自体が手口の入口です。",
    steps: [
      "警告画面の番号には絶対に電話しない",
      "ブラウザを閉じる（閉じられない場合は家族や詳しい人に相談）",
      "料金を請求されても、その場で支払わない",
    ],
  },
};

const card = "rounded-[14px] border-[1.5px] bg-background px-6 py-[22px] shadow-card";
const badge = "inline-flex items-center gap-1.5 rounded-full px-3 py-[3px] text-[.8rem] font-bold";
const num = "mt-2.5 mb-0.5 font-mono text-[1.02rem] tracking-[.05em] text-ink-3 break-all";
const name = "m-0 text-[1.45rem] leading-[1.45] font-black";
const body = "mt-3 text-[.95rem] text-ink-2";

function Steps({ steps }: { steps: string[] }) {
  return (
    <div className="mt-3.5 rounded-[10px] bg-soft px-4 py-3.5">
      <p className="mb-1.5 text-[.88rem] font-bold">次にすること</p>
      <ol className="m-0 list-decimal pl-5 text-[.92rem] text-ink-2">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </div>
  );
}

export function ResultCard({ result }: { result: LookupResult }) {
  switch (result.kind) {
    case "empty":
      return null;

    case "invalid":
      return (
        <div className={`${card} border-line`}>
          <span className={`${badge} bg-panel text-ink-2`}>入力を確認してください</span>
          <p className={num}>{result.display}</p>
          <h3 className={name}>電話番号として読み取れません</h3>
          <p className={body}>
            市外局番から数字で入力してください（例：03-1234-5678、0120-123-456）。国際番号は「+」から始めてください。
          </p>
        </div>
      );

    case "verified": {
      const { entry } = result;
      return (
        <div className={`${card} border-ok`}>
          <span className={`${badge} bg-ok-bg text-ok`}>✓ 公式確認済み</span>
          <p className={num}>{result.display}</p>
          <h3 className={name}>{entry.name}</h3>
          <dl className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-x-[22px] gap-y-2.5 border-t border-line pt-3.5">
            {[
              ["窓口", entry.sub],
              ["分類", entry.cat],
              ["出典", "機関の公式サイトで公開されている番号"],
              ["最終確認日", CHECKED],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[.74rem] tracking-[.08em] text-ink-3">{k}</dt>
                <dd className="mt-0.5 text-[.94rem] font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          {entry.spoofed ? (
            <div className="mt-3.5 rounded-[10px] bg-warn-bg px-4 py-3 text-[.9rem]">
              <strong className="text-warn">なりすましに注意：</strong>
              この番号は実在する公式番号ですが、詐欺電話の発信者表示に偽装された事例があります。表示がこの番号でも、お金の話が出たら一度切り、公式サイトで確認した番号へ自分からかけ直してください。
            </div>
          ) : (
            <p className={body}>
              公式サイトで公開されている正規の窓口番号です。ただし発信者番号は偽装できるため、この番号が「表示」された電話でも、お金の話が出た場合は一度切って、公式番号へかけ直すのが確実です。
            </p>
          )}
        </div>
      );
    }

    case "rule": {
      const c = RULE_COPY[result.rule];
      return (
        <div className={`${card} border-warn`}>
          <span className={`${badge} bg-warn-bg text-warn`}>⚠ 注意喚起 ― 特徴に一致</span>
          <p className={num}>{result.display}</p>
          <h3 className={name}>{c.title}</h3>
          <p className={body}>{c.body}</p>
          <Steps steps={c.steps} />
          <p className="mt-3 text-[.82rem] text-ink-3">
            ※ これは番号の特徴に基づく注意喚起であり、この番号が詐欺であると断定するものではありません。
          </p>
        </div>
      );
    }

    case "unknown":
      return (
        <div className={`${card} border-line`}>
          <span className={`${badge} bg-panel text-ink-2`}>未登録 ― 未確認の番号</span>
          <p className={num}>{result.display}</p>
          <h3 className={name}>データベースに登録がありません</h3>
          <p className={body}>
            OpenTelの公式番号データベース（{TOTAL}件）に、この番号の登録はありません。登録がないことは「詐欺の証拠」でも「安全の証拠」でもありません。用件が正規の機関からなら、公式サイトで番号を確認してからかけ直してください。
          </p>
          <Steps
            steps={[
              "知らない番号には出ない・折り返さない",
              "機関名が分かったら、公式サイトの窓口番号を自分で調べてかけ直す",
              "お金の話が出たら一度切り、家族か警察相談専用電話「#9110」へ相談する",
            ]}
          />
        </div>
      );
  }
}
