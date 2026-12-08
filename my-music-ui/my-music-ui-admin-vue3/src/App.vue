<script lang="ts" setup>
import { useEventListener, useMediaQuery, useMutationObserver, usePreferredDark } from '@vueuse/core'
import { useAppStore } from '@/store/modules/app'
import { useDesign } from '@/hooks/web/useDesign'
import routerSearch from '@/components/RouterSearch/index.vue'

defineOptions({ name: 'APP' })

const { getPrefixCls } = useDesign()
const prefixCls = getPrefixCls('app')
const appStore = useAppStore()
const currentSize = computed(() => appStore.getCurrentSize)
const greyMode = computed(() => appStore.getGreyMode)
const systemDark = usePreferredDark()
const windowControlsOverlay = useMediaQuery('(display-mode: window-controls-overlay)')
const overlayBody = () => (windowControlsOverlay.value ? document.body : null)

const windowOverlaySelector = '.el-overlay, .el-drawer'
const isWindowOverlay = (target: EventTarget | null) =>
  target instanceof Element && target.matches(windowOverlaySelector)
const containsWindowOverlay = (node: Node) =>
  node instanceof Element && (isWindowOverlay(node) || !!node.querySelector(windowOverlaySelector))

useMutationObserver(
  overlayBody,
  (records) => {
    const overlayChanged = records.some((record) =>
      record.type === 'attributes'
        ? isWindowOverlay(record.target)
        : [...record.addedNodes, ...record.removedNodes].some(containsWindowOverlay)
    )
    if (overlayChanged) appStore.updateWindowThemeColor()
  },
  { subtree: true, childList: true, attributes: true, attributeFilter: ['style'] }
)
useEventListener(overlayBody, 'transitionend', (event) => {
  if (isWindowOverlay(event.target)) appStore.updateWindowThemeColor()
})
useEventListener(window, 'resize', () => {
  if (windowControlsOverlay.value) appStore.updateWindowThemeColor()
})
watch(windowControlsOverlay, () => appStore.updateWindowThemeColor(), { flush: 'post' })

watch(
  () => (appStore.themeMode === 'system' ? systemDark.value : appStore.themeMode === 'dark'),
  (dark) => appStore.applyColorScheme(dark),
  { immediate: true }
)
</script>
<template>
  <ConfigGlobal :size="currentSize">
    <RouterView :class="greyMode ? `${prefixCls}-grey-mode` : ''" />
    <routerSearch />
  </ConfigGlobal>
</template>
<style lang="scss">
$prefix-cls: #{$namespace}-app;

.size {
  width: 100%;
  height: 100%;
}

html,
body {
  @extend .size;

  padding: 0 !important;
  margin: 0;
  overflow: hidden;

  #app {
    @extend .size;
  }
}

.#{$prefix-cls}-grey-mode {
  filter: grayscale(100%);
}

@media (display-mode: window-controls-overlay) {
  .el-drawer:is(.ltr, .rtl, .ttb) {
    padding-top: var(--app-window-top, 0px);
  }
}
</style>
