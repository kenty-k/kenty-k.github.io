---
title: Orimiru
titleJa: オリミル
tagline:
  en: Reducing technical uncertainty so you can decide what to try next.
  ja: 技術的な不確実性を減らし、アイデアを次の段階へ進める。
category: Computer Vision
featured: true
order: 1
status: published
independent: true
description:
  en: >-
    Orimiru is my independent project. Its name combines the Japanese verbs for weaving and
    seeing, a nod to my research on combining multiple images to reveal detail. I start with
    a question from everyday work, then build a small prototype to test it. Computer vision
    is my specialty, but the task determines which tools I use.
  ja: >-
    Orimiruは「織る」と「見る」を組み合わせた個人プロジェクトです。複数の画像を重ねて細部を復元する超解像の研究が原点です。現場の疑問を出発点に、画像認識を軸にしながら、課題に合った技術を選んで小さく試します。
technologies:
  - SAM 2.1
  - DINOv2
  - PyTorch
  - React
  - TypeScript
  - Static site (no server)
demoUrl: https://orimiru.github.io/vision-playground/playground/count-anything?sample=vegetable-stand
projectUrl: https://orimiru.github.io/vision-playground/
githubUrl: https://github.com/orimiru/vision-playground
image: ../../assets/projects/orimiru-count-anything.png
imageAlt:
  en: Screenshot of the Count Anything demo — a market stall piled with squash, in which the squash of one kind are highlighted.
  ja: Count Anything デモの画面。野菜が山積みになった売り場の写真の上で、同じ種類の野菜がハイライトされている。
imageCaption:
  en: One tap on a single squash (white outline) picks out 33 of the same kind, even in a crowded pile.
  ja: 1本タップしただけで（白い輪郭）、重なり合った山の中から同じ種類の野菜が33個見つかります。
imageCredit: 'Sample photo: U.S. Department of Agriculture (Flickr), public domain.'
spotlight:
  title: Count Anything
  label:
    en: Featured demo
    ja: 注目のデモ
  description:
    en: Could a photo help with a stock count? Tap one item and see which others are counted or missed.
    ja: 棚卸しで、写真からどこまで数えられるでしょうか。見本を1つタップして、何が数えられ、何が見落とされたかを確認できます。
  steps:
    - en: Open the demo — a sample photo of a crowded vegetable stand is already loaded.
      ja: デモを開くと、野菜が山積みになった売り場のサンプル写真が表示されます。
    - en: Tap any one object you want to count.
      ja: 数えたいものを1つタップします。
    - en: Similar objects light up and the count appears. Adjust the similarity to refine it.
      ja: 似たものがハイライトされ、数が表示されます。類似度を動かして調整できます。
  note:
    en: >-
      Works on the provided sample images. The heavy AI processing is computed in advance;
      the matching and counting respond instantly in your browser, with no server.
    ja: >-
      用意されたサンプル画像で動作します。重いAI処理はあらかじめ計算しておき、似たものを探して数える部分は、サーバーなしでブラウザ上ですぐに反応します。
  url: https://orimiru.github.io/vision-playground/playground/count-anything?sample=vegetable-stand
demosNote:
  en: >-
    This list follows the live Orimiru site. Most demos let you explore results computed in
    advance (AI inference or a recorded simulation) on prepared samples; a few also run on your
    own photos or camera, on your device. Each demo page says which. No server is involved.
  ja: この一覧は、公開中の Orimiru のサイトに合わせて更新されます。多くのデモは、用意したサンプルについてあらかじめ計算した結果（AIの推論やシミュレーションの記録）をブラウザ上で操作して確かめるものです。一部は、手元の写真やカメラを使って端末上で動きます。どちらなのかは各デモのページに書いてあります。サーバーは使っていません。
syncedDemos: true
excludeDemos: []
spotlightDemoId: count-anything
---

<!-- Demo list verified live on 2026-12-29 (each page returned 200). Re-check before adding more. -->
