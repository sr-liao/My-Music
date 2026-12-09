const key = 'my-music-appearance'
const modes = ['system', 'light', 'dark']

export function createAppearance(storage, system, render) {
  const saved = storage.getItem(key)
  let preference = modes.includes(saved) ? saved : 'system'
  const apply = () =>
    render(preference === 'system' ? (system.matches ? 'dark' : 'light') : preference)

  return {
    get preference() {
      return preference
    },
    apply,
    set(value) {
      if (!modes.includes(value)) return
      preference = value
      storage.setItem(key, value)
      apply()
    }
  }
}
