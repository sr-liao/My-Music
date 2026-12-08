<script lang="tsx">
import { computed, defineComponent, ref, shallowRef, unref, watch } from 'vue'
import { onClickOutside, useElementSize, useMediaQuery } from '@vueuse/core'
import { useAppStore } from '@/store/modules/app'
import { useLockStore } from '@/store/modules/lock'
import { Backtop } from '@/components/Backtop'
import { Setting } from '@/layout/components/Setting'
import { useRenderLayout } from './components/useRenderLayout'
import { useDesign } from '@/hooks/web/useDesign'
import { getLayoutRenderMode } from '@/utils/layout'
import { Icon } from '@/components/Icon'

const { getPrefixCls } = useDesign()

const prefixCls = getPrefixCls('layout')

const appStore = useAppStore()

// 是否是移动端
const mobile = computed(() => appStore.getMobile)

// 菜单折叠
const collapse = computed(() => appStore.getCollapse)

const layout = computed(() => appStore.getLayout)

// 是否隐藏全局设置，仅 VITE_HIDE_GLOBAL_SETTING 为 'true' 时隐藏
const hideSetting = import.meta.env.VITE_HIDE_GLOBAL_SETTING === 'true'

const handleClickOutside = () => {
  appStore.setCollapse(true)
}

const renderLayout = (
  titlebarLogo?: HTMLElement,
  titlebarNavigation?: HTMLElement,
  titlebarActions?: HTMLElement
) => {
  const { renderClassic, renderTopLeft, renderTop, renderCutMenu } = useRenderLayout()
  switch (getLayoutRenderMode(unref(layout))) {
    case 'classic':
      return renderClassic(titlebarLogo, titlebarNavigation, titlebarActions)
    case 'topLeft':
      return renderTopLeft()
    case 'top':
      return renderTop()
    case 'cutMenu':
      return renderCutMenu()
    default:
      break
  }
}

export default defineComponent({
  name: 'Layout',
  setup() {
    const { t } = useI18n()
    const lockStore = useLockStore()
    const overlay = useMediaQuery('(display-mode: window-controls-overlay)')
    const showTitlebar = computed(
      () =>
        overlay.value &&
        !mobile.value &&
        !lockStore.getLockInfo?.isLock &&
        getLayoutRenderMode(layout.value) === 'classic'
    )
    const titlebar = shallowRef<HTMLElement>()
    const titlebarLogo = shallowRef<HTMLElement>()
    const titlebarNavigation = shallowRef<HTMLElement>()
    const titlebarActions = shallowRef<HTMLElement>()
    const actionContainer = shallowRef<HTMLElement>()
    const overflowButton = shallowRef<HTMLButtonElement>()
    const { width: titlebarWidth } = useElementSize(titlebar)
    const { width: logoWidth } = useElementSize(titlebarLogo)
    const { width: actionsWidth } = useElementSize(titlebarActions)
    const actionsOverflow = computed(
      () => actionsWidth.value + logoWidth.value + 136 > titlebarWidth.value
    )
    const actionsOpen = ref(false)

    onClickOutside(actionContainer, () => (actionsOpen.value = false), { ignore: ['.el-popper'] })
    watch([showTitlebar, actionsOverflow], () => {
      actionsOpen.value = false
    })

    return () => (
      <section
        style={
          showTitlebar.value && titlebarActions.value
            ? { '--layout-toolbar-height': '0px' }
            : undefined
        }
        class={[
          prefixCls,
          `${prefixCls}__${layout.value}`,
          `${prefixCls}__${getLayoutRenderMode(layout.value)}`,
          'w-[100%] h-[100%] relative',
          {
            [`${prefixCls}__classic--collapsed`]:
              getLayoutRenderMode(layout.value) === 'classic' && collapse.value
          }
        ]}
      >
        {showTitlebar.value ? (
          <div ref={titlebar} class={['app-layout-titlebar', `${prefixCls}__titlebar`]}>
            <div ref={titlebarLogo} class={`${prefixCls}__titlebar-logo`}></div>
            <div ref={titlebarNavigation} class={`${prefixCls}__titlebar-navigation`}></div>
            <div
              ref={actionContainer}
              class={`${prefixCls}__titlebar-actions`}
              onKeydown={(event: KeyboardEvent) => {
                if (event.key === 'Escape' && actionsOpen.value) {
                  actionsOpen.value = false
                  overflowButton.value?.focus()
                }
              }}
            >
              {actionsOverflow.value ? (
                <button
                  ref={overflowButton}
                  type="button"
                  class={`header-action ${prefixCls}__titlebar-more`}
                  aria-label={t('action.more')}
                  aria-expanded={actionsOpen.value}
                  aria-controls="app-titlebar-actions"
                  onClick={() => (actionsOpen.value = !actionsOpen.value)}
                >
                  <Icon icon="ep:more-filled" size={18} />
                </button>
              ) : undefined}
              <div
                id="app-titlebar-actions"
                ref={titlebarActions}
                inert={actionsOverflow.value && !actionsOpen.value}
                class={[
                  `${prefixCls}__titlebar-tools`,
                  {
                    [`${prefixCls}__titlebar-tools--popup`]: actionsOverflow.value,
                    [`${prefixCls}__titlebar-tools--hidden`]:
                      actionsOverflow.value && !actionsOpen.value
                  }
                ]}
              ></div>
            </div>
          </div>
        ) : undefined}
        {/* 移动端遮罩用原生 button，可键盘聚焦并带可访问名称 */}
        {mobile.value && !collapse.value ? (
          <button
            aria-label={t('layout.closeNavigation')}
            class={[
              `${prefixCls}__mask`,
              'absolute left-0 top-0 z-99 h-full w-full bg-[var(--el-color-black)] opacity-30'
            ]}
            type="button"
            onClick={handleClickOutside}
          ></button>
        ) : undefined}

        {renderLayout(
          showTitlebar.value ? titlebarLogo.value : undefined,
          showTitlebar.value ? titlebarNavigation.value : undefined,
          showTitlebar.value ? titlebarActions.value : undefined
        )}

        <Backtop></Backtop>

        {hideSetting ? undefined : <Setting></Setting>}
      </section>
    )
  }
})
</script>

<style lang="scss" scoped>
$prefix-cls: #{$namespace}-layout;

.#{$prefix-cls} {
  background-color: var(--app-content-bg-color);

  &__classic {
    --layout-sidebar-width: var(--left-menu-max-width);

    transition: --layout-sidebar-width var(--sidebar-transition-duration);
  }

  &__classic--collapsed {
    --layout-sidebar-width: var(--left-menu-min-width);
  }

  &__sidebar {
    width: var(--layout-sidebar-width);

    > :deep(.#{$namespace}-menu),
    > :deep(.#{$prefix-cls}__sidebar-logo) {
      width: 100%;
      transition: none;
    }
  }

  &__main,
  &__toolbar--desktop-fixed {
    left: var(--layout-sidebar-width);
    width: calc(100% - var(--layout-sidebar-width));
  }

  // 只重置原生 button 默认盒模型，层级仍由上面的 class 决定；
  // 遮罩外观：半透明深色 + 轻度背景模糊（用背景色透明度代替 opacity，焦点框不被淡化）
  &__mask {
    padding: 0;
    margin: 0;
    background-color: rgb(15 23 42 / 45%);
    border: 0;
    opacity: 1;
    appearance: none;
    backdrop-filter: blur(2px);

    // 遮罩铺满且 html/body overflow: hidden，原生焦点框改为内缩才不被裁掉
    &:focus-visible {
      outline-offset: -4px;
    }
  }

  // 顶栏（header-nav / header-sidebar-nav / mixed-nav / sidebar-mixed-nav / header-mixed-nav）：
  // 浮于下方菜单与内容之上，以壳层阴影区分；尺寸、背景色仍由原 class 与主题变量决定
  &__topbar {
    z-index: 20;
    box-shadow: var(--layout-shadow);
  }

  // sidebar-nav 的顶部工具栏 + 标签栏容器（固定头部时浮于内容之上）
  &__toolbar {
    box-shadow: var(--layout-shadow);
  }

  @media (display-mode: window-controls-overlay) {
    &__titlebar {
      position: fixed;
      z-index: 22;
      top: env(titlebar-area-y, 0px);
      left: env(titlebar-area-x, 0px);
      display: grid;
      width: env(titlebar-area-width, 0px);
      height: calc(var(--app-window-top) - env(titlebar-area-y, 0px));
      padding-right: 8px;
      box-sizing: border-box;
      grid-template-columns:
        clamp(0px, calc(var(--layout-sidebar-width) - env(titlebar-area-x, 0px)), 100%)
        minmax(0, 1fr) auto;
      -webkit-app-region: drag;
      app-region: drag;
    }

    &__titlebar-logo,
    &__titlebar-navigation {
      min-width: 0;
      overflow: hidden;
    }

    &__titlebar-logo {
      > :deep(div) {
        display: grid;
        width: 100%;
        height: 100%;
        grid-template-columns: minmax(0, 1fr);
        place-items: center;
      }

      :deep(.#{$namespace}-logo) {
        width: fit-content;
        max-width: 100%;
        height: min(100%, var(--logo-height)) !important;
      }
    }

    &__titlebar-navigation {
      white-space: nowrap;
    }

    &__titlebar-actions {
      position: relative;
      display: flex;
      height: 100%;
    }

    &__titlebar-tools {
      display: flex;
      width: max-content;
      max-width: calc(100vw - 24px);
      -webkit-app-region: no-drag;
      app-region: no-drag;

      :deep(.header-action) {
        height: var(--top-tool-height);
      }
    }

    &__titlebar-tools--popup {
      position: absolute;
      z-index: 1;
      top: calc(100% + 6px);
      right: 0;
      padding: 4px;
      background: var(--el-bg-color-overlay);
      border: 1px solid var(--el-border-color-light);
      border-radius: 8px;
      box-shadow: var(--el-box-shadow-light);
    }

    &__titlebar-tools--hidden {
      visibility: hidden;
    }

    &__titlebar-more {
      padding: 0;
      color: var(--top-header-text-color);
      background: transparent;
      border: 0;
    }

    &__titlebar :deep(:is(a, button, .#{$elNamespace}-breadcrumb__inner.is-link)) {
      -webkit-app-region: no-drag;
      app-region: no-drag;
    }

    &::before,
    &__sidebar::before {
      position: absolute;
      z-index: 21; // Cover the portion of the toolbar shadow that reaches into the title bar.
      right: 0;
      bottom: 100%;
      left: 0;
      height: var(--app-window-top);
      pointer-events: none;
      content: '';
    }

    &::before {
      background-color: var(--app-titlebar-toolbar-color);
    }

    &__sidebar::before {
      box-sizing: border-box;
      background-color: var(--left-menu-bg-color);
      border-right: 1px solid var(--layout-border-color);
    }
  }

  // 移动端展开的侧栏抽屉阴影，宽度不变
  &__sidebar--mobile-open {
    box-shadow: 20px 0 50px rgb(15 23 42 / 25%);
  }
}
</style>
