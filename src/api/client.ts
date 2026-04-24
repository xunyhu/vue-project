import { HttpClient } from './core/HttpClient'
import { resolveApiBaseUrl } from './core/env'

/**
 * 全局 HTTP 客户端（可按模块再拆实例，当前单例即可）
 */
export const http = new HttpClient({
  baseURL: resolveApiBaseUrl(),
  timeoutMs: 30_000,
})
