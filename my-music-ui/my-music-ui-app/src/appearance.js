export const appearanceOptions = [
  { value: 'system', label: '跟随系统' },
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' }
]

const key = 'my-music-appearance'
const valid = value => appearanceOptions.some(option => option.value === value)

export function readAppearance(storage) {
  const value = storage.getStorageSync(key)
  return valid(value) ? value : 'system'
}

export function saveAppearance(storage, value) {
  if (!valid(value)) return readAppearance(storage)
  storage.setStorageSync(key, value)
  return value
}

export function resolveAppearance(preference, system) {
  if (preference === 'light' || preference === 'dark') return preference
  return system === 'dark' ? 'dark' : 'light'
}
