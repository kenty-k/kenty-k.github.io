# コンテンツ更新ガイド

どの作業も、UI のコード（`src/components/`）は触らずにできます。編集したら `npm run dev` で確認し、最後に `npm run build` を通してください（入力ミスはここで止まります）。

共通の決まり:

- `{ en: …, ja: … }` の項目は英語と日本語の両方が必須です。
- **日本語の段落は 1 行で書く。** 途中で改行すると、画面に空白が入ります（ビルドで検出されます）。
- わからない情報は書かない。項目を空（`''`）にするか行ごと消せば、画面に出ません。

## 1. 自己紹介を変える

`src/content/about/en.md` と `src/content/about/ja.md`。

```yaml
---
headline: AIが世界を認識し、学び、行動する仕組みを探求しています。 # Hero の大きな一文
intro: 製造現場で役立つロボット学習に取り組んでいます。… # Hero と Quick Profile の紹介文
metaDescription: … # 検索結果・リンクプレビュー用（160 字以内）
beliefs: # 「ミッション」などの行。増減できる
  - label: ミッション
    text: …
---
（ここから下が「自己紹介」の本文。段落の間は空行）
```

## 2. プロフィール写真を入れる・変える

スマホで撮った写真には、撮影場所（GPS）・機種・日時が埋め込まれています。**元のファイルはコミットしない**でください（公開リポジトリに載ると誰でも読めます）。`src/assets/profile/IMG_*` は git の対象外にしてあります。

1. 元の写真を `src/assets/profile/` に置く（例: `IMG_0208.jpeg`）。
2. 顔と肩が入る正方形に切り抜き、メタデータを除いた 1200px の写しを作る。数値（左・上・一辺。向きを直した後の画素）は写真に合わせて変える。
   ```bash
   node -e "import('sharp').then(({default: s}) => s('src/assets/profile/IMG_0208.jpeg').rotate().extract({left:1500,top:2060,width:1660,height:1660}).resize(1200,1200).jpeg({quality:88,mozjpeg:true}).toFile('src/assets/profile/kento.jpg'))"
   ```
3. `src/config/profile.ts` の `photo` に写しのファイル名を書く（`photo: 'kento.jpg'`）。

Hero の上と Quick Profile に自動で表示されます。メタデータが残った画像があると `npm run build` が止まります。外すときは `photo: ''` に戻します（頭文字の円に戻ります）。

## 3. 連絡先・リンクを変える

`src/config/profile.ts` の `links`。

```ts
links: {
  email: 'your.name@your-domain',          // 個人のアドレス。勤務先のものは使わない
  linkedin: 'https://www.linkedin.com/in/…',
  github: 'https://github.com/…',
  googleScholar: 'https://scholar.google.com/citations?user=…',
  x: '',
  orimiru: 'https://orimiru.github.io/vision-playground/',
  orimiruGithub: 'https://github.com/orimiru',
},
```

空（`''`）の項目は、連絡先セクション・Quick Profile・フッター・vCard・構造化データのすべてから消えます。URL は `https://` から書きます（形式が違うとビルドが止まります）。

## 4. 論文を追加する

`src/content/publications/` に Markdown を 1 つ追加します。ファイル名は自由です。

```yaml
---
title: Paper Title
authors: [First Author, Kento Kawai, Last Author] # 論文の記載どおりの順
venue: Conference Name (full)
venueShort: CONF 2027 # 左の列に出る短い表記
year: 2027
kind: paper # paper | challenge-report | preprint | thesis
summary:
  en: One or two sentences a non-specialist can follow.
  ja: 専門外の人にも伝わる一〜二文。
pdfUrl: https://…
arxivUrl: ''
projectUrl: ''
githubUrl: ''
bibtex: |
  @inproceedings{…}
image: '' # サムネイル（下記）
featured: true # true は上に並ぶ
draft: false # true の間は公開物に入らない
---
```

載せるのは、一次情報（会議の公式ページ、arXiv、DOI）で確認できたものだけにします。

**サムネイル**: 画像を `src/assets/publications/` に置き、`image: ../../assets/publications/ファイル名.png` と書き、`imageAlt`（英日）と `imageCredit` を添えます。使えるのは権利を確認できた素材だけです。CVPRW 2025 論文は、CVF 版の PDF には再利用の許諾がありませんが、arXiv 版（2507.13607）は CC BY 4.0 なので、「Figure from Kawai et al., arXiv:2507.13607, CC BY 4.0」のように出典を書けば図を使えます。第三者のデータセットの画像が写っている図より、手法の概要図（Fig. 1）が安全です。

## 5. プロジェクトを追加する

`src/content/projects/` に Markdown を 1 つ追加します。

```yaml
---
title: New Project
titleJa: 新しいプロジェクト
tagline: { en: Short line., ja: 短い一行。 }
category: Computer Vision
featured: true # 大きく紹介する
order: 2 # 小さいほど上
status: draft # published にすると公開される
description:
  en: What it is and why it exists.
  ja: 何であるか、なぜ作ったか。
technologies: [Python, PyTorch]
demoUrl: ''
projectUrl: ''
githubUrl: ''
image: '' # ../../assets/projects/ファイル名.png
---
```

**Orimiru のデモ一覧は自動で同期されます。** 一覧は手で書かず、公開中の Orimiru のサイトから読み取った `src/data/orimiru-demos.json` を表示しています。

- 毎日 06:00（日本時間）に GitHub Actions の「Sync Orimiru demos」が Orimiru の Playground ページを読み、変わっていれば一覧を更新して自動で公開します。すぐ反映したいときは、Actions の画面でこのワークフローを「Run workflow」するか、手元で `npm run sync:orimiru` を実行して push します。
- 載せたくないデモは、`src/content/projects/orimiru.md` の `excludeDemos` に id を書きます（例: `excludeDemos: [robot-rl]`）。id はデモの URL の最後の部分です。
- 「注目のデモ」（`spotlightDemoId`）は一覧には重ねて出しません。
- タイトルと説明文は Orimiru のサイトの文言がそのまま入ります。直したいときは Orimiru 側を直します。

デモ画面の画像を撮り直すとき: `node scripts/capture-orimiru.mjs`（撮れた画像を目で確かめてからコミット）。

## 6. 職歴・学歴を変える

`src/content/experience/` の各ファイル。1 件 = 1 ファイルです。

```yaml
---
kind: experience # experience | education
organization: { en: …, ja: … }
role: { en: …, ja: … }
start: '2025' # 確認できた年月だけ書く。無ければ行ごと消す（期間は表示されない）
end: '' # 在籍中なら書かず、current: true にする
current: true
note: { en: …, ja: … } # 省略可
order: 1
---
```

## 7. 研究分野・関心・問いを変える

`src/content/interests/`。研究分野は `research-*.md`（1 分野 1 ファイル）、研究以外の関心は `beyond.md`、いま考えている問いは `exploring.md` の `items:` を編集します。体験談は、実際にあったことだけを書きます。

## 8. 画面の文言（ボタン・見出し）を変える

`src/i18n/ui.ts`。`en` と `ja` に同じキーが必要です（テストで確認されます）。

## 9. QR コードを作り直す

1. `src/config/site.config.json` に公開 URL を設定する（「11. 独自ドメイン」も参照）。
2. `npm run generate:qr` → `qr/` に SVG と PNG（2048px）ができます。対象はホーム、Quick Profile、Vision Playground、LinkedIn（設定済みの場合）。
3. 印刷に出す前に、必ずスマホで全部読み取って確かめる。

公開 URL が未設定の間は、このサイト向けの QR は作られません（誤った URL を印刷しないため）。名刺には `card` の QR（`/card/`。言語は自動で振り分け）を使うのがおすすめです。

## 10. favicon・リンクプレビュー画像を変える

- `public/favicon.svg` を差し替える。
- `node scripts/generate-og.mjs` で `public/og.png`（リンクプレビュー）、`public/icons/apple-touch-icon.png`、`public/favicon.ico` を作り直す。図柄や文言はこのスクリプトの中にあります。作り直したら画像を目で確かめてください。

## 11. 公開 URL・独自ドメインを変える

`src/config/site.config.json`:

```json
{
  "url": "",
  "base": "/",
  "githubUsername": "your-github-name",
  "customDomain": ""
}
```

- `githubUsername` を入れると `https://<名前>.github.io` になります。
- 独自ドメインにするときは `customDomain` に `example.com` の形で入れます（こちらが優先。デプロイ時に `CNAME` ファイルも自動で作られます）。DNS の設定は `docs/DEPLOYMENT.md`。
- URL を変えたら、QR コードを作り直して名刺も差し替えます。

## 12. 公開前のチェック

```bash
npm run lint && npm run check && npm run test && npm run build && npm run test:e2e
```
