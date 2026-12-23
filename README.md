# Snow7_ 个人作品集

个人主页与开源作品集站点，基于 Next.js 16 + Tailwind CSS v4 构建，支持纯静态导出与 GitHub Pages 自动部署。

- 在线地址：https://snow7-g.github.io
- 主要内容配置：`src/data/resume.tsx`

## 本地开发

```bash
npm install
npm run dev
```

## 静态构建

```bash
npm run build
```

构建产物输出至 `out/` 目录，包含 `.nojekyll` 以避免 GitHub Pages 忽略 `_next/` 静态资源。

## 部署到 GitHub Pages（`Snow7-G.github.io`）

1. 在 GitHub 上新建公开仓库 **`Snow7-G.github.io`**（无需勾选 README）。
2. 在本目录推送代码到 `main` 分支：
   ```bash
   git init -b main
   git add .
   git commit -m "feat: initial Snow7_ portfolio"
   git remote add origin https://github.com/Snow7-G/Snow7-G.github.io.git
   git push -u origin main
   ```
3. 打开仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
4. 等待 Actions 跑完后即可访问 **https://snow7-g.github.io**；之后每次 `git push` 都会自动重新构建发布。
