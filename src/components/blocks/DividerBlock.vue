<script setup lang="ts">
import type { DividerBlock } from '../../types/page'

defineProps<{ block: DividerBlock }>()
</script>

<template>
  <div v-if="block.props.text" class="divider divider--labeled">
    <span class="divider__line" />
    <span class="divider__text">{{ block.props.text }}</span>
    <span class="divider__line" />
  </div>
  <hr v-else class="divider__rule" />
</template>

<style scoped>
.divider--labeled {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  margin: 8px 0;
}

.divider__line {
  flex: 1;
  height: 1px;
  background: var(--border);
}

.divider__text {
  font-size: 0.85rem;
  color: var(--text);
  white-space: nowrap;
}

.divider__rule {
  border: none;
  height: 1px;
  margin: 12px 0;
  background: var(--border);
}
</style>
