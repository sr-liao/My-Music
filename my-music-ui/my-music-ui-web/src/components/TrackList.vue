<script setup>
import IconButton from './IconButton.vue'
import PcIcon from './PcIcon.vue'
import { clock } from '../utils/preview-library.js'

defineProps({
  songs: { type: Array, required: true },
  current: String,
  favorites: { type: Array, required: true },
  compact: Boolean,
  rank: Boolean,
  playlist: Boolean,
  playing: Boolean
})
defineEmits(['play', 'favorite', 'menu', 'move'])
</script>

<template>
  <div v-if="!songs.length" class="empty">
    <PcIcon name="MusicNotes" :size="29" /><strong>这里还没有歌曲</strong
    ><p>找一首喜欢的歌，随时回来听。</p>
  </div>
  <div v-else class="track-table" :class="{ 'track-compact': compact }" aria-label="歌曲列表">
    <div v-if="!compact" class="track-labels"
      ><span>{{ rank ? '排名' : '#' }}</span
      ><span>歌曲</span><span>专辑</span><span>时长</span><span
    /></div>
    <div
      v-for="(song, index) in songs"
      :key="song.id"
      class="track-row"
      :data-current="current === song.id || undefined"
    >
      <span v-if="!compact" class="track-number">
        <PcIcon v-if="current === song.id && playing" name="MusicNotes" :size="16" />
        <template v-else>{{ String(index + 1).padStart(2, '0') }}</template>
      </span>
      <button
        type="button"
        class="track-main"
        :aria-label="'播放 ' + song.title"
        @click="$emit('play', song)"
      >
        <span class="row-cover"
          ><img :src="song.cover" alt="" /><span
            ><PcIcon name="Play" :size="18" weight="fill" /></span
        ></span>
        <span class="track-text"
          ><strong>{{ song.title }}</strong
          ><small>{{ song.artist }}</small></span
        >
      </button>
      <span v-if="!compact" class="track-album">{{ song.album }}</span>
      <time class="track-time">{{ clock(song.seconds) }}</time>
      <div class="track-actions">
        <IconButton
          icon="Heart"
          class="heart"
          :label="(favorites.includes(song.id) ? '取消收藏 ' : '收藏 ') + song.title"
          :active="favorites.includes(song.id)"
          :weight="favorites.includes(song.id) ? 'fill' : 'regular'"
          :size="17"
          @click="$emit('favorite', song)"
        />
        <template v-if="playlist">
          <IconButton
            icon="ArrowUp"
            :label="'上移 ' + song.title"
            :size="16"
            :disabled="index === 0"
            @click="$emit('move', index, -1)"
          />
          <IconButton
            icon="ArrowDown"
            :label="'下移 ' + song.title"
            :size="16"
            :disabled="index === songs.length - 1"
            @click="$emit('move', index, 1)"
          />
        </template>
        <IconButton
          icon="DotsThree"
          :label="song.title + '更多操作'"
          :size="21"
          @click="$emit('menu', song)"
        />
      </div>
    </div>
  </div>
</template>
