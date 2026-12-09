import { computed, onMounted, onUnmounted, ref } from 'vue'
import { readAppearance, resolveAppearance, saveAppearance } from './appearance.js'

const storage = {
  getStorageSync: key => uni.getStorageSync(key),
  setStorageSync: (key, value) => uni.setStorageSync(key, value)
}

export function useAppearance() {
  let browserTheme
  // #ifdef WEB
  browserTheme = window.matchMedia('(prefers-color-scheme: dark)')
  // #endif
  const preference = ref(readAppearance(storage))
  const system = ref(browserTheme ? (browserTheme.matches ? 'dark' : 'light') : uni.getAppBaseInfo().appTheme)
  const dark = computed(() => resolveAppearance(preference.value, system.value) === 'dark')
  const updateBrowser = event => { system.value = event.matches ? 'dark' : 'light' }
  const updateNative = event => { system.value = event.appTheme }
  let nativeListener

  onMounted(() => {
    if (browserTheme) browserTheme.addEventListener('change', updateBrowser)
    else nativeListener = uni.onAppThemeChange?.(updateNative)
  })
  onUnmounted(() => {
    if (browserTheme) browserTheme.removeEventListener('change', updateBrowser)
    else if (nativeListener !== undefined) uni.offAppThemeChange?.(nativeListener)
  })

  return {
    preference,
    dark,
    restore() { preference.value = readAppearance(storage) },
    choose(value) { preference.value = saveAppearance(storage, value) }
  }
}
