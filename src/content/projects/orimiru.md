---
title: Orimiru
titleJa: オリミル
tagline:
  en: Weaving perspectives into clarity.
  ja: 視点を織り重ね、世界を鮮明に。
category: Computer Vision
featured: true
order: 1
status: published
independent: true
description:
  en: >-
    Orimiru is my independent project for exploring what computer vision can do. Its name joins
    two Japanese verbs, oru (to weave) and miru (to see), and the idea comes from my
    earlier research on super-resolution: combine several views or observations, and things that were
    invisible become clear. To explore how AI could be used across industries, I build demos
    that you can try directly in a browser.
  ja: >-
    Orimiru は、コンピュータビジョンを中心にAI技術の可能性を探る個人プロジェクトです。名前は「織る」と「見る」から。複数の視点や観測を組み合わせると、見えなかったものが見えてくる——超解像の研究で得たこの考え方が原点になっています。さまざまな業界でAIがどう役立つかを探るために、ブラウザからそのまま体験できるデモを作っています。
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
    en: Tap one object in the photo. Every similar object is found and counted.
    ja: 数えたいものを1つタップするだけ。似たものをすべて見つけて数えます。
  steps:
    - en: Open the demo — a sample photo of a crowded vegetable stand is already loaded.
      ja: デモを開くと、野菜が山積みになった売り場のサンプル写真が表示されます。
    - en: Tap any one object you want to count.
      ja: 数えたいものを1つタップします。
    - en: Similar objects light up and the count appears. Adjust the similarity to refine it.
      ja: 似たものがハイライトされ、数が表示されます。類似度を動かして調整できます。
  note:
    en: >-
      Works on the provided sample images. The heavy AI processing is precomputed on a local GPU;
      the matching and counting respond instantly in your browser, with no server.
    ja: >-
      用意されたサンプル画像で動作します。重いAI処理はあらかじめローカルGPUで計算しておき、似たものを探して数える部分は、サーバーなしでブラウザ上ですぐに反応します。
  url: https://orimiru.github.io/vision-playground/playground/count-anything?sample=vegetable-stand
demosNote:
  en: >-
    These demos work on provided sample images: the heavy AI processing is precomputed on a
    local GPU, and you explore the results interactively in your browser, with no server.
    Motion Coach is the exception — it runs on your device with your camera.
  ja: どのデモも、用意したサンプル画像で動きます。重いAI処理はあらかじめローカルGPUで計算してあり、その結果をブラウザ上で操作して確かめる仕組みです（サーバーなし）。Motion Coach だけは、お使いの端末のカメラでその場で動きます。
demos:
  - title: Spot the Difference
    description:
      en: Compare two photos taken on different days and see what was added, removed or moved.
      ja: 別の日に撮った2枚の写真から、増えたもの・消えたもの・動いたものを見つけます。
    url: https://orimiru.github.io/vision-playground/playground/change-detection
  - title: Empty Room AI
    description:
      en: Tap furniture in a photo of a lived-in room to remove it and see the room empty.
      ja: 家具をタップして消し、空室になった部屋の姿を確かめられます。
    url: https://orimiru.github.io/vision-playground/playground/empty-room
  - title: Measure Anything
    description:
      en: Tap two points on a photo and get the real-world length or area.
      ja: 写真の2点をタップするだけで、実際の長さや面積がわかります。
    url: https://orimiru.github.io/vision-playground/playground/measure-anything
  - title: Paper to Excel
    description:
      en: A photographed paper form becomes a spreadsheet you can edit.
      ja: スマホで撮った紙の帳票を、そのまま編集できるExcelにします。
    url: https://orimiru.github.io/vision-playground/playground/paper-to-excel
  - title: Find Anything
    description:
      en: Pick a word, and the places in the photo that match it light up.
      ja: 言葉を選ぶと、写真の中でその言葉に合う場所が見つかります。
    url: https://orimiru.github.io/vision-playground/playground/find-anything
  - title: Product Studio
    description:
      en: An everyday snapshot becomes a shop-ready product image — just pick a background.
      ja: ふだんのスナップ写真が、背景を選ぶだけで商品画像になります。
    url: https://orimiru.github.io/vision-playground/playground/product-studio
  - title: Image to 3D
    description:
      en: From a single photo, build a 3D model you can spin with your finger.
      ja: 写真1枚から、指で回せる立体モデルをつくります。
    url: https://orimiru.github.io/vision-playground/playground/image-to-3d
  - title: Video to Manual
    description:
      en: Split a work video into steps and draft an illustrated procedure.
      ja: 作業動画を手順に区切り、写真つき手順書の下書きを作ります。
    url: https://orimiru.github.io/vision-playground/playground/video-manual
    beta: true
  - title: Motion Coach
    description:
      en: Move in front of the camera — it tracks your joints and counts reps live.
      ja: カメラに映るだけで、体の動きを読み取り、関節の角度や回数をその場で数えます。
    url: https://orimiru.github.io/vision-playground/playground/motion-coach
    beta: true
---

<!-- Demo list verified live on 2026-12-29 (each page returned 200). Re-check before adding more. -->
