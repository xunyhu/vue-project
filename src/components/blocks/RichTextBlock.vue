<script setup lang="ts">
import type { RichTextBlock } from '../../types/page'

defineProps<{ block: RichTextBlock }>()
</script>

<template>
  <div class="rich-text">{{ block.props.content }}</div>
</template>

<style scoped>
.rich-text {
  text-align: left;
  white-space: pre-line;
  line-height: 1.6;
  color: var(--text);
}
</style>
