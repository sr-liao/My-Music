<script setup>
import { computed } from 'vue'
import icons from '../assets/prototype-icons.json'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 20 },
  weight: { type: String, default: 'regular' }
})
const body = computed(() => icons[`${props.name}:${props.weight}`] ?? icons[props.name] ?? '')
</script>

<template>
  <svg
    v-if="name === 'Install'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path
      d="M7 5H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M12 18v3m-4 0h8"
    />
    <path d="M12 3v10m-3.5-3.5L12 13l3.5-3.5" />
  </svg>
  <svg
    v-else
    :width="size"
    :height="size"
    viewBox="0 0 256 256"
    fill="currentColor"
    aria-hidden="true"
    v-html="body"
  ></svg>
</template>
