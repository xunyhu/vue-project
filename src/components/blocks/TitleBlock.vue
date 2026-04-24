<script setup lang="ts">
import { computed } from 'vue'
import type { TitleBlock } from '../../types/page'

const props = defineProps<{ block: TitleBlock }>()

const tag = computed(() => {
  const lv = Math.min(6, Math.max(1, Math.round(props.block.props.level) || 5))
  return `h${lv}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
})

const alignClass = computed(() => {
  const a = props.block.props.align
  if (a === 'center' || a === 'right') return `title--${a}`
  return 'title--left'
})
</script>

<template>
  <component
    :is="tag"
    class="title"
    :class="alignClass"
  >
    {{ block.props.text }}
  </component>
</template>

<style scoped>
.title {
  margin: 0;
  font-family: var(--heading);
  font-weight: 600;
  color: var(--text-h);
  line-height: 1.25;
}

.title--left {
  text-align: left;
}

.title--center {
  text-align: center;
}

.title--right {
  text-align: right;
}

h1.title {
  font-size: 1.75rem;
}
h2.title {
  font-size: 1.5rem;
}
h3.title {
  font-size: 1.35rem;
}
h4.title {
  font-size: 1.2rem;
}
h5.title {
  font-size: 1.05rem;
}
h6.title {
  font-size: 1rem;
}
</style>
