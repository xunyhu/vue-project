<script setup lang="ts">
import type { ImageBlock } from '../../types/page'

defineProps<{ block: ImageBlock }>()
</script>

<template>
  <component
    :is="block.props.linkUrl ? 'a' : 'div'"
    class="image-block"
    :href="block.props.linkUrl || undefined"
  >
    <div
      class="image-block__frame"
      :style="{
        aspectRatio: String(block.props.aspectRatio),
        borderRadius: `${block.props.borderRadius}px`,
      }"
    >
      <img
        class="image-block__img"
        :src="block.props.imageUrl"
        alt=""
        loading="lazy"
      />
    </div>
  </component>
</template>

<style scoped>
.image-block {
  display: block;
  text-decoration: none;
  color: inherit;
  width: 100%;
}

.image-block__frame {
  overflow: hidden;
  background: var(--border);
}

.image-block__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
