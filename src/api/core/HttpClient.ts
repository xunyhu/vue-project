import { HttpError } from './errors'
import type { HttpClientOptions, HttpMethod, HttpRequestConfig } from './types'

const DEFAULT_TIMEOUT_MS = 30_000

export class HttpClient {
  private readonly baseURL: string
  private readonly timeoutMs: number
  private readonly defaultHeaders: Record<string, string>

  constructor(options: HttpClientOptions) {
    this.baseURL = options.baseURL.replace(/\/+$/, '')
    this.timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS
    this.defaultHeaders = {
      Accept: 'application/json',
      ...options.defaultHeaders,
    }
  }

  get<T>(path: string, config?: HttpRequestConfig): Promise<T> {
    return this.request<T>('GET', path, undefined, config)
  }

  post<T>(path: string, body?: unknown, config?: HttpRequestConfig): Promise<T> {
    return this.request<T>('POST', path, body, config)
  }

  put<T>(path: string, body?: unknown, config?: HttpRequestConfig): Promise<T> {
    return this.request<T>('PUT', path, body, config)
  }

  patch<T>(path: string, body?: unknown, config?: HttpRequestConfig): Promise<T> {
    return this.request<T>('PATCH', path, body, config)
  }

  delete<T>(path: string, config?: HttpRequestConfig): Promise<T> {
    return this.request<T>('DELETE', path, undefined, config)
  }

  private buildUrl(path: string): string {
    if (/^https?:\/\//i.test(path)) {
      return path
    }
    const p = path.startsWith('/') ? path : `/${path}`
    if (this.baseURL === '') {
      return p
    }
    return `${this.baseURL}${p}`
  }

  private async request<T>(
    method: HttpMethod,
    path: string,
    body: unknown | undefined,
    config: HttpRequestConfig | undefined,
  ): Promise<T> {
    const url = this.buildUrl(path)
    const timeoutMs = config?.timeoutMs ?? this.timeoutMs
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeoutMs)

    const headers = new Headers(this.defaultHeaders)
    for (const [k, v] of Object.entries(config?.headers ?? {})) {
      if (v !== undefined) headers.set(k, v)
    }

    const init: RequestInit = {
      method,
      headers,
      signal: controller.signal,
    }

    if (body !== undefined && method !== 'GET') {
      headers.set('Content-Type', 'application/json')
      init.body = JSON.stringify(body)
    }

    try {
      let res: Response
      try {
        res = await fetch(url, init)
      } catch (e) {
        if (e instanceof DOMException && e.name === 'AbortError') {
          throw new HttpError(`请求超时（${timeoutMs}ms）`, 0, undefined, { cause: e })
        }
        throw new HttpError(e instanceof Error ? e.message : '网络异常', 0, undefined, {
          cause: e,
        })
      }

      const text = await res.text()
      let data: unknown = null
      if (text) {
        try {
          data = JSON.parse(text) as unknown
        } catch {
          throw new HttpError('响应不是合法 JSON', res.status, text.slice(0, 500))
        }
      }

      if (!res.ok) {
        const msg =
          typeof data === 'object' &&
          data !== null &&
          'message' in data &&
          typeof (data as { message: unknown }).message === 'string'
            ? (data as { message: string }).message
            : `请求失败 (${res.status})`
        throw new HttpError(msg, res.status, text.slice(0, 500))
      }

      return data as T
    } finally {
      clearTimeout(timer)
    }
  }
}
