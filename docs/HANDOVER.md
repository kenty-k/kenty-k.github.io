# 次のセッションへの引き継ぎメモ

最終更新: 2026-12-29

## いまの状態

v0.1.0。サイトは完成し、ローカルで起動・ビルド・全テストが通ります。コミットはローカルの `main` のみで、**remote は未設定、push も公開もしていません**。

## 再開のしかた

```bash
cd ~/projects/personal-website
bash scripts/setup-node.sh                 # .tools/ が無いときだけ
export PATH=$PWD/.tools/node/bin:$PATH
npm ci                                     # node_modules が無いときだけ
npm run dev                                # http://localhost:4321
```

全チェック:

```bash
npm run lint && npm run check && npm run test && npm run build && npm run test:e2e
npm run screenshots                        # screenshots/ に出力。見た目を変えたら必ず見る
```

WebKit のテストがライブラリ不足で起動しないときは `npm run setup:webkit`（`.tools/` に展開。sudo 不要）。

## 完了した作業

`CHANGELOG.md` と `docs/TASKS.md` の「完了」を参照。

## 未完了・次の作業

1. プロフィール写真が `src/assets/profile/` に置かれたら、`profile.ts` の `photo` にファイル名を設定し、スクリーンショットで確認する。
2. 本人の指示があれば `docs/DEPLOYMENT.md` の手順で公開（公開先は `kenty-k/kenty-k.github.io`）。
3. 公開後に実機で確認し、`qr/` の QR コードをスマホで読み取ってから名刺に使う。

## 動作確認の結果

`docs/STATUS.md` を参照（lint・型チェック・ユニット 20 件・E2E 212 件・Lighthouse）。

## 注意事項

- **捏造しない。** 年月・学位・連絡先など、提供も確認もされていない情報は書かない。わからなければ空にして `MISSING_INFO.md` に足す。
- **勤務先と個人活動を分ける。** `AGENTS.md` の Hard rules を守る。
- **Git の著者情報**はこのリポジトリの `--local` 設定（個人用）。`--global` は触らない。この PC には仕事用の SSH 設定もあるので、push の前に、どのアカウントで認証されるかを必ず確かめる。
- **`.no-handover`**（ルートにある、コミットされないファイル）は消さない。このフォルダを、仕事の引き継ぎ資料や要約の対象から外す印。
- **日本語の段落は 1 行で書く。** 途中の改行は空白として表示される（ビルドで検出）。
- **公開 URL が未設定の間**は、全ページ `noindex`、canonical・hreflang・サイトマップなし、このサイト向けの QR も作られない。これは仕様。
- **E2E のビルドは `dist-e2e/`**（仮の URL `https://site.test` で作る）。デプロイするのは `dist/` だけ。
- **Playwright のクリックと sticky ヘッダー**: ヘッダー内のリンクを `click()` すると、Playwright がページを上へスクロールさせてしまう。位置に依存するテストでは `el.click()` を使う（`tests/e2e/site.spec.ts` にコメントあり）。
- **Astro のテレメトリ**は npm スクリプトで無効にしてある。`npx astro …` を直接使うときは `ASTRO_TELEMETRY_DISABLED=1` を付ける。
- **Orimiru のリポジトリ（`~/projects/orimiru`）は触らない。** 画面写真はライブのサイトから `scripts/capture-orimiru.mjs` で撮る。

## 主なファイル

| 目的           | 場所                                            |
| -------------- | ----------------------------------------------- |
| ルール         | `AGENTS.md`                                     |
| 内容の更新方法 | `docs/CONTENT_GUIDE.md`                         |
| 不足情報       | `docs/MISSING_INFO.md`                          |
| 公開手順       | `docs/DEPLOYMENT.md`                            |
| 設計           | `docs/ARCHITECTURE.md`、`docs/DESIGN_SYSTEM.md` |
