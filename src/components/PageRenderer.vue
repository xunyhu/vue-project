<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { computed, markRaw, shallowRef } from 'vue'
import { usePageStore } from '../stores/pageStore.ts'
import type { SchemaBlock } from '../types/page'
import BannerBlock from './blocks/BannerBlock.vue'
import ButtonBlock from './blocks/ButtonBlock.vue'
import DividerBlock from './blocks/DividerBlock.vue'
import GridBlock from './blocks/GridBlock.vue'
import ImageBlock from './blocks/ImageBlock.vue'
import ProductListBlock from './blocks/ProductListBlock.vue'
import RichTextBlock from './blocks/RichTextBlock.vue'
import TextBlock from './blocks/TextBlock.vue'
import TitleBlock from './blocks/TitleBlock.vue'
import UnknownBlock from './blocks/UnknownBlock.vue'

const registry = shallowRef({
  banner: markRaw(BannerBlock),
  productList: markRaw(ProductListBlock),
  title: markRaw(TitleBlock),
  image: markRaw(ImageBlock),
  button: markRaw(ButtonBlock),
  divider: markRaw(DividerBlock),
  richText: markRaw(RichTextBlock),
  grid: markRaw(GridBlock),
  text: markRaw(TextBlock),
} as const)

type RegistryKey = keyof typeof registry.value

const pageStore = usePageStore()
const { blocks } = storeToRefs(pageStore)

function resolve(block: SchemaBlock) {
  const key = block.type as RegistryKey
  const comp = registry.value[key]
  return comp ?? null
}

const items = computed(() =>
  blocks.value.map((block) => ({
    block,
    comp: resolve(block),
  })),
)

function dynBind(b: SchemaBlock) {
  return { block: b, class: 'page-renderer__block' } as any
}
</script>

<template>
  <div class="page-renderer">
    <template v-for="{ block, comp } in items" :key="block.id">
      <component :is="comp" v-if="comp" v-bind="dynBind(block)" />
      <UnknownBlock v-else :block-type="block.type" />
    </template>
  </div>
</template>

<style scoped>
.page-renderer {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  text-align: left;
}

.page-renderer__block {
  width: 100%;
}
</style>
