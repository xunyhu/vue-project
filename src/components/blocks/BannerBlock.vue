<script setup lang="ts">
import type { BannerBlock } from '../../types/page'

defineProps<{ block: BannerBlock }>()
</script>

<template>
  <div class="banner">
    <div
      class="banner__track"
      :style="{
        borderRadius: `${block.props.borderRadius}px`,
      }"
    >
      <a
        v-for="(item, i) in block.props.items"
        :key="i"
        class="banner__slide"
        :href="item.linkUrl || undefined"
        :style="{
          flex: `0 0 100%`,
          aspectRatio: String(block.props.aspectRatio),
          borderRadius: `${block.props.borderRadius}px`,
        }"
      >
        <img
          class="banner__img"
          :src="item.imageUrl"
          alt=""
          loading="lazy"
        />
      </a>
    </div>
  </div>
</template>

<style scoped>
.banner {
  width: 100%;
  overflow: hidden;
}

.banner__track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.banner__track::-webkit-scrollbar {
  display: none;
}

.banner__slide {
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: block;
  overflow: hidden;
  background: var(--border);
}

.banner__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  vertical-align: middle;
}
</style>
