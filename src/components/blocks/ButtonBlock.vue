<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonBlock } from '../../types/page'

const props = defineProps<{ block: ButtonBlock }>()

const btnClass = computed(() => {
  const v = props.block.props.variant
  if (v === 'secondary') return 'btn--secondary'
  if (v === 'outline') return 'btn--outline'
  return 'btn--primary'
})
</script>

<template>
  <div class="btn-wrap">
    <component
      :is="block.props.linkUrl ? 'a' : 'button'"
      type="button"
      class="btn"
      :class="btnClass"
      :href="block.props.linkUrl || undefined"
    >
      {{ block.props.text }}
    </component>
  </div>
</template>

<style scoped>
.btn-wrap {
  text-align: center;
  width: 100%;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  font: inherit;
  font-weight: 600;
  border-radius: 8px;
  border: 2px solid transparent;
  cursor: pointer;
  text-decoration: none;
  transition:
    background 0.2s,
    color 0.2s,
    border-color 0.2s;
}

.btn--primary {
  background: var(--accent);
  color: #fff;
}

.btn--primary:hover {
  filter: brightness(1.08);
}

.btn--secondary {
  background: var(--code-bg);
  color: var(--text-h);
  border-color: var(--border);
}

.btn--outline {
  background: transparent;
  color: var(--accent);
  border-color: var(--accent-border);
}
</style>
