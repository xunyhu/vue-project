/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * API 根地址（无末尾 `/`）。
   * 默认由 `.env.development` / `.env.production` 配置，见 `src/api/core/env.ts`。
   */
  readonly VITE_API_BASE_URL?: string
}

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}
