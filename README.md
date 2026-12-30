# 群島｜香港青年社群

**The future is artificial. The connection is human.**  
*Independent Minds. Connected Possibilities.*

Qundao · Hong Kong Youth Community — 溫暖 3D 微縮群島大地圖 × 4 座高信噪比瑞士網格靜態預渲染子頁（Vite MPA + Three.js + `繁 / 简 / EN` 三語架構，預設 `zh-HK`）。

- 官方網站：<https://qundao.world/>
- 聯絡微信：`PoetCoderJun`
- 聯絡郵箱：<mailto:huzujun1024@gmail.com>

---

## 四島資訊架構 · 4-Island Architecture

本站採用 **3D Overworld 大地圖 + 4 座獨立靜態預渲染子頁（Multi-Page App）** 混合架構：

- `/` — 溫暖 3D 微縮群島大地圖（方案 H 篝火主島品牌徽章、塞爾達海圖準星、390ms 羅盤星環轉場與《曠野之息》式地標浮標）
- `/manifesto` — **01 宣言**：統一淺色畫布 × 非對稱兩欄公開信佈局（左側 sticky 方案 H 篝火群島徽章 + 右側 596px 品牌宣言、幾句簡單的約定與極簡頭像署名）
- `/field-notes` — **02 現場**：兩條真實活動主線（`實戰 Workshop` 與 `AI Night Club`）、無框 2+3 不對稱美術館影展拼版（`VOL.01`–`VOL.05`）與單場多圖左右暗房 Gallery Lightbox（附膠片縮略圖條與跨期切換）
- `/journal` — **03 手記**：Claude / Anthropic 編輯部風格三層架構（頭條特稿 + 3 列精裝卡含幾何 SVG 封面 + 編年歸檔）與全屏 680px 沉浸長文閱讀器
- `/connect` — **04 連結**：桌面一屏極簡聯絡方式（微信 `PoetCoderJun` 附實掃二維碼、活動日曆 QR 與郵箱 `huzujun1024@gmail.com`）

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

# 品牌與風控紅線零違規掃描（23 條規則，含去 Native 舊品牌名門禁）
npm run check:redlines

# 完整生產構建（預渲染 + 紅線門禁 + Vite MPA 打包）
npm run build

# 本地預覽生產產物
npm run preview
```
