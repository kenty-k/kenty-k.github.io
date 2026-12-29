# 公開手順（GitHub Pages）

**公開済みです（2026-12-29）: https://kenty-k.github.io/** 。更新は `main` に push するだけです（GitHub Actions が検証してから公開）。push は公開と同じなので、本人の了承を得てから行います。DNS の変更やドメインの購入は、本人の明示的な指示があってから行います。

以下は、最初に公開したときの手順の記録です（別のアカウントや環境でやり直すときの参考）。

## 前提

- 個人の GitHub アカウント（会社のアカウントは使わない）。
- リポジトリ名は `<ユーザー名>.github.io`（こうすると URL が `https://<ユーザー名>.github.io/` になり、`base` は `/` のままでよい）。

## 手順

1. **公開 URL を設定する。** `src/config/site.config.json` の `githubUsername` に個人アカウント名を入れる。
2. **不足情報を入れる。** `docs/MISSING_INFO.md` の「公開前に必要」を埋める（連絡先が 1 つも無いまま公開しない）。
3. **確認する。**
   ```bash
   npm run lint && npm run check && npm run test && npm run build && npm run test:e2e
   npm run preview        # http://localhost:4321 で最終確認
   ```
   `npm run build` の最後に「no public URL configured」の警告が出なくなっていること。
4. **GitHub にリポジトリを作る。** 個人アカウントで `<ユーザー名>.github.io` を公開リポジトリとして作成（README などは追加しない）。
5. **push する。**
   ```bash
   git remote add origin git@github.com:<ユーザー名>/<ユーザー名>.github.io.git
   git push -u origin main
   ```
   この PC には複数の SSH 鍵の設定があります。個人アカウントの鍵で push されることを先に確かめてください（`ssh -T git@github.com` で表示される名前）。
6. **Pages を有効にする。** リポジトリの Settings → Pages → Source を「GitHub Actions」にする。
7. **デプロイを待つ。** Actions の「Deploy」が緑になれば公開完了。`.github/workflows/deploy.yml` が lint・型チェック・テスト・ビルドを通してから公開します（公開 URL が未設定だと、ここで止まります）。
8. **公開後の確認。** 実際の URL をスマホで開く / `/card/` を開く / 「連絡先に追加」を試す / LINE や Slack に URL を貼ってプレビュー画像を見る。
9. **QR コードを作る。** `npm run generate:qr` → スマホで読み取り確認 → 名刺へ。

## 独自ドメインに移す

1. ドメインを取得する（費用がかかるので本人の判断で）。
2. `src/config/site.config.json` の `customDomain` に `example.com` を入れて push（`CNAME` ファイルはデプロイ時に自動で入る）。
3. DNS: ルートドメインなら GitHub Pages の A/AAAA レコード、`www` などのサブドメインなら `<ユーザー名>.github.io` への CNAME。値は GitHub の公式ドキュメント「Managing a custom domain for your GitHub Pages site」で確認する。
4. Settings → Pages で Custom domain を確認し、「Enforce HTTPS」を有効にする。
5. QR コードを作り直す。古い `github.io` の URL は新しいドメインへ自動で転送されます。

## プロジェクトサイトとして置く場合（`<ユーザー名>.github.io/<リポジトリ名>/`）

`site.config.json` の `url` を `https://<ユーザー名>.github.io`、`base` を `/<リポジトリ名>/` にします。内部リンクはすべて `base` に追従します。

## 費用

GitHub Pages と Actions の無料枠で運用できます（公開リポジトリ）。サーバー・データベース・有料 API はありません。
