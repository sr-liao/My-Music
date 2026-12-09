<script setup>
import IconButton from './IconButton.vue'
import { clock } from '../utils/preview-library.js'

defineProps({
  song: { type: Object, required: true },
  position: { type: Number, required: true },
  playing: Boolean,
  mode: String,
  loopLabel: String
})
defineEmits(['cycle', 'skip', 'toggle', 'seek'])
</script>

<template>
  <div class="deck">
    <div class="transport">
      <IconButton
        :icon="mode === 'one' ? 'RepeatOnce' : 'Repeat'"
        :label="loopLabel + '，点击切换'"
        :active="mode === 'one'"
        :size="17"
        @click="$emit('cycle')"
      />
      <IconButton
        icon="SkipBack"
        label="上一首"
        weight="fill"
        :size="19"
        @click="$emit('skip', -1)"
      />
      <IconButton
        :icon="playing ? 'Pause' : 'Play'"
        :label="playing ? '暂停' : '播放'"
        weight="fill"
        class="accent-play"
        :size="19"
        @click="$emit('toggle')"
      />
      <IconButton
        icon="SkipForward"
        label="下一首"
        weight="fill"
        :size="19"
        @click="$emit('skip', 1)"
      />
      <span class="deck-balance" aria-hidden="true" />
    </div>
    <div class="timeline">
      <time>{{ clock(position) }}</time>
      <input
        class="slider"
        type="range"
        aria-label="播放进度"
        min="0"
        :max="song.seconds"
        :value="position"
        :style="{ '--progress': (100 * position) / song.seconds + '%' }"
        @input="$emit('seek', $event.target.value)"
      />
      <time>{{ clock(song.seconds) }}</time>
    </div>
  </div>
</template>
