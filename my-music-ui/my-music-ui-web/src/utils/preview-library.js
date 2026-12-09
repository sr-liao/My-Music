export const media = (name) => (import.meta.env?.BASE_URL ?? './') + 'media/' + name

const records = [
  ['rainbow', '彩虹', '周杰伦', '我很忙', 263, '#374a50', '#a8c1c8'],
  ['love', '修炼爱情', '林俊杰', '因你而在', 287, '#634b42', '#ddc0aa'],
  ['nocturne', '落空', '达达爱唱歌', '落空', 204, '#253d54', '#adc8e4'],
  ['galaxy', '银河少年', '王啸坤 / 薛之谦', '银河少年', 229, '#3d365e', '#c1b5e4'],
  ['city', '城市已入夜', '岛屿来信', '夜色留声', 216, '#253d54', '#adc8e4', 'nocturne'],
  ['shore', '沿海慢行', '林间电台', '海风的方向', 234, '#465c57', '#bbd2c8', 'rainbow-feature'],
  ['letters', '未寄出的信', '岛屿来信', '夜色留声', 247, '#634b42', '#ddc0aa', 'love']
]

export const songs = records.map(([id, title, artist, album, seconds, tone, tint, art], index) => ({
  id,
  title,
  artist,
  album,
  seconds,
  tone,
  tint,
  cover: media((art || id) + '.webp'),
  index
}))
export const songById = Object.fromEntries(songs.map((song) => [song.id, song]))
export const sharedIds = ['rainbow', 'love', 'nocturne', 'galaxy', 'city', 'shore']
export const dailyIds = ['nocturne', 'rainbow', 'shore', 'love', 'city', 'galaxy']
export const mixes = {
  night: {
    name: '夜色留声',
    description: '给夜晚留一点声音',
    cover: media('nocturne.webp'),
    songs: ['nocturne', 'galaxy', 'city', 'shore']
  },
  coast: {
    name: '海风慢拍',
    description: '沿着海岸慢一点',
    cover: media('rainbow-feature.webp'),
    songs: ['shore', 'rainbow', 'city']
  }
}
export const demoLibrary = {
  favorites: ['rainbow', 'galaxy'],
  history: ['rainbow', 'love', 'nocturne'],
  playlists: [
    { id: 'night-drive', name: '夜间漫游', songs: ['nocturne', 'galaxy', 'city'] },
    { id: 'saved-moments', name: '反复听的歌', songs: ['love', 'rainbow', 'shore'] }
  ]
}
export const emptyLibrary = { favorites: [], history: [], playlists: [] }
export const lyrics = [
  '沿着晚风走过这条街',
  '橱窗里收藏着昨天',
  '让还没说完的话',
  '停在天亮以前',
  '听城市一点一点安静',
  '星光落在回家的路上',
  '不着急回答明天',
  '此刻和音乐作伴',
  '把路上的微光拾起',
  '等远处亮起新的灯',
  '晚风吹过无声街角',
  '把一切交给下一首歌',
  '脚步与夜色同行',
  '留一段旋律在这里',
  '此刻刚好可以停留',
  '直到窗外重新明亮'
]
export const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem('my-music-pc:' + key)) ?? fallback
  } catch {
    return fallback
  }
}
export const save = (key, value) => {
  try {
    localStorage.setItem('my-music-pc:' + key, JSON.stringify(value))
  } catch {
    /* The prototype can continue with its in-memory state. */
  }
}
export const clock = (seconds) => {
  const value = Math.max(0, Math.floor(seconds || 0))
  return Math.floor(value / 60) + ':' + String(value % 60).padStart(2, '0')
}
export const matches = (song, query) =>
  (song.title + ' ' + song.artist).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
export const artists = (ids) =>
  [...new Set(ids.flatMap((id) => songById[id].artist.split(' / ')))].map((name) => ({
    name,
    songs: ids.filter((id) => songById[id].artist.split(' / ').includes(name)),
    cover:
      name === '周杰伦'
        ? media('artist-jay.webp')
        : name === '林俊杰'
          ? media('artist-jj.webp')
          : songById[ids.find((id) => songById[id].artist.split(' / ').includes(name))].cover
  }))

// Original synthesized demo audio. The titles and covers are visual fixtures.
export function makeAudio(song) {
  const rate = 8000
  const size = rate * song.seconds
  const bytes = new Uint8Array(44 + size)
  const view = new DataView(bytes.buffer)
  const word = (offset, value) => bytes.set(new TextEncoder().encode(value), offset)
  word(0, 'RIFF')
  view.setUint32(4, size + 36, true)
  word(8, 'WAVE')
  word(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, rate, true)
  view.setUint32(28, rate, true)
  view.setUint16(32, 1, true)
  view.setUint16(34, 8, true)
  word(36, 'data')
  view.setUint32(40, size, true)
  const beat = 0.46 + song.index * 0.02
  const step = Math.round(beat * rate)
  const roots = [0, -5, -2, -7]
  const tune = [0, 7, 12, 7, 4, 7, 14, 12]
  for (let n = 0; n < size; n++) {
    const position = n % step
    const cell = Math.floor(n / step)
    const root = roots[Math.floor(cell / 8) % 4]
    const freq = 220 * 2 ** ((song.index + root + tune[cell % 8]) / 12)
    const phase = (Math.PI * 2 * position) / rate
    const env = Math.min(position / 75, 1) * (1 - position / step) ** 2
    const bass = Math.sin((n / rate) * Math.PI * 2 * (freq / 4)) * env * 9
    const note = (Math.sin(phase * freq) + 0.2 * Math.sin(phase * freq * 2)) * env * 22
    bytes[44 + n] = 128 + Math.round(note + bass)
  }
  return URL.createObjectURL(new Blob([bytes], { type: 'audio/wav' }))
}
