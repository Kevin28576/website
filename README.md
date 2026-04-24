# AboutMe Portfolio

這是一個使用 Astro + Tailwind CSS 建置的個人作品集網站，支援中英文路由與內容管理。

## Tech Stack

- Astro 6
- Tailwind CSS 4
- TypeScript
- Astro Content Collections

## Features

- 多語系路由（`/` 與 `/zh`）
- 作品內容以 Markdown 管理（`src/content/*.md`）
- 響應式版面與元件化架構
- SEO 基礎設定與 Sitemap
- 全站 scroll reveal 動畫（含 reduced motion 支援）

## Getting Started

```bash
npm install
npm run dev
```

開發站會在 `http://localhost:4321`。

## Scripts

- `npm run dev`：啟動開發伺服器
- `npm run build`：產生正式版到 `dist/`
- `npm run preview`：預覽 build 結果
- `npm run astro -- --help`：查看 Astro CLI 指令

## Project Structure

```text
.
|-- public/
|-- src/
|   |-- assets/
|   |-- components/
|   |   |-- elements/
|   |   |-- global/
|   |   |-- pages/
|   |   `-- sections/
|   |-- content/
|   |   |-- images/
|   |   `-- *.md
|   |-- i18n/
|   |-- layouts/
|   |-- pages/
|   `-- styles/
|-- astro.config.mjs
|-- package.json
`-- tsconfig.json
```

## Content Editing

- 新增作品：在 `src/content/` 新增對應 `.md`
- 作品圖片：放在 `src/content/images/<slug>/`
- 更新文案：修改 `src/i18n/locales/en.json` 與 `src/i18n/locales/zh.json`

## Deployment

1. `npm run build`
2. 將 `dist/` 部署到靜態主機（Cloudflare Pages / Netlify / Vercel / GitHub Pages）
