const DEV_DEFAULT = 'http://localhost:3001'
const PROD_DEFAULT = 'https://api.xunyihu.com'

/**
 * API 根地址（不含末尾 /）。
 * - 优先读 `VITE_API_BASE_URL`（由 `.env.development` / `.env.production` 注入）。
 * - 未配置时：开发默认本地 3001，生产默认 `https://api.xunyihu.com`。
 */
export function resolveApiBaseUrl(): string {
  const raw = import.meta.env.VITE_API_BASE_URL
  if (typeof raw === 'string' && raw.trim() !== '') {
    return raw.replace(/\/+$/, '')
  }
  if (import.meta.env.DEV) {
    return DEV_DEFAULT
  }
  return PROD_DEFAULT
}
