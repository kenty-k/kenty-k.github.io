# 次のセッションへの引き継ぎメモ

最終更新: 2026-12-29

## いまの状態

公開済み（https://kenty-k.github.io/ 、リポジトリは `kenty-k/kenty-k.github.io`）。`main` に push すると GitHub Actions が検証してから公開します。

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

1. 実機（iPhone・Android）で表示、「連絡先に追加」、共有を確認する。
2. `qr/` の QR コードをスマホで読み取って確かめてから名刺に使う。
3. `docs/MISSING_INFO.md` の残り（Orimiru の GitHub リンク先、論文のサムネイルなど）。

## 動作確認の結果

`docs/STATUS.md` を参照（lint・型チェック・ユニット 20 件・E2E 212 件・Lighthouse）。

## 注意事項

- **捏造しない。** 年月・学位・連絡先など、提供も確認もされていない情報は書かない。わからなければ空にして `MISSING_INFO.md` に足す。
- **勤務先と個人活動を分ける。** `AGENTS.md` の Hard rules を守る。
- **Git の著者情報**はこのリポジトリの `--local` 設定（個人用）。`--global` は触らない。
- **push の認証**は、このリポジトリ専用の鍵（`~/.ssh/personal_site_kenty-k_ed25519`。GitHub 側は Deploy key）。`git config --local core.sshCommand` で指定してあるので、普通に `git push` すればよい。この PC の `gh` コマンドと既定の SSH 鍵は仕事用アカウントなので、このリポジトリには使わない。
- **push は公開と同じ。** `main` に push するとそのままサイトに反映される。内容の変更を公開するときは本人の了承を得る。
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
