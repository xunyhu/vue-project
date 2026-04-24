<script setup lang="ts">
import { computed } from 'vue'
import type { ProductListBlock } from '../../types/page'

const props = defineProps<{ block: ProductListBlock }>()

/** 无商品接口时用占位数据，列数与 schema 一致 */
const placeholders = computed(() => {
  const n = Math.max(2, props.block.props.columns * 2)
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    title: `示例商品 ${i + 1}`,
    image: `https://picsum.photos/400/400?random=${100 + i}`,
    price: 99 + i * 10,
  }))
})

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${props.block.props.columns}, minmax(0, 1fr))`,
}))
</script>

<template>
  <div class="product-list" :style="gridStyle">
    <a
      v-for="p in placeholders"
      :key="p.id"
      class="product-card"
      href="#"
      @click.prevent
    >
      <div class="product-card__img-wrap">
        <img class="product-card__img" :src="p.image" :alt="p.title" loading="lazy" />
      </div>
      <div class="product-card__body">
        <div class="product-card__title">{{ p.title }}</div>
        <div v-if="block.props.showPrice" class="product-card__price">
          ¥{{ p.price.toFixed(2) }}
        </div>
      </div>
    </a>
  </div>
</template>

<style scoped>
.product-list {
  display: grid;
  gap: 12px;
  width: 100%;
}

.product-card {
  text-align: left;
  text-decoration: none;
  color: inherit;
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  background: var(--bg);
  box-shadow: var(--shadow);
  transition: transform 0.15s ease;
}

.product-card:hover {
  transform: translateY(-2px);
}

.product-card__img-wrap {
  aspect-ratio: 1;
  background: var(--code-bg);
}

.product-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.product-card__body {
  padding: 10px 12px 12px;
}

.product-card__title {
  font-size: 0.95rem;
  color: var(--text-h);
  line-height: 1.3;
}

.product-card__price {
  margin-top: 6px;
  font-weight: 600;
  color: var(--accent);
  font-size: 0.9rem;
}
</style>
