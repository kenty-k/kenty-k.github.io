---
title: Efficient Burst Super-Resolution with One-step Diffusion
authors:
  - Kento Kawai
  - Takeru Oba
  - Kyotaro Tokoro
  - Kazutoshi Akita
  - Norimichi Ukita
venue: >-
  IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW) —
  NTIRE: New Trends in Image Restoration and Enhancement
venueShort: CVPR Workshops 2025 (NTIRE)
year: 2025
kind: paper
summary:
  en: >-
    A camera can take several quick shots of the same scene; combining them recovers detail that
    no single shot contains. This work uses a diffusion model to make the combined image sharp
    rather than blurry, and distills the process down to a single step — cutting runtime to 1.6%
    of the diffusion-based baseline while maintaining image quality.
  ja: >-
    同じ場面をすばやく連写した複数の低解像度画像を組み合わせると、1枚だけでは失われている細部を取り戻せます。本研究では拡散モデルを用いて、ぼやけのない鮮明な高解像度画像を復元します。さらに処理を1ステップに蒸留することで、画質を保ったまま、拡散モデルを用いた従来手法の1.6%まで実行時間を短縮しました。
technical:
  en: >-
    E-BSRD extends the diffusion-based burst SR method BSRD with a stochastic sampler using a
    high-order ODE and with one-step diffusion via knowledge distillation, reducing SR
    reconstruction time to 1.6% of BSRD while maintaining distortion and perceptual quality
    (SyntheticBurst and BurstSR datasets).
  ja: 拡散モデルによるバースト超解像手法 BSRD を拡張した E-BSRD を提案。高次ODEを用いた確率的サンプラーと、知識蒸留による1ステップ拡散により、歪みと知覚品質を保ちながら、再構成時間を BSRD の1.6%に短縮（SyntheticBurst・BurstSR データセットで評価）。
pdfUrl: https://openaccess.thecvf.com/content/CVPR2025W/NTIRE/papers/Kawai_Efficient_Burst_Super-Resolution_with_One-step_Diffusion_CVPRW_2025_paper.pdf
arxivUrl: https://arxiv.org/abs/2507.13607
projectUrl: ''
githubUrl: https://github.com/kenty-k/E-BSRD
bibtex: |
  @InProceedings{Kawai_2025_CVPR,
      author    = {Kawai, Kento and Oba, Takeru and Tokoro, Kyotaro and Akita, Kazutoshi and Ukita, Norimichi},
      title     = {Efficient Burst Super-Resolution with One-step Diffusion},
      booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) Workshops},
      month     = {June},
      year      = {2025},
      pages     = {864-873}
  }
image: ''
featured: true
draft: false
---

<!--
Verified on 2026-12-29 against CVF Open Access, arXiv:2507.13607 and the NTIRE 2025 site.
The "1.6%" figure is quoted from the paper's abstract.
Pages: 864-873 is the CVF proceedings pagination (printed on the CVF PDF, which this entry links to).
IEEE Xplore paginates the same paper as 855-864 (DOI 10.1109/CVPRW67362.2025.00090). Both are correct
for their edition; cite the one that matches the version you reference.
No thumbnail is set: the CVF PDF grants no reuse licence. The arXiv version is CC BY 4.0, so a
figure from it may be used with attribution (see docs/CONTENT_GUIDE.md → "Publication thumbnail").
-->
