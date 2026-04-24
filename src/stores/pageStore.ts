import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { designPageApi } from '../api'
import type { ApiPageResponse, PagePayload, SchemaBlock } from '../types/page'

const usePageStoreDefinition = defineStore('page', () => {
  const page = ref<PagePayload | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const blocks = computed<SchemaBlock[]>(() => page.value?.schema?.blocks ?? [])

  function setPage(payload: PagePayload) {
    page.value = payload
    error.value = null
  }

  /** 对接 B 端完整响应：`{ code, message, data }` */
  function setFromApiResponse(res: ApiPageResponse) {
    if (res.code !== 200) {
      error.value = res.message ?? '请求失败'
      return
    }
    page.value = res.data
    error.value = null
  }

  async function fetchById(pageId: string) {
    loading.value = true
    error.value = null
    page.value = null
    try {
      const res = await designPageApi.getById(pageId)
      setFromApiResponse(res)
    } catch (e) {
      error.value = e instanceof Error ? e.message : '网络错误'
    } finally {
      loading.value = false
    }
  }

  function reset() {
    page.value = null
    loading.value = false
    error.value = null
  }

  return {
    page,
    loading,
    error,
    blocks,
    setPage,
    setFromApiResponse,
    fetchById,
    reset,
  }
})

export function usePageStore() {
  return usePageStoreDefinition()
}
