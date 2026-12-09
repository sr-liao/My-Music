import { computed, onMounted, onUnmounted, ref, watchEffect } from 'vue'
import { dailyIds, makeAudio, read, save, songById } from '../utils/preview-library.js'

export function nextTrackId(ids, current, delta) {
  const index = ids.indexOf(current)
  return index < 0 ? ids[0] : ids[(index + delta + ids.length) % ids.length]
}

export function usePreviewPlayer(report) {
  const audio = ref(null)
  const song = ref(songById.rainbow)
  const queue = ref(dailyIds)
  const position = ref(72)
  const volume = ref(read('volume', 0.65))
  const mode = ref('list')
  const playing = ref(false)
  const loopLabel = computed(
    () => ({ list: '列表循环', one: '单曲循环', off: '顺序播放' })[mode.value]
  )
  let url = ''

  function prepare() {
    if (url) return
    url = makeAudio(song.value)
    audio.value.src = url
    audio.value.volume = volume.value
    audio.value.currentTime = position.value
  }

  function pause() {
    audio.value?.pause()
  }

  function start() {
    prepare()
    void audio.value.play().catch((error) => {
      if (error.name !== 'AbortError') report('暂时无法播放，请再试一次')
    })
  }

  function toggle() {
    if (playing.value) pause()
    else start()
  }

  function play(track, ids = queue.value) {
    if (ids.length) queue.value = [...new Set(ids)]
    if (track.id !== song.value.id) {
      if (url) URL.revokeObjectURL(url)
      url = ''
      song.value = track
      position.value = 0
    }
    start()
  }

  function skip(delta) {
    const id = nextTrackId(queue.value, song.value.id, delta)
    if (id) play(songById[id])
  }

  function seek(value) {
    position.value = Math.max(0, Math.min(song.value.seconds, Number(value)))
    if (url) audio.value.currentTime = position.value
  }

  function setVolume(value) {
    volume.value = Number(value)
    if (audio.value) audio.value.volume = volume.value
    save('volume', volume.value)
  }

  function cycle() {
    mode.value = { list: 'one', one: 'off', off: 'list' }[mode.value]
  }

  function updatePosition() {
    position.value = audio.value.currentTime
  }

  function end() {
    if (mode.value === 'one') {
      seek(0)
      start()
    } else if (mode.value === 'list' || queue.value.at(-1) !== song.value.id) skip(1)
    else playing.value = false
  }

  onMounted(prepare)

  const mediaSession = navigator.mediaSession
  const mediaActions = {
    play: start,
    pause,
    previoustrack: () => skip(-1),
    nexttrack: () => skip(1),
    seekto: (event) => seek(event.seekTime)
  }

  function setMediaActions(active) {
    if (!mediaSession) return
    for (const [name, handler] of Object.entries(mediaActions)) {
      try {
        mediaSession.setActionHandler(name, active ? handler : null)
      } catch {
        // 浏览器可能只支持其中一部分媒体操作。
      }
    }
  }

  if (mediaSession && 'MediaMetadata' in window) {
    watchEffect(() => {
      const { title, artist, album, cover } = song.value
      mediaSession.metadata = new MediaMetadata({
        title,
        artist,
        album,
        artwork: [{ src: new URL(cover, location.href).href }]
      })
    })
    onMounted(() => setMediaActions(true))
  }

  onUnmounted(() => {
    setMediaActions(false)
    pause()
    if (url) URL.revokeObjectURL(url)
  })
  return {
    audio,
    song,
    queue,
    position,
    volume,
    mode,
    loopLabel,
    playing,
    play,
    toggle,
    skip,
    seek,
    setVolume,
    cycle,
    updatePosition,
    end
  }
}
