<script setup lang="ts">
defineProps<{ blockType: string }>()
</script>

<template>
  <div class="unknown">
    未实现的区块类型：{{ blockType }}
  </div>
</template>

<style scoped>
.unknown {
  padding: 12px;
  text-align: left;
  font-size: 0.85rem;
  color: var(--text);
  border: 1px dashed var(--accent-border);
  border-radius: 8px;
  background: var(--accent-bg);
}
</style>
