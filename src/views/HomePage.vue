<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import PageRenderer from '../components/PageRenderer.vue'
import { usePageStore } from '../stores/pageStore.ts'
import { resolvePageId } from '../utils/resolvePageId.ts'

const pageStore = usePageStore()
const { page, error, loading } = storeToRefs(pageStore)

onMounted(() => {
  void pageStore.fetchById(resolvePageId())
})
</script>

<template>
  <div class="decor-page">
    <header v-if="page" class="decor-page__header">
      <h1 class="decor-page__title">{{ page.name }}</h1>
      <p v-if="page.description" class="decor-page__desc">{{ page.description }}</p>
      <p class="decor-page__meta">
        <span>{{ page.status }}</span>
        <span v-if="page.publishedAt" class="decor-page__dot">·</span>
        <span v-if="page.publishedAt">schema v{{ page.schemaVersion }}</span>
      </p>
    </header>

    <p v-if="loading" class="decor-page__loading">加载中…</p>

    <p v-else-if="error" class="decor-page__error" role="alert">{{ error }}</p>

    <main v-if="page && !loading" class="decor-page__main">
      <PageRenderer />
    </main>
  </div>
</template>

<style scoped>
.decor-page {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 28px 20px 48px;
  box-sizing: border-box;
  text-align: left;
}

.decor-page__header {
  margin-bottom: 28px;
}

.decor-page__title {
  font-size: 1.5rem;
  margin: 0 0 8px;
  color: var(--text-h);
}

.decor-page__desc {
  margin: 0 0 10px;
  color: var(--text);
  line-height: 1.5;
}

.decor-page__meta {
  margin: 0;
  font-size: 0.85rem;
  color: var(--text);
  opacity: 0.9;
}

.decor-page__dot {
  margin: 0 6px;
}

.decor-page__loading {
  margin: 0 0 16px;
  color: var(--text);
}

.decor-page__error {
  color: #c00;
  margin: 0 0 16px;
}

.decor-page__main {
  width: 100%;
}

@media (prefers-color-scheme: dark) {
  .decor-page__error {
    color: #f87171;
  }
}
</style>
