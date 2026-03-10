# Xueyuan Yang - Research Portfolio

这是一个用于求职的 GitHub 个人主页（静态站点），重点展示论文与研究成果，作为简历补充材料。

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
2. 上传当前目录全部文件（包括 `index.html`、`styles.css`、`script.js`、`resume.pdf`、`VR_P1179.pdf`）。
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
- 修改邮箱或按钮：改 `index.html` 顶部 `top-email` 和 `.hero-actions` 对应链接。
