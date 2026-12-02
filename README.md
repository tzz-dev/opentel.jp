# OpenTel.JP

日本の電話番号情報プラットフォーム。知らない番号からの着信を「出る前に調べる」ためのサイトです。

企業・公共機関が公式サイトで公開している窓口番号だけを収録し、1 件ごとに出典と確認日を付けます。個人の電話番号や、番号帳サイトのユーザー投稿は収録しません。

> 現状はプロトタイプです。収録データは `apps/web/data/entries.csv` の 6 件のみ（件数は CSV から集計）。出典 URL は公式サイトのトップページで、番号が掲載された個別ページへの差し替えが必要です。

## 機能

- **番号を調べる**：入力した番号を次のいずれかに判定します。照合はすべてブラウザ内で行い、番号はサーバーへ送信しません。
  - 公式確認済み（実在の公式番号。なりすまし事例がある番号には注意書きを表示）
  - 注意喚起（国際番号 / 末尾 `0110` / 先頭 `0101` といった特徴に一致）
  - 未登録（登録がないだけで、安全とも危険とも断定しない）
- **公式番号データベース**：分類別の収録件数と代表例を表示
- **詐欺の手口 / 家族を守る / アプリについて**：啓発コンテンツ

判定はあくまで注意喚起であり、特定の番号が詐欺であると断定しません。

## 技術スタック

Next.js 16（App Router）/ React 19 / TypeScript / Tailwind CSS 4 / shadcn/ui（Base UI）/ pnpm workspace

## 開発

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build
```

テスト（番号の正規化・判定ロジック）:

```bash
pnpm --filter web test
```

> `pnpm --filter web lint` は、現在 typescript-eslint が TypeScript 7 に未対応のため動作しません。

## 収録データの更新

正本は `apps/web/data/entries.csv`。列は `num,name,sub,cat,source_url,checked_at,spoofed`（`checked_at` は YYYY-MM-DD、`spoofed` は空か `true`）。分類は `lib/seed.ts` の `CATEGORY_ORDER` のものだけ使えます。

```bash
pnpm --filter web data:build   # 検証して lib/entries.generated.json を生成（コミット対象）
```

`pnpm build` の前に生成物が最新か自動で確認します。不正な行（番号形式・重複・未知の分類・http の URL など）は行番号付きで報告されます。

## Google Tag Manager

`apps/web/.env.local` に `NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX` を設定すると読み込まれます（未設定なら何も読み込みません）。`.env.example` を参照。

検索欄に入力された電話番号は、GTM のイベントや変数に含めないでください（「サーバーへ送信しない」という表示と矛盾します）。

## ディレクトリ構成

```
apps/web/
├─ app/                 ページ・レイアウト・グローバル CSS（ブランド配色もここ）
├─ components/
│  ├─ search-panel.tsx      検索フォーム（client）
│  ├─ result-card.tsx       判定結果カード
│  ├─ category-browser.tsx  分類ブラウザ（client）
│  └─ site-header / site-footer / logo
└─ lib/
   ├─ lookup.ts         番号の正規化と判定（純関数、副作用なし）
   ├─ lookup.test.ts    単体テスト
   └─ data.ts           収録データ・分類・統計・手口ルール
```

## データの扱い

- 収録するのは公式サイトで公開されている窓口番号のみ。出典 URL と確認日を記録する。
- 統計数値（警察庁・総務省・IPA の資料）には出典を併記する。正式公開前に、各数値と事例に出典リンクを付けること。
