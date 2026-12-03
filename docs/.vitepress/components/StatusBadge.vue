<template>
  <span class="badge" :class="meta.class" :title="meta.description">
    <span class="badge-dot" :class="meta.dot"></span>
    {{ label || meta.label }}
  </span>
</template>

<script setup>
import { computed } from 'vue'
import { getStatusMeta } from '../data/subsystems.js'

const props = defineProps({
  status: { type: String, required: true },
  label: { type: String, default: '' }
})

const meta = computed(() => getStatusMeta(props.status))
</script>
