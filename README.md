# Xueyuan Yang - Research Portfolio

杨雪元（Xueyuan Yang）的中英双语科研主页，研究方向包括人体运动捕捉与三维重建、具身机器人、人机交互。静态 HTML/CSS/JavaScript，无需构建工具。

## 本地预览

直接双击 `index.html`，或在当前目录执行：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 免费部署到 GitHub Pages

1. 在 GitHub 新建仓库：
   - 方案 A：`<你的用户名>.github.io`（推荐，自动作为主页域名）
   - 方案 B：任意仓库名（例如 `research-portfolio`）
2. 上传 `index.html`、`styles.css`、`script.js` 和 `assets/`。页面不依赖本地简历或论文 PDF。
3. 打开仓库 `Settings -> Pages`：
   - `Build and deployment` 选择 `Deploy from a branch`
   - Branch 选择 `main`，Folder 选择 `/ (root)`
4. 保存后等待 1-3 分钟，GitHub 会生成访问链接：
   - 方案 A：`https://<你的用户名>.github.io/`
   - 方案 B：`https://<你的用户名>.github.io/<仓库名>/`

## 内容更新建议

- 发表新论文：在 `script.js` 的 `publications` 数组里新增一项。
- Teaser 图：把图片放到 `assets/teasers/`，并在对应论文里设置 `teaser.src`（如 `assets/teasers/aaai.jpg`）。
- 更新视觉风格：改 `styles.css` 里的 `:root` 颜色变量即可。
- 修改邮箱或导航：改 `index.html` 中对应链接。
- 更新研究方向：同步修改 `index.html` 的静态简介与 `script.js` 的 `translations`，包括网页标题与描述。
- 每篇论文保留唯一 `id`、原始作者顺序、中英文 `summary` / `abstract`、发表类型及来源链接。`authorsPreview` 仅用于长作者列表，完整名单仍存入 `authors`。
- 论文摘要和长作者列表使用原生 `details`，支持键盘操作；切换语言时保留展开状态。无 JavaScript 时仍展示研究简介与论文链接。
- 页面使用压缩的 WebP 论文图，保留原图以便更新。图像以 `contain` 展示，避免裁切。

## 文献核验与图片来源

2026-11-04 核验：

- AAAI 2024：[论文记录](https://arxiv.org/abs/2401.05412)，[会议展示](https://underline.io/lecture/92018-spatial-related-sensors-matters-3d-human-motion-reconstruction-assisted-with-textual-semantics)。
- S³IT：[arXiv 2512.19992](https://arxiv.org/abs/2512.19992)，标注为预印本。
- TongSIM：[arXiv 2512.20206](https://arxiv.org/abs/2512.20206)，完整作者共 27 人，Xueyuan Yang 为第 13 作者；页面缩略名单通过省略号保留次序，可展开全文。
- IEEE VRW 2026：[官方 Poster 列表](https://ieeevr.org/2026/program/posters/)，[DOI](https://doi.org/10.1109/VRW70859.2026.00248)。已于 2026 年正式发表，不再标注待出版。简介不保留本次无法从公开摘要独立核验的样本量与 p 值。
- Symmetry 2022：[Interactive Image Segmentation Based on Feature-Aware Attention](https://doi.org/10.3390/sym14112396)，作者为 Jinsheng Sun, Xiaojuan Ban, Bing Han, Xueyuan Yang, Chao Yao；Xueyuan Yang 为第 4 作者。

`assets/teasers/symmetry2022.webp` 来自 Sun et al., *Symmetry* 2022, 14(11), 2396, Figure 4（不同模型的分割结果对比）。[官方原图](https://mdpi-res.com/d_attachment/symmetry/symmetry-14-02396/article_deploy/html/images/symmetry-14-02396-g004.png)，[原文及许可声明](https://www.mdpi.com/2073-8994/14/11/2396)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本页仅缩放并压缩格式，图中内容保持完整，署名见论文卡片。
