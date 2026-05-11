<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()

const tabs = [
  { name: 'home' as const, label: '首页', icon: 'home' },
  { name: 'category' as const, label: '分类', icon: 'category' },
  { name: 'discover' as const, label: '发现', icon: 'discover' },
  { name: 'cart' as const, label: '购物车', icon: 'cart' },
  { name: 'profile' as const, label: '我的', icon: 'profile' },
]

const activeName = computed(() => {
  const n = route.name as string | undefined
  if (n) return n
  const p = route.path
  if (p === '/' || p === '') return 'home'
  if (p.startsWith('/category')) return 'category'
  if (p.startsWith('/discover')) return 'discover'
  if (p.startsWith('/cart')) return 'cart'
  if (p.startsWith('/profile')) return 'profile'
  return undefined
})
</script>

<template>
  <div class="app-frame">
    <main class="app-frame__main">
      <RouterView />
    </main>
    <Teleport to="#global-tabbar">
      <nav class="app-tabbar" aria-label="主导航">
        <RouterLink
          v-for="tab in tabs"
          :key="tab.name"
          :to="{ name: tab.name }"
          class="app-tabbar__item"
          :class="{ 'app-tabbar__item--on': activeName === tab.name }"
          :aria-current="activeName === tab.name ? 'page' : undefined"
        >
          <span class="app-tabbar__ico" aria-hidden="true">
            <svg
              v-if="tab.icon === 'home'"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M3 9.5 12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V9.5z" />
            </svg>
            <svg
              v-else-if="tab.icon === 'category'"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            <svg
              v-else-if="tab.icon === 'discover'"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
            </svg>
            <svg
              v-else-if="tab.icon === 'cart'"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="9" cy="20" r="1" />
              <circle cx="17" cy="20" r="1" />
              <path d="M3 4h2l1 12h12l2-9H7" />
            </svg>
            <svg
              v-else
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M6 20v-1a6 6 0 0 1 12 0v1" />
            </svg>
          </span>
          <span class="app-tabbar__txt">{{ tab.label }}</span>
        </RouterLink>
      </nav>
    </Teleport>
  </div>
</template>

<style scoped>
.app-frame {
  box-sizing: border-box;
  width: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
}

.app-frame__main {
  flex: 1 1 0%;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding-bottom: calc(56px + env(safe-area-inset-bottom, 0px));
}
</style>
