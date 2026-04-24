export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export interface HttpClientOptions {
  baseURL: string
  /** 单次请求默认超时（毫秒） */
  timeoutMs?: number
  defaultHeaders?: Record<string, string>
}

export interface HttpRequestConfig {
  timeoutMs?: number
  headers?: Record<string, string>
}
