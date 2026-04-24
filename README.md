# 装修页 C 端（Vue 3）

根据 B 端配置的 **页面 schema**（`blocks` 数组）拉取接口并渲染可滚动落地页：轮播、商品列表占位、标题、图片、按钮、分割线、富文本、宫格、纯文本等。

## 技术栈

- [Vue 3](https://vuejs.org/)（`<script setup>` + Composition API）
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Pinia](https://pinia.vuejs.org/)（页面数据与加载状态）

## 环境要求

- Node.js（建议当前 LTS）
- npm（或 pnpm / yarn）

## 快速开始

```bash
npm install
npm run dev
```

浏览器访问终端里给出的本地地址（一般为 `http://localhost:5173`）。

```bash
npm run build   # 类型检查 + 生产构建，输出 dist/
npm run preview # 本地预览构建结果
```

## 环境变量

通过 `VITE_API_BASE_URL` 区分接口根地址（**不要**带末尾 `/`）。仓库已提供：

| 文件 | 说明 |
|------|------|
| `.env.development` | 开发默认 `http://localhost:3001` |
| `.env.production` | 生产默认 `https://api.xunyihu.com` |

个人覆盖可建 `.env.development.local` / `.env.production.local`（已被 `.gitignore` 忽略）。

未设置变量时，逻辑见 [`src/api/core/env.ts`](src/api/core/env.ts)：开发与生产仍有上述默认地址。

**跨域**：开发时若前端与接口不同源，需在接口服务配置 CORS，或自行改为同源反向代理。

## 页面 ID（`pageId`）

接口：`GET {VITE_API_BASE_URL}/api/design/pages/{pageId}`

当前会从 URL 解析 `pageId`（[`src/utils/resolvePageId.ts`](src/utils/resolvePageId.ts)），优先级：

1. 查询参数：`?pageId=...`
2. 路径：`/pages/{id}`（路径中任意一段匹配即可）
3. Hash：`#/pages/{id}` 等形式中的 `/pages/{id}`
4. 以上都没有时使用代码内默认 ID（与线上一致的可写死值）

## 项目结构（摘要）

```text
src/
  api/              # HTTP 客户端（core）+ 按业务划分的 services
  components/       # PageRenderer、各 block 展示组件
  stores/           # Pinia（如 pageStore）
  types/            # 页面与 schema 类型
  utils/            # resolvePageId 等
  App.vue           # 壳：请求页数据、错误与 loading
```

## 相关文档

- [Vue 3 文档](https://vuejs.org/)
- [Vite 环境变量与模式](https://vite.dev/guide/env-and-mode.html)
