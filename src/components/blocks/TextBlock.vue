<script setup lang="ts">
import type { TextBlock } from '../../types/page'

defineProps<{ block: TextBlock }>()
</script>

<template>
  <p class="text-block">{{ block.props.text }}</p>
</template>

<style scoped>
.text-block {
  margin: 0;
  text-align: left;
  line-height: 1.6;
  color: var(--text);
}
</style>
