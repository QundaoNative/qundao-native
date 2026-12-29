# 群岛 Native｜香港青年社群

**Independent Minds. Connected Possibilities.**

Qundao Native · Hong Kong Youth Community — 温暖 3D 微缩群岛大地图 × 5 座静态预渲染专业子页（Vite MPA + Three.js + 双语数据底座）。

- 官网主页：<https://qundao.world/>
- 开源组织：<https://github.com/QundaoNative>

---

## 架构概览 · Architecture

本站采用 **3D Overworld 大地图 + 5 座独立静态预渲染子页（Multi-Page App）** 混合架构：

- `/` — 温暖微缩 3D 群岛大地图（开船探索、5 座岛屿关卡入口与极速虹膜转场）
- `/manifesto` — **01 主岛 · 品牌宣言**：核心宣言、4 格实时数据信号、三张核心气质与共创节点
- `/field-notes` — **02 手记岛 · 活动档案**：Vol.01–Vol.05 铜锣湾真实手记、分类筛选、现场实拍 Lightbox 与 Vol.04 三级隐私脱敏实践者档案
- `/programs` — **03 工坊岛 · 双轨玩法**：Track A AI 实战线（开放麦 Open Mic / 实战工作坊 Workshop / 项目快闪 / World Café 轮桌）× Track B 留白夜谈筹备线（Coffee Chat / 小饭局 / After Party）与零基础 FAQ
- `/open-source` — **04 开源岛 · 作品矩阵**：QundaoNative GitHub Pinned Top 6 公开仓库矩阵
- `/join` — **05 灯塔岛 · 加入与合作**：三层温和转化入口（来现场玩含 `?ref=` 归因透传 / 带作品上台含隐私级别选择 / 高校科学园空间与品牌合作）

5 座子页由 `scripts/generate-static-pages.mjs` 在构建前预渲染完整语义化 HTML，独立入口 `src/subpage-entry.js` **零 Three.js 依赖**，支持直达秒开、SEO 与中英双语实时切换。

## 本地开发 · Local Development

```bash
npm install
npm run generate:pages
npm run dev
```

## 质量检查与生产构建 · Quality Gate & Build

```bash
# 生成 5 座静态预渲染子页
npm run generate:pages

# 品牌与风控红线词零违规校验
npm run check:redlines

# 完整生产构建（预渲染 + 红线校验 + Vite MPA 打包）
npm run build

# 本地预览生产产物
npm run preview
```
