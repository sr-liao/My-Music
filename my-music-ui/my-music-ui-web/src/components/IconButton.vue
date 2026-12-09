<script setup>
import PcIcon from './PcIcon.vue'
defineProps({
  icon: { type: String, required: true },
  label: { type: String, required: true },
  size: { type: Number, default: 20 },
  weight: { type: String, default: 'regular' },
  active: Boolean
})
</script>

<template>
  <button
    type="button"
    class="icon-button"
    :title="label"
    :aria-label="label"
    :data-active="active || undefined"
  >
    <PcIcon :name="icon" :size="size" :weight="weight" />
  </button>
</template>
