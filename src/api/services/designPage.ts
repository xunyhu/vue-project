import { http } from '../client'
import type { ApiPageResponse } from '@/types/page'

/**
 * 装修设计页相关接口
 */
export const designPageApi = {
  /**
   * 根据页面 id 拉取装修配置（B 端 schema）
   */
  getById(pageId: string) {
    const id = encodeURIComponent(pageId)
    return http.get<ApiPageResponse>(`/api/design/pages/${id}`)
  },
} as const
