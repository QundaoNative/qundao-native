# 群島 Native｜香港青年社群

**The future is artificial. The connection is human.**  
*Independent Minds. Connected Possibilities.*

Qundao Native · Hong Kong Youth Community — 溫暖 3D 微縮群島大地圖 × 5 座高對比理性機構風靜態預渲染子頁（Vite MPA + Three.js + `繁 / 简 / EN` 三語架構，預設 `zh-HK`）。

- 官方網站：<https://qundao.world/>
- 開源組織：<https://github.com/QundaoNative>
- 聯絡郵箱：<mailto:huzujun1024@gmail.com>

---

## 五島資訊架構 · 5-Island Architecture

本站採用 **3D Overworld 大地圖 + 5 座獨立靜態預渲染子頁（Multi-Page App）** 混合架構：

- `/` — 溫暖 3D 微縮群島大地圖（開船漫遊、5 座島嶼入口與極速切入轉場）
- `/manifesto` — **01 主島 · 品牌宣言**：鎖定繁/簡/EN 品牌宣言、量化座標條、「我們是什麼 / 不是什麼」瑞士雙欄、3 張可展開核心氣質卡與主理人檔案
- `/field-notes` — **02 現場 · 活動與場域**：4 種標準現場形式（`MIC` / `LAB` / `NIGHT` / `TABLE`）、透明公約與 2 小時 SOP、`FN-05`–`FN-01` 活動影展檔案、單場深度檔案彈窗與 Vol.04 暗房三級隱私脫敏案例庫
- `/journal` — **03 手記 · 深度圖文頻道**：獨立 `src/data/journalData.js` 數據源、封面特稿、`ISSUE 00` 創刊號編者按、4 欄目篩選與雜誌級圖文閱讀器
- `/ecosystem` — **04 生態 · 共振生態網絡**：`No Logo Without a Story` 四類共建佔位卡、`COMING SOON · 群島 AI 共振匹配` 內測預告與 `QundaoNative` GitHub 開源入口
- `/connect` — **05 連結 · 官方入口與合作**：小紅書 / 抖音 / 活動日曆 3 格官方入口、微信（`QundaoNative`，含 `?ref=` 歸因透傳）與正式對外郵箱（`huzujun1024@gmail.com`）

5 座子頁由 `scripts/generate-static-pages.mjs` 在構建前預渲染完整語義化繁體 HTML（`lang="zh-HK"`），獨立入口 `src/subpage-entry.js` **零 Three.js 依賴**，支援直達秒開、完整 SEO 與即時 `繁 | 简 | EN` 三語切換。

## 本地開發與構建 · Development & Build

```bash
npm install
npm run generate:pages
npm run dev
```

## 品質門禁與生產構建 · Quality Gate

```bash
# 預渲染 5 座獨立靜態子頁（預設 zh-HK）
npm run generate:pages

# 品牌與風控紅線零違規掃描（22 條規則）
npm run check:redlines

# 完整生產構建（預渲染 + 紅線門禁 + Vite MPA 打包）
npm run build

# 本地預覽生產產物
npm run preview
```
