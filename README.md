# 群島 Native｜香港青年社群

**The future is artificial. The connection is human.**  
*Independent Minds. Connected Possibilities.*

Qundao Native · Hong Kong Youth Community — 溫暖 3D 微縮群島大地圖 × 4 座高信噪比瑞士網格靜態預渲染子頁（Vite MPA + Three.js + `繁 / 简 / EN` 三語架構，預設 `zh-HK`）。

- 官方網站：<https://qundao.world/>
- 開源組織：<https://github.com/QundaoNative>
- 聯絡郵箱：<mailto:huzujun1024@gmail.com>

---

## 四島資訊架構 · 4-Island Architecture

本站採用 **3D Overworld 大地圖 + 4 座獨立靜態預渲染子頁（Multi-Page App）** 混合架構：

- `/` — 溫暖 3D 微縮群島大地圖（開船漫遊、4 座島嶼入口與極速切入轉場）
- `/manifesto` — **01 宣言**：首屏雙欄鎖定繁/簡/EN 品牌宣言與核心指標、緊湊雙欄「我們是什麼 / 不是什麼」、主理人與共創者、三格核心原則
- `/field-notes` — **02 現場**：兩條真實活動主線（`AI Night Club` 與 `實戰 Workshop`）、高密度 3 列 Gallery 圖庫（`VOL.01`–`VOL.05` 全量本地實拍）與鍵盤詳情 Lightbox
- `/journal` — **03 手記**：Anthropic / Claude 編輯部風格單行高密度文章列表、數據驅動 `src/data/journalData.js`、`ISSUE 00` 創刊號編者按與沉浸式長文閱讀器
- `/connect` — **04 連結**：桌面一屏極簡聯絡方式（微信 `QundaoNative` 含 `?ref=` 歸因與郵箱 `huzujun1024@gmail.com`）與 4 格官方二維碼入口（微信 / 小紅書 / 抖音 / 活動日曆）

4 座子頁由 `scripts/generate-static-pages.mjs` 在構建前預渲染完整語義化繁體 HTML（`lang="zh-HK"`），獨立入口 `src/subpage-entry.js` **零 Three.js 依賴**，支援直達秒開、完整 SEO 與即時 `繁 | 简 | EN` 三語切換。

## 本地開發與構建 · Development & Build

```bash
npm install
npm run generate:pages
npm run dev
```

## 品質門禁與生產構建 · Quality Gate

```bash
# 預渲染 4 座獨立靜態子頁（預設 zh-HK）
npm run generate:pages

# 品牌與風控紅線零違規掃描（21 條規則，放行 AI Night Club）
npm run check:redlines

# 完整生產構建（預渲染 + 紅線門禁 + Vite MPA 打包）
npm run build

# 本地預覽生產產物
npm run preview
```
