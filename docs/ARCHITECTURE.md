# アーキテクチャ

Astro 7 の静的サイト。ビルドすると `dist/` に HTML・CSS・画像・フォントだけが出力され、サーバーもデータベースも要らない。

## ディレクトリ

```
src/
  config/
    site.config.json     公開 URL・GitHub ユーザー名・独自ドメイン（ここだけ編集）
    site.resolve.mjs     ↑ から公開 URL を決める唯一の場所（Astro 設定・QR・検証が共用）
    site.ts              ページ側から使う設定
    profile.ts           名前・役割・写真・連絡先リンク
  content.config.ts      コンテンツのスキーマ（zod）。入力ミスはビルドで失敗する
  content/
    about/{en,ja}.md     Hero の文、自己紹介、考え
    publications/*.md    論文 1 本 = 1 ファイル
    projects/*.md        プロジェクト 1 つ = 1 ファイル
    experience/*.md      職歴・学歴 1 件 = 1 ファイル
    interests/*.md       研究分野、研究以外の関心、いま考えている問い
  i18n/ui.ts             ボタン・見出しなど画面の文言（英日）
  i18n/index.ts          言語の補助関数（パス、絶対 URL、日付）
  lib/                   links.ts（未設定リンクの除外）、vcard.ts、photo.ts
  layouts/Base.astro     <head>（SEO・OGP・hreflang・構造化データ）、テーマ、共通スクリプト
  components/            セクションごとのコンポーネント
  pages/
    index.astro          言語の振り分け
    [lang]/index.astro   ホーム
    [lang]/card.astro    Quick Profile
    card/index.astro     /card/ の言語振り分け
    downloads/kento-kawai.vcf.ts   vCard
    robots.txt.ts, 404.astro
  styles/global.css      デザイントークンと共通スタイル
  assets/                画像（ビルド時に最適化される）
public/                  そのまま配信するファイル（favicon、og.png）
scripts/                 セットアップ、検証、QR、OGP、スクリーンショット
tests/unit, tests/e2e    Vitest と Playwright
```

## 設計上の決めごと

- **コンテンツと UI を分ける。** 経歴・論文・プロジェクト・連絡先の変更でコンポーネントを触らない。
- **未設定は非表示。** `profile.ts` のリンクが空なら、ボタン・連絡先の行・vCard の項目・構造化データの `sameAs` のすべてから消える（`src/lib/links.ts`）。形式が不正な値はビルドを止める。
- **下書きは公開物に入らない。** 論文は `draft: true`、プロジェクトは `status: draft`。`scripts/verify-build.mjs` が、下書きのタイトルが `dist/` に無いことを毎回確かめる。
- **公開 URL は 1 か所で決める。** 未設定の間は canonical・hreflang・サイトマップを出さず、全ページに `noindex` を付け、QR コードも作らない。誤った URL が世に出ないようにするため。
- **言語。** `/en/` と `/ja/` を別ページとして生成。`/` と `/card/` は、保存された選択 → ブラウザの言語 → 英語の順で振り分ける（JavaScript 無効でもリンクと meta refresh で動く）。言語を切り替えると、読んでいたセクションに戻る。
- **テーマ。** `<html data-theme>` を描画前に設定（保存された選択 → OS の設定）。色は CSS 変数で切り替える。
- **外部通信なし。** フォント（Inter、Noto Sans JP）は同梱。アクセス解析なし。Astro のテレメトリも npm スクリプトで無効化している。
- **JavaScript は最小限。** テーマ切り替え、モバイルメニュー、言語切り替え時のセクション維持、共有、BibTeX のコピーだけ。UI フレームワークは使っていない。

## ビルド後の検証（`scripts/verify-build.mjs`）

下書きの混入 / 勤務先・大学のメールアドレス / 仮の URL やメール / vCard の電話・住所・誕生日 / 日本語の不自然な空白 / 画像の EXIF 位置情報 / 公開 URL 設定時の canonical とサイトマップ。
