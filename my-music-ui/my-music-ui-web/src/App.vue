<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { ElForm } from 'element-plus'
import IconButton from './components/IconButton.vue'
import PcIcon from './components/PcIcon.vue'
import PlayerControls from './components/PlayerControls.vue'
import TrackList from './components/TrackList.vue'
import { createAppearance } from './utils/appearance.js'
import {
  artists,
  clock,
  dailyIds,
  demoLibrary,
  emptyLibrary,
  lyrics,
  matches,
  media,
  mixes,
  read,
  save,
  sharedIds,
  songById
} from './utils/preview-library.js'
import { usePreviewPlayer } from './hooks/usePreviewPlayer.js'

defineOptions({ name: 'MusicDesktop' })

const shortcuts = [
  ['home', '发现音乐', 'Compass'],
  ['daily', '每日推荐', 'Sparkle'],
  ['artists', '歌手', 'UsersThree'],
  ['charts', '排行榜', 'ChartBar']
]
const personal = [
  ['library', '曲库', 'Disc'],
  ['favorites', '我的收藏', 'Heart'],
  ['history', '最近播放', 'ClockCounterClockwise']
]
const themes = [
  ['system', '跟随系统', 'Monitor'],
  ['light', '浅色', 'Sun'],
  ['dark', '深色', 'Moon']
]
const charts = ['love', 'rainbow', 'galaxy', 'nocturne', 'shore', 'city']
const system = matchMedia('(prefers-color-scheme: dark)')
const narrow = matchMedia('(max-width: 999px) and (min-width: 696px)')
const installedMode = matchMedia(
  '(display-mode: standalone), (display-mode: window-controls-overlay)'
)
const windowOverlay = navigator.windowControlsOverlay
const theme = ref('light')
const appearance = createAppearance(localStorage, system, (value) => {
  theme.value = value
  document.documentElement.dataset.theme = value
  document.querySelector('meta[name="theme-color"]').content =
    value === 'dark' ? '#101312' : '#f3f5f5'
})
const preference = ref(appearance.preference)
const sidebarOverride = ref(null)
const compact = ref(narrow.matches)
const collapsed = computed(() => sidebarOverride.value ?? compact.value)
const drawer = ref(false)
const routeTrail = ref([{ id: 'home' }])
const routeIndex = ref(0)
const currentView = computed(() => routeTrail.value[routeIndex.value])
const route = computed(() => currentView.value.id)
const query = ref('')
const scrollArea = ref(null)
const scrollPositions = new Map()
const searchField = ref(null)
const mobileMenu = ref(null)
const installed = ref(installedMode.matches)
const geometry = ref(null)
const pwaPrompt = ref(null)
const notice = ref('')
const catalog = ref(read('catalog', sharedIds))
const profile = ref(read('profile', { key: 'demo', name: '音乐旅人' }))
const readLibrary = (account) =>
  read('library:' + (account?.key ?? 'guest'), account?.key === 'demo' ? demoLibrary : emptyLibrary)
const library = ref(readLibrary(profile.value))
const {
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
} = usePreviewPlayer(notify)
const queueOpen = ref(false)
const immersive = ref(false)
const closing = ref(false)
const idle = ref(false)
const fullscreen = ref(false)
const stage = ref(null)
const miniCard = ref(null)
const stageBounds = ref({})
const lyricPanel = ref(null)
const dialog = ref(null)
const dialogElement = ref(null)
const playlistName = ref('')
const enhanced = ref('idle')
const importState = ref('')
let noticeTimer
let searchTimer
let importTimer
let closeTimer
let idleTimer
let expandTarget

const daily = dailyIds.map((id) => songById[id])
const toSongs = (ids) => ids.map((id) => songById[id]).filter(Boolean)
const searchResults = computed(() =>
  toSongs(catalog.value).filter((item) => matches(item, query.value))
)
const artistsList = computed(() => artists(catalog.value))
const activePlaylist = computed(() =>
  library.value.playlists.find((item) => item.id === currentView.value.key)
)
const relatedMix = computed(() => mixes[currentView.value.key])
const selectedCollection = computed(() =>
  route.value === 'mix'
    ? relatedMix.value
    : route.value === 'artist'
      ? artistsList.value.find((item) => item.name === currentView.value.key)
      : null
)
const collection = computed(() => {
  switch (route.value) {
    case 'daily':
      return { title: '每日推荐', description: '从曲库挑选的歌曲', ids: dailyIds }
    case 'charts':
      return { title: '排行榜', description: '大家最近在听的歌曲', ids: charts }
    case 'library':
      return {
        title: '曲库',
        description: '全部 ' + catalog.value.length + ' 首歌曲',
        ids: catalog.value
      }
    case 'favorites':
      return {
        title: '我的收藏',
        description: library.value.favorites.length + ' 首歌曲',
        ids: library.value.favorites
      }
    case 'history':
      return {
        title: '最近播放',
        description: library.value.history.length + ' 首歌曲',
        ids: library.value.history
      }
    case 'mix':
      return {
        title: relatedMix.value.name,
        description: relatedMix.value.description,
        ids: relatedMix.value.songs
      }
    case 'artist':
      return {
        title: currentView.value.key,
        ids: artistsList.value.find((item) => item.name === currentView.value.key)?.songs ?? []
      }
    case 'playlist':
      return {
        title: activePlaylist.value?.name ?? '我的歌单',
        description: (activePlaylist.value?.songs.length ?? 0) + ' 首歌曲',
        ids: activePlaylist.value?.songs ?? []
      }
    default:
      return { title: '', ids: [] }
  }
})
const coverStyle = computed(() => ({
  ...stageBounds.value,
  '--album-tone': song.value.tone,
  '--album-tint': song.value.tint
}))
const safeStyle = computed(() => {
  const rect = geometry.value
  if (!rect) return {}
  return {
    '--title-bottom': rect.y + rect.height + 'px',
    '--native-left': rect.x + 'px',
    '--native-top': rect.y + 'px',
    '--drag-width': rect.width + 'px',
    '--drag-height': rect.height + 'px',
    '--native-right': Math.max(0, innerWidth - rect.right) + 'px'
  }
})
const activeLine = computed(() =>
  Math.min(lyrics.length - 1, Math.floor(position.value / (song.value.seconds / lyrics.length)))
)
const favorite = computed(() => library.value.favorites.includes(song.value.id))
const dialogTitle = computed(() => {
  const value = dialog.value
  if (!value) return ''
  return {
    account: '我的账户',
    auth: value.register ? '注册 My Music' : '登录 My Music',
    track: value.track?.title,
    playlist: value.entry ? '重命名歌单' : '新建歌单',
    install: '添加到桌面',
    candidate: '选择要播放的版本',
    playlistMenu: value.entry?.name,
    delete: '删除歌单'
  }[value.type]
})

watch([activeLine, immersive], async () => {
  await nextTick()
  const panel = lyricPanel.value
  const line = panel?.querySelector('[aria-current="true"]')
  if (line) panel.scrollTo({ top: line.offsetTop - panel.offsetTop - panel.clientHeight * 0.45 })
})
watch([fullscreen, queueOpen], wake)

function saveLibrary() {
  save('library:' + (profile.value?.key ?? 'guest'), library.value)
}

function notify(message) {
  notice.value = message
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => {
    notice.value = ''
  }, 2000)
}

function closeDrawer() {
  drawer.value = false
  mobileMenu.value?.$el?.focus()
}

function refreshPage() {
  if (scrollArea.value) scrollArea.value.scrollTop = 0
  notify('已刷新当前页面')
}

function playFromMenu() {
  const track = dialog.value.track
  playTrack(track, [...queue.value, track.id])
  closeDialog()
}

function signOut() {
  switchProfile(null)
  notify('已退出登录')
}

function saveScroll() {
  scrollPositions.set(currentView.value, scrollArea.value?.scrollTop ?? 0)
}

function select(id, key) {
  drawer.value = false
  if (!profile.value && !['home', 'settings', 'search'].includes(id)) return openDialog('auth')
  if (id === route.value && key === currentView.value.key) return
  saveScroll()
  routeTrail.value = [...routeTrail.value.slice(0, routeIndex.value + 1), { id, key }]
  routeIndex.value += 1
  if (scrollArea.value) scrollArea.value.scrollTop = 0
}

function traverse(delta) {
  if (routeIndex.value + delta < 0 || routeIndex.value + delta >= routeTrail.value.length) return
  saveScroll()
  routeIndex.value += delta
  if (scrollArea.value) scrollArea.value.scrollTop = scrollPositions.get(currentView.value) ?? 0
}

function resetSearch() {
  clearTimeout(searchTimer)
  enhanced.value = 'idle'
}

function setSearch(value) {
  query.value = value
  resetSearch()
  if (value.trim()) select('search')
  else if (route.value === 'search') traverse(-1)
}

function clearSearch() {
  setSearch('')
  searchField.value?.focus()
}

function enhance() {
  if (!query.value.trim()) return searchField.value?.focus()
  enhanced.value = 'pending'
  searchTimer = setTimeout(() => {
    enhanced.value = matches(songById.letters, query.value) ? 'found' : 'empty'
  }, 450)
}

function changeTheme(value) {
  appearance.set(value)
  preference.value = appearance.preference
}

function toggleFavorite(track) {
  if (!profile.value) return openDialog('auth')
  if (!catalog.value.includes(track.id)) return notify('歌曲入库后即可收藏')
  const ids = library.value.favorites
  library.value = {
    ...library.value,
    favorites: ids.includes(track.id) ? ids.filter((id) => id !== track.id) : [...ids, track.id]
  }
  saveLibrary()
  notify(ids.includes(track.id) ? '已取消收藏' : '已添加到我的收藏')
}

function playTrack(track, ids) {
  if (!profile.value) return openDialog('auth')
  play(track, ids)
}

function recordPlayback() {
  playing.value = true
  if (!profile.value) return
  const track = song.value
  library.value = {
    ...library.value,
    history: [track.id, ...library.value.history.filter((id) => id !== track.id)]
  }
  saveLibrary()
}

function playCollection(ids) {
  if (ids.length) playTrack(songById[ids[0]], ids)
}

function openDialog(type, item) {
  if (!profile.value && ['playlist', 'track', 'candidate'].includes(type)) type = 'auth'
  dialog.value = {
    type,
    track: type === 'track' ? item : undefined,
    entry: ['playlist', 'playlistMenu', 'delete'].includes(type) ? item : undefined
  }
  if (type === 'playlist') playlistName.value = item?.name ?? ''
  if (!dialogElement.value.open) dialogElement.value.showModal()
}

function closeDialog() {
  dialogElement.value.close()
}

function createPlaylist() {
  const name = playlistName.value.trim()
  if (!name) return
  const original = dialog.value.entry
  const entry = original
    ? { ...original, name }
    : { id: globalThis.crypto.randomUUID?.() ?? 'playlist-' + Date.now(), name, songs: [] }
  library.value = {
    ...library.value,
    playlists: original
      ? library.value.playlists.map((item) => (item.id === entry.id ? entry : item))
      : [...library.value.playlists, entry]
  }
  saveLibrary()
  closeDialog()
  select('playlist', entry.id)
}

function addToPlaylist(entry, track) {
  if (!entry.songs.includes(track.id)) {
    library.value = {
      ...library.value,
      playlists: library.value.playlists.map((item) =>
        item.id === entry.id ? { ...item, songs: [...item.songs, track.id] } : item
      )
    }
    saveLibrary()
  }
  closeDialog()
  notify('已添加到' + entry.name)
}

function updatePlaylist(update) {
  const id = activePlaylist.value?.id
  if (!id) return
  library.value = {
    ...library.value,
    playlists: library.value.playlists.map((item) =>
      item.id === id ? { ...item, songs: update(item.songs) } : item
    )
  }
  saveLibrary()
}

function reorder(index, delta) {
  updatePlaylist((ids) => {
    const next = [...ids]
    const target = index + delta
    if (target < 0 || target >= next.length) return next
    const current = next[index]
    next[index] = next[target]
    next[target] = current
    return next
  })
}

function removeFromPlaylist(track) {
  updatePlaylist((ids) => ids.filter((id) => id !== track.id))
  closeDialog()
  notify('已移出歌单')
}

function importTrack(fail = false) {
  if (!profile.value) return openDialog('auth')
  closeDialog()
  playTrack(songById.letters, ['letters', ...dailyIds])
  importState.value = 'pending'
  clearTimeout(importTimer)
  importTimer = setTimeout(() => {
    if (fail) {
      importState.value = 'failed'
      return
    }
    if (!catalog.value.includes('letters')) catalog.value = [...catalog.value, 'letters']
    save('catalog', catalog.value)
    importState.value = 'saved'
  }, 2300)
}

function switchProfile(account) {
  profile.value = account
  save('profile', account)
  library.value = readLibrary(account)
  audio.value?.pause()
  queueOpen.value = false
  select('home')
  if (account) closeDialog()
  else openDialog('auth')
}

function submitProfile(event) {
  const email = String(new FormData(event.currentTarget).get('email')).trim().toLowerCase()
  const registering = dialog.value.register
  switchProfile({ name: email.split('@')[0], key: email })
  notify(registering ? '演示账号已创建' : '已登录')
}

function deletePlaylist() {
  const id = dialog.value.entry.id
  library.value = {
    ...library.value,
    playlists: library.value.playlists.filter((item) => item.id !== id)
  }
  saveLibrary()
  closeDialog()
  select('library')
  notify('歌单已删除')
}

function rememberPrompt(event) {
  event.preventDefault()
  pwaPrompt.value = event
}

function updateInstalled() {
  installed.value = installedMode.matches || Boolean(windowOverlay?.visible)
  geometry.value = windowOverlay?.visible ? windowOverlay.getTitlebarAreaRect() : null
}

async function install() {
  const prompt = pwaPrompt.value
  if (!prompt) return openDialog('install')
  pwaPrompt.value = null
  await prompt.prompt()
}

function toggleFull() {
  if (fullscreen.value) void document.exitFullscreen().catch(() => {})
  else void stage.value?.requestFullscreen().catch(() => {})
}

function measurePlayer() {
  const bounds = miniCard.value?.getBoundingClientRect()
  if (!bounds) return
  stageBounds.value = {
    '--mini-top': bounds.top + 'px',
    '--mini-left': bounds.left + 'px',
    '--mini-right': Math.max(0, innerWidth - bounds.right) + 'px',
    '--mini-bottom': Math.max(0, innerHeight - bounds.bottom) + 'px'
  }
}

async function openPlayer(event) {
  if (immersive.value) return
  expandTarget = event.currentTarget
  measurePlayer()
  queueOpen.value = false
  immersive.value = true
  await nextTick()
  stage.value?.querySelector('button')?.focus({ preventScroll: true })
}

async function closePlayer() {
  if (closing.value) return
  queueOpen.value = false
  if (fullscreen.value) {
    try {
      await document.exitFullscreen()
    } catch {
      notify('暂时无法退出全屏，请按 Esc')
      return
    }
  }
  measurePlayer()
  const finish = async () => {
    immersive.value = false
    closing.value = false
    await nextTick()
    expandTarget?.focus({ preventScroll: true })
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) void finish()
  else {
    closing.value = true
    closeTimer = setTimeout(finish, 390)
  }
}

function wake() {
  idle.value = false
  clearTimeout(idleTimer)
  if (fullscreen.value && !queueOpen.value) {
    idleTimer = setTimeout(() => {
      idle.value = true
    }, 3000)
  }
}

function playbackAction(action, ...args) {
  if (profile.value) action(...args)
  else openDialog('auth')
}

function updateFullscreen() {
  fullscreen.value = Boolean(document.fullscreenElement)
}

const updateWidth = () => {
  compact.value = narrow.matches
}
const onInstalled = () => {
  installed.value = true
  pwaPrompt.value = null
}

function handleKey(event) {
  if (event.isComposing || event.defaultPrevented || dialog.value) return
  if (!immersive.value && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    searchField.value?.focus()
  } else if (event.key === 'Escape' && !document.fullscreenElement) {
    if (queueOpen.value) queueOpen.value = false
    else if (immersive.value) closePlayer()
    else drawer.value = false
  }
}

onMounted(() => {
  appearance.apply()
  updateInstalled()
  narrow.addEventListener('change', updateWidth)
  system.addEventListener('change', appearance.apply)
  installedMode.addEventListener('change', updateInstalled)
  windowOverlay?.addEventListener('geometrychange', updateInstalled)
  addEventListener('beforeinstallprompt', rememberPrompt)
  addEventListener('appinstalled', onInstalled)
  addEventListener('keydown', handleKey)
  document.addEventListener('fullscreenchange', updateFullscreen)
})

onUnmounted(() => {
  narrow.removeEventListener('change', updateWidth)
  system.removeEventListener('change', appearance.apply)
  installedMode.removeEventListener('change', updateInstalled)
  windowOverlay?.removeEventListener('geometrychange', updateInstalled)
  removeEventListener('beforeinstallprompt', rememberPrompt)
  removeEventListener('appinstalled', onInstalled)
  removeEventListener('keydown', handleKey)
  document.removeEventListener('fullscreenchange', updateFullscreen)
  clearTimeout(noticeTimer)
  clearTimeout(searchTimer)
  clearTimeout(importTimer)
  clearTimeout(closeTimer)
  clearTimeout(idleTimer)
})
</script>

<template>
  <div
    id="music-shell"
    class="app"
    :data-theme="theme"
    :data-overlay="Boolean(geometry)"
    :data-idle="idle && fullscreen"
    @pointermove="fullscreen && wake()"
    @keydown="fullscreen && wake()"
    @focusin="fullscreen && wake()"
    :style="safeStyle"
  >
    <audio
      ref="audio"
      preload="metadata"
      @playing="recordPlayback"
      @pause="playing = false"
      @timeupdate="updatePosition"
      @ended="end"
    />
    <div v-if="!fullscreen" class="window-drag-region" aria-hidden="true" />
    <div
      class="desktop"
      :data-sidebar-collapsed="collapsed"
      :data-stage="closing ? 'closing' : immersive ? 'open' : 'mini'"
      :inert="immersive"
    >
      <button v-if="drawer" class="drawer-overlay" aria-label="关闭导航" @click="drawer = false" />
      <aside id="sidebar" class="sidebar" :data-drawer="drawer" aria-label="侧边栏">
        <div id="side-navigation" class="side-navigation">
          <button
            type="button"
            class="profile"
            :aria-label="profile ? '我的账户' : '登录'"
            @click="openDialog(profile ? 'account' : 'auth')"
          >
            <span class="avatar"><PcIcon name="UserCircle" :size="30" weight="duotone" /></span>
            <span class="profile-label"
              ><strong>{{ profile?.name || '登录 My Music' }}</strong
              ><small>{{ profile ? '我的账户' : '打开个人曲库' }}</small></span
            >
            <PcIcon name="CaretDown" class="profile-caret" :size="13" />
          </button>
          <div class="side-content">
            <nav class="shortcuts" aria-label="快捷导航">
              <button
                v-for="[path, label, icon] in shortcuts"
                :key="path"
                :title="label"
                :aria-label="label"
                :aria-current="route === path ? 'page' : undefined"
                @click="select(path)"
              >
                <PcIcon :name="icon" :weight="route === path ? 'fill' : 'regular'" /><span>{{
                  label
                }}</span>
              </button>
            </nav>
            <nav class="side-list" aria-label="我的音乐">
              <h2>我的音乐</h2>
              <button
                v-for="[path, label, icon] in personal"
                :key="path"
                :title="label"
                :aria-label="label"
                :aria-current="route === path ? 'page' : undefined"
                @click="select(path)"
              >
                <PcIcon :name="icon" :size="19" /><span>{{ label }}</span>
              </button>
            </nav>
            <nav class="side-list playlists" aria-label="我的歌单">
              <div class="playlist-heading"
                ><h2>我的歌单</h2
                ><IconButton
                  icon="Plus"
                  :size="17"
                  label="新建歌单"
                  @click="openDialog('playlist')"
              /></div>
              <div class="playlist-items">
                <button
                  v-for="item in library.playlists"
                  :key="item.id"
                  :title="item.name"
                  :aria-label="item.name"
                  :aria-current="activePlaylist?.id === item.id ? 'page' : undefined"
                  @click="select('playlist', item.id)"
                >
                  <PcIcon name="Queue" :size="18" /><span>{{ item.name }}</span>
                </button>
              </div>
              <div class="sidebar-drag" aria-hidden="true" />
            </nav>
          </div>
        </div>
        <div class="sidebar-actions">
          <IconButton
            class="side-settings"
            icon="GearSix"
            label="设置"
            :aria-current="route === 'settings' ? 'page' : undefined"
            @click="select('settings')"
          />
          <IconButton
            class="sidebar-toggle"
            :icon="collapsed ? 'CaretRight' : 'CaretLeft'"
            :label="collapsed ? '展开左侧菜单' : '收起左侧菜单'"
            :aria-expanded="!collapsed"
            aria-controls="side-navigation"
            @click="sidebarOverride = !collapsed"
          />
          <IconButton
            class="drawer-close"
            icon="CaretLeft"
            label="收起左侧菜单"
            @click="closeDrawer"
          />
        </div>
      </aside>

      <div class="workspace">
        <main class="content-card">
          <div class="toolbar">
            <IconButton
              ref="mobileMenu"
              class="mobile-menu"
              icon="List"
              :label="drawer ? '收起左侧菜单' : '展开左侧菜单'"
              :aria-expanded="drawer"
              aria-controls="sidebar"
              @click="drawer = !drawer"
            />
            <div class="toolbar-nav">
              <IconButton
                icon="ArrowLeft"
                label="返回"
                :disabled="routeIndex === 0"
                :size="19"
                @click="traverse(-1)"
              />
              <IconButton
                icon="ArrowRight"
                label="前进"
                :disabled="routeIndex === routeTrail.length - 1"
                :size="19"
                @click="traverse(1)"
              />
              <IconButton icon="ArrowClockwise" label="刷新" :size="17" @click="refreshPage" />
            </div>
            <form
              class="searchbox"
              role="search"
              @submit.prevent="query.trim() && select('search')"
            >
              <PcIcon name="MagnifyingGlass" :size="18" />
              <input
                ref="searchField"
                aria-label="搜索歌名或歌手"
                :value="query"
                placeholder="搜索歌名或歌手"
                @input="setSearch($event.target.value)"
              />
              <IconButton v-if="query" icon="X" label="清空搜索" :size="14" @click="clearSearch" />
              <kbd v-else>⌘ / Ctrl K</kbd>
            </form>
            <div class="toolbar-actions">
              <IconButton
                :icon="theme === 'dark' ? 'Moon' : 'Sun'"
                label="切换浅色或深色"
                :size="19"
                @click="changeTheme(theme === 'dark' ? 'light' : 'dark')"
              />
              <IconButton v-if="!installed" icon="Install" label="安装应用" @click="install" />
            </div>
          </div>
          <div ref="scrollArea" class="scroll-area">
            <template v-if="route === 'home'">
              <header class="page-heading"><h1>发现音乐</h1></header>
              <section class="featured-region" aria-label="精选推荐">
                <div class="featured">
                  <article class="featured-hero">
                    <img :src="media('nocturne.webp')" alt="" class="hero-image" />
                    <div class="hero-copy">
                      <span>为你推荐</span><h2>夜色留声</h2><p>给夜晚留一点声音</p>
                      <div class="hero-actions">
                        <button class="button green" @click="playCollection(mixes.night.songs)"
                          ><PcIcon name="Play" :size="15" weight="fill" /> 播放歌单</button
                        >
                        <button class="hero-link" @click="select('mix', 'night')"
                          >查看歌单 <PcIcon name="CaretRight" :size="14"
                        /></button>
                      </div>
                    </div>
                  </article>
                  <button class="tile tile-warm" @click="select('mix', 'coast')">
                    <img :src="media('rainbow-feature.webp')" alt="" /><span class="tile-caption"
                      ><strong>海风慢拍</strong><small>3 首歌曲</small></span
                    >
                    <span class="tile-arrow"><PcIcon name="ArrowRight" :size="17" /></span>
                  </button>
                  <button class="tile tile-favorite" @click="select('favorites')">
                    <img :src="media('love.webp')" alt="" /><span class="tile-caption"
                      ><strong>我的收藏</strong
                      ><small>{{ library.favorites.length }} 首歌曲</small></span
                    >
                    <span class="tile-arrow"><PcIcon name="Heart" :size="17" /></span>
                  </button>
                </div>
              </section>
              <section class="home-section">
                <div class="section-heading"
                  ><h2>猜你喜欢</h2
                  ><button class="quiet-button" @click="select('daily')"
                    >更多 <PcIcon name="CaretRight" :size="15" /></button
                ></div>
                <TrackList
                  :songs="daily"
                  :current="song.id"
                  :favorites="library.favorites"
                  compact
                  @play="playTrack($event, dailyIds)"
                  @favorite="toggleFavorite"
                  @menu="openDialog('track', $event)"
                />
              </section>
              <section class="home-section">
                <div class="section-heading"
                  ><h2>最近播放</h2
                  ><button class="quiet-button" @click="select('history')"
                    >全部 <PcIcon name="CaretRight" :size="15" /></button
                ></div>
                <TrackList
                  :songs="toSongs(library.history.slice(0, 4))"
                  :current="song.id"
                  :favorites="library.favorites"
                  compact
                  @play="playTrack($event, library.history)"
                  @favorite="toggleFavorite"
                  @menu="openDialog('track', $event)"
                />
              </section>
            </template>
            <template v-else-if="route === 'settings'">
              <header class="page-heading"><h1>设置</h1></header>
              <section class="settings-block">
                <h2>外观</h2>
                <div class="theme-choices">
                  <button
                    v-for="[value, label, icon] in themes"
                    :key="value"
                    class="theme-option"
                    :aria-pressed="preference === value"
                    @click="changeTheme(value)"
                  >
                    <PcIcon :name="icon" :size="24" /><span>{{ label }}</span>
                    <PcIcon v-if="preference === value" name="Check" :size="17" weight="bold" />
                  </button>
                </div>
              </section>
              <section class="settings-block">
                <h2>桌面应用</h2>
                <div class="settings-row">
                  <div
                    ><strong>{{ installed ? '已在桌面应用中打开' : '添加到桌面' }}</strong
                    ><p>{{
                      installed
                        ? '使用系统窗口控件管理 My Music。'
                        : '从桌面或程序坞快速打开 My Music。'
                    }}</p></div
                  >
                  <button v-if="!installed" class="button" @click="install"
                    ><PcIcon name="Install" :size="17" /> 安装应用</button
                  >
                </div>
              </section>
            </template>
            <template v-else-if="route === 'search'">
              <header class="page-heading">
                <div
                  ><h1>搜索结果</h1><p v-if="query.trim()">“{{ query.trim() }}”</p></div
                >
                <button class="button green" :disabled="enhanced === 'pending'" @click="enhance"
                  ><PcIcon name="Sparkle" :size="17" />{{
                    enhanced === 'pending' ? '搜索中…' : '增强搜索'
                  }}</button
                >
              </header>
              <section class="search-section">
                <div class="section-heading"
                  ><h2>曲库</h2><span>{{ searchResults.length }} 首</span></div
                >
                <TrackList
                  v-if="searchResults.length"
                  :songs="searchResults"
                  :current="song.id"
                  :favorites="library.favorites"
                  @play="
                    playTrack(
                      $event,
                      searchResults.map((item) => item.id)
                    )
                  "
                  @favorite="toggleFavorite"
                  @menu="openDialog('track', $event)"
                />
                <div v-else class="empty"
                  ><PcIcon name="MagnifyingGlass" :size="30" /><strong
                    >曲库里没有找到匹配的歌曲</strong
                  ><p>试试其他关键词，或使用增强搜索。</p></div
                >
              </section>
              <section v-if="enhanced !== 'idle'" class="search-section" aria-live="polite">
                <div class="section-heading"><h2>增强搜索</h2></div>
                <template v-if="enhanced === 'found'">
                  <TrackList
                    :songs="[songById.letters]"
                    :favorites="library.favorites"
                    @play="openDialog('candidate')"
                    @favorite="toggleFavorite"
                    @menu="openDialog('track', $event)"
                  />
                  <div class="task-status">点播后会自动添加到曲库</div>
                </template>
                <p v-else class="task-status">{{
                  enhanced === 'pending'
                    ? '正在搜索更多来源…'
                    : '没有找到更多结果，可以修改关键词再试。'
                }}</p>
              </section>
            </template>
            <template v-else-if="route === 'artists'">
              <header class="page-heading"
                ><div><h1>歌手</h1><p>按歌手浏览曲库</p></div></header
              >
              <div class="artist-grid">
                <button
                  v-for="artist in artistsList"
                  :key="artist.name"
                  class="artist-card"
                  @click="select('artist', artist.name)"
                >
                  <img :src="artist.cover" alt="" /><strong>{{ artist.name }}</strong
                  ><small>{{ artist.songs.length }} 首歌曲</small>
                </button>
              </div>
            </template>
            <template v-else-if="selectedCollection">
              <header class="collection-header">
                <img :src="selectedCollection.cover" alt="" />
                <div
                  ><h1>{{ selectedCollection.name }}</h1>
                  <p
                    >{{ selectedCollection.songs.length }} 首歌曲{{
                      selectedCollection.description ? ' · ' + selectedCollection.description : ''
                    }}</p
                  >
                  <button class="button green" @click="playCollection(selectedCollection.songs)"
                    ><PcIcon name="Play" :size="15" weight="fill" /> 播放全部</button
                  >
                </div>
              </header>
              <TrackList
                :songs="toSongs(selectedCollection.songs)"
                :current="song.id"
                :favorites="library.favorites"
                :playing="playing"
                @play="playTrack($event, selectedCollection.songs)"
                @favorite="toggleFavorite"
                @menu="openDialog('track', $event)"
              />
            </template>
            <template v-else>
              <header class="page-heading">
                <div
                  ><h1>{{ collection.title }}</h1
                  ><p v-if="collection.description">{{ collection.description }}</p></div
                >
                <div class="title-actions">
                  <button v-if="route === 'library'" class="button" @click="select('artists')"
                    ><PcIcon name="UsersThree" :size="17" /> 按歌手浏览</button
                  >
                  <button
                    v-if="collection.ids.length"
                    class="button green"
                    @click="playCollection(collection.ids)"
                    ><PcIcon name="Play" :size="15" weight="fill" /> 播放全部</button
                  >
                  <template v-if="activePlaylist">
                    <button class="button" @click="openDialog('playlist', activePlaylist)"
                      >重命名</button
                    >
                    <IconButton
                      icon="DotsThree"
                      label="歌单更多操作"
                      @click="openDialog('playlistMenu', activePlaylist)"
                    />
                  </template>
                </div>
              </header>
              <TrackList
                :songs="toSongs(collection.ids)"
                :current="song.id"
                :favorites="library.favorites"
                :playing="playing"
                :rank="route === 'charts'"
                :playlist="Boolean(activePlaylist)"
                @play="playTrack($event, collection.ids)"
                @favorite="toggleFavorite"
                @menu="openDialog('track', $event)"
                @move="reorder"
              />
            </template>
          </div>
        </main>

        <footer ref="miniCard" class="player-card" aria-label="迷你播放器">
          <div class="mini-track">
            <button
              class="mini-art"
              type="button"
              aria-label="展开播放器"
              title="展开播放器"
              @click="openPlayer"
            >
              <img :src="song.cover" alt="" /><span
                ><PcIcon name="CaretUp" :size="24" weight="bold"
              /></span>
            </button>
            <div class="mini-details">
              <button class="mini-name" title="展开播放器" @click="openPlayer"
                >{{ song.title }} <span>· {{ song.artist }}</span></button
              >
              <div class="mini-actions">
                <IconButton
                  icon="Heart"
                  class="heart"
                  :label="favorite ? '取消收藏' : '收藏当前歌曲'"
                  :weight="favorite ? 'fill' : 'regular'"
                  :active="favorite"
                  :size="16"
                  @click="toggleFavorite(song)"
                />
                <IconButton
                  icon="DotsThree"
                  label="当前歌曲更多操作"
                  @click="openDialog('track', song)"
                />
              </div>
            </div>
          </div>
          <PlayerControls
            :song="song"
            :position="position"
            :playing="playing"
            :mode="mode"
            :loop-label="loopLabel"
            @skip="playbackAction(skip, $event)"
            @toggle="playbackAction(toggle)"
            @cycle="cycle"
            @seek="seek"
          />
          <div class="extras">
            <div class="volume">
              <IconButton
                :icon="volume ? 'SpeakerHigh' : 'SpeakerSlash'"
                :label="volume ? '静音' : '取消静音'"
                :size="18"
                @click="setVolume(volume ? 0 : 0.65)"
              />
              <input
                class="slider"
                type="range"
                aria-label="音量"
                min="0"
                max="1"
                step="0.01"
                :value="volume"
                :style="{ '--progress': 100 * volume + '%' }"
                @input="setVolume($event.target.value)"
              />
            </div>
            <IconButton icon="MicrophoneStage" label="打开歌词" :size="19" @click="openPlayer" />
            <IconButton
              icon="ListBullets"
              label="播放队列"
              :aria-expanded="queueOpen"
              :active="queueOpen"
              :size="21"
              @click="queueOpen = !queueOpen"
            />
          </div>
        </footer>
      </div>
    </div>

    <section
      v-if="immersive"
      ref="stage"
      class="immersive"
      :class="{ closing }"
      aria-label="沉浸播放器"
      :data-fullscreen="fullscreen"
      :style="coverStyle"
    >
      <img
        class="immersive-backdrop"
        :src="song.id === 'rainbow' ? media('rainbow-feature.webp') : song.cover"
        alt=""
      />
      <div class="immersive-toolbar">
        <IconButton icon="CaretDown" label="收起播放器" @click="closePlayer" />
        <IconButton
          :icon="fullscreen ? 'ArrowsIn' : 'ArrowsOut'"
          :label="fullscreen ? '退出全屏' : '进入全屏'"
          @click="toggleFull"
        />
      </div>
      <div class="immersive-center">
        <div class="immersive-track">
          <img
            class="immersive-cover"
            :src="song.id === 'rainbow' ? media('rainbow-feature.webp') : song.cover"
            :alt="song.title + '封面'"
          />
          <div class="immersive-meta">
            <div
              ><h1>{{ song.title }}</h1
              ><p>{{ song.artist }} <span>·</span> {{ song.album }}</p></div
            >
            <IconButton
              icon="Heart"
              class="heart"
              :label="favorite ? '取消收藏' : '收藏当前歌曲'"
              :active="favorite"
              :weight="favorite ? 'fill' : 'regular'"
              @click="toggleFavorite(song)"
            />
          </div>
        </div>
        <div ref="lyricPanel" class="lyrics" aria-label="演示歌词">
          <button
            v-for="(line, index) in lyrics"
            :key="line"
            type="button"
            class="lyric"
            :aria-current="activeLine === index ? 'true' : undefined"
            @click="seek((index * song.seconds) / lyrics.length)"
            >{{ line }}</button
          >
        </div>
      </div>
      <footer class="immersive-footer">
        <div class="lyric-label"><PcIcon name="Waveform" :size="18" /> 演示歌词</div>
        <PlayerControls
          :song="song"
          :position="position"
          :playing="playing"
          :mode="mode"
          :loop-label="loopLabel"
          @skip="playbackAction(skip, $event)"
          @toggle="playbackAction(toggle)"
          @cycle="cycle"
          @seek="seek"
        />
        <div class="extras"
          ><IconButton
            icon="ListBullets"
            label="播放队列"
            :aria-expanded="queueOpen"
            :active="queueOpen"
            @click="queueOpen = !queueOpen"
        /></div>
      </footer>
    </section>

    <Teleport v-if="queueOpen" :to="stage ?? '#music-shell'">
      <aside class="queue-panel" aria-label="播放队列">
        <div class="panel-heading"
          ><div
            ><h2>播放队列</h2><p>{{ queue.length }} 首歌曲</p></div
          ><IconButton icon="X" label="关闭播放队列" @click="queueOpen = false"
        /></div>
        <div class="queue-items">
          <button
            v-for="(item, index) in toSongs(queue)"
            :key="item.id"
            class="queue-item"
            :aria-current="song.id === item.id ? 'true' : undefined"
            @click="playTrack(item, queue)"
          >
            <PcIcon v-if="song.id === item.id" name="MusicNotes" :size="15" /><span v-else>{{
              index + 1
            }}</span
            ><img :src="item.cover" alt="" />
            <span
              ><strong>{{ item.title }}</strong
              ><small>{{ item.artist }}</small></span
            >
            <time>{{ clock(item.seconds) }}</time>
          </button>
        </div>
      </aside>
    </Teleport>

    <dialog
      ref="dialogElement"
      class="dialog"
      aria-labelledby="dialog-title"
      @close="dialog = null"
      @click.self="closeDialog"
    >
      <template v-if="dialog">
        <div class="panel-heading">
          <h2 id="dialog-title">{{ dialogTitle }}</h2>
          <IconButton icon="X" label="关闭对话框" @click="closeDialog" />
        </div>
        <ElForm
          v-if="dialog.type === 'playlist'"
          class="dialog-form"
          @submit.prevent="createPlaylist"
        >
          <label
            >歌单名称<input
              v-model="playlistName"
              placeholder="给歌单起个名字"
              maxlength="80"
              required
          /></label>
          <div class="dialog-actions"
            ><button type="button" class="button" @click="closeDialog">取消</button
            ><button class="button green" type="submit">{{
              dialog.entry ? '保存' : '创建歌单'
            }}</button></div
          >
        </ElForm>
        <ElForm
          v-else-if="dialog.type === 'auth'"
          :key="String(dialog.register)"
          class="dialog-form"
          @submit.prevent="submitProfile"
        >
          <p>原型使用本地演示账号，请使用测试邮箱和密码。</p>
          <label
            >邮箱<input
              name="email"
              type="email"
              placeholder="name@example.com"
              autocomplete="off"
              required
          /></label>
          <label
            >密码<input
              name="password"
              type="password"
              placeholder="输入演示密码"
              :autocomplete="dialog.register ? 'new-password' : 'current-password'"
              minlength="6"
              required
          /></label>
          <button class="button green" type="submit">{{
            dialog.register ? '注册' : '登录'
          }}</button>
          <button class="quiet-button" type="button" @click="dialog.register = !dialog.register">{{
            dialog.register ? '已有账号，去登录' : '没有账号，去注册'
          }}</button>
        </ElForm>
        <div v-else-if="dialog.type === 'track'" class="dialog-menu">
          <button @click="playFromMenu"><PcIcon name="Play" :size="17" /> 播放歌曲</button>
          <p>添加到歌单</p>
          <button
            v-for="entry in library.playlists"
            :key="entry.id"
            @click="addToPlaylist(entry, dialog.track)"
          >
            <PcIcon name="List" :size="18" /> {{ entry.name }}
            <PcIcon v-if="entry.songs.includes(dialog.track.id)" name="Check" :size="16" />
          </button>
          <button v-if="!library.playlists.length" @click="openDialog('playlist')"
            ><PcIcon name="Plus" :size="18" /> 先创建歌单</button
          >
          <button
            v-if="activePlaylist?.songs.includes(dialog.track.id)"
            class="danger"
            @click="removeFromPlaylist(dialog.track)"
            >从当前歌单移除</button
          >
        </div>
        <div v-else-if="dialog.type === 'candidate'" class="dialog-menu">
          <p>找到两份音频，选择想听的版本。</p>
          <button @click="importTrack()"
            ><PcIcon name="MusicNotes" /><span>未寄出的信 · 标准版 <small>MP3</small></span
            ><PcIcon name="Play" :size="16"
          /></button>
          <button @click="importTrack(true)"
            ><PcIcon name="MusicNotes" /><span>未寄出的信 · 现场版 <small>MP3</small></span
            ><PcIcon name="Play" :size="16"
          /></button>
        </div>
        <div v-else-if="dialog.type === 'playlistMenu'" class="dialog-menu">
          <button @click="openDialog('playlist', dialog.entry)">重命名</button>
          <button class="danger" @click="openDialog('delete', dialog.entry)">删除歌单</button>
        </div>
        <div v-else-if="dialog.type === 'delete'" class="dialog-body">
          <p>确定删除「{{ dialog.entry.name }}」？歌单里的歌曲仍可在曲库找到。</p>
          <div class="dialog-actions"
            ><button class="button" @click="closeDialog">取消</button
            ><button class="button destructive" @click="deletePlaylist">删除歌单</button></div
          >
        </div>
        <div v-else-if="dialog.type === 'account'" class="dialog-menu">
          <div class="account-summary"
            ><PcIcon name="UserCircle" :size="38" /><div
              ><strong>{{ profile?.name }}</strong
              ><small>{{ profile?.key === 'demo' ? '演示账号' : profile?.key }}</small></div
            ></div
          >
          <button @click="openDialog('auth')"
            ><PcIcon name="UserCircle" :size="18" /> 切换账号 <PcIcon name="CaretRight" :size="16"
          /></button>
          <button @click="signOut"><PcIcon name="SignOut" :size="18" /> 退出登录</button>
        </div>
        <div v-else class="dialog-body">
          <p>在浏览器菜单中选择「安装应用」或「将此站点安装为应用」。</p>
          <p>在 macOS Safari 中，从「文件」菜单选择「添加到程序坞」。</p>
          <button class="button green" @click="closeDialog">知道了</button>
        </div>
      </template>
    </dialog>
    <div v-if="importState" class="import-status" role="status">
      <span>{{
        importState === 'pending'
          ? '未寄出的信 · 正在添加到曲库'
          : importState === 'saved'
            ? '未寄出的信 · 已加入曲库'
            : '未寄出的信 · 暂未加入曲库'
      }}</span>
      <button v-if="importState === 'failed'" @click="importTrack()">重试入库</button>
      <IconButton v-else icon="X" label="关闭入库提示" :size="15" @click="importState = ''" />
    </div>
    <div v-if="notice" class="toast" role="status">{{ notice }}</div>
  </div>
</template>

<style src="./styles/desktop.css"></style>
