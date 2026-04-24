<script setup lang="ts">
import { computed } from 'vue'
import type { GridBlock } from '../../types/page'

const props = defineProps<{ block: GridBlock }>()

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${props.block.props.columns}, minmax(0, 1fr))`,
}))
</script>

<template>
  <div class="grid" :style="gridStyle">
    <a
      v-for="(item, i) in block.props.items"
      :key="i"
      class="grid__item"
      :href="item.linkUrl || undefined"
    >
      <span class="grid__title">{{ item.title }}</span>
    </a>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  gap: 10px;
  width: 100%;
}

.grid__item {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 10px 12px;
  text-align: center;
  text-decoration: none;
  color: var(--text-h);
  font-size: 0.92rem;
  font-weight: 500;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--social-bg);
  transition: box-shadow 0.2s;
}

.grid__item:hover {
  box-shadow: var(--shadow);
}
</style>
