/** 无 URL 参数时的默认装修页 id（可先写死，与线上一致） */
export const DEFAULT_DESIGN_PAGE_ID =
  'f473a0e9-f6f0-4ec5-ab9c-9b3ff42fdc10'

/**
 * 解析当前页面要请求的 pageId：
 * 1. 查询参数 `?pageId=...`
 * 2. 路径 `/pages/{id}`（任意前缀路径均可）
 * 3. Hash 路由 `#/pages/{id}` 或 `#.../pages/{id}`
 * 4. 以上都没有则用 {@link DEFAULT_DESIGN_PAGE_ID}
 */
export function resolvePageId(): string {
  const fromQuery = new URLSearchParams(window.location.search).get('pageId')
  if (fromQuery?.trim()) return fromQuery.trim()

  const pathMatch = window.location.pathname.match(/\/pages\/([^/]+)/)
  if (pathMatch?.[1]) return decodeURIComponent(pathMatch[1])

  const hash = window.location.hash
  const hashMatch = hash.match(/\/pages\/([^/?#]+)/)
  if (hashMatch?.[1]) return decodeURIComponent(hashMatch[1])

  return DEFAULT_DESIGN_PAGE_ID
}
