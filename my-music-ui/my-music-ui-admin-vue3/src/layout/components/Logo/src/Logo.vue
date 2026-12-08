<script lang="ts" setup>
import { computed } from 'vue'
import { useAppStore } from '@/store/modules/app'
import { useDesign } from '@/hooks/web/useDesign'
import { appIconUrl } from '@/utils'
import { getLayoutRenderMode, isHeaderNavLayout } from '@/utils/layout'

defineOptions({ name: 'Logo' })

const props = withDefaults(
  defineProps<{
    // 紧凑模式：只显示图片、隐藏标题；默认 false，标题按布局与折叠规则显示
    compact?: boolean
  }>(),
  { compact: false }
)

const { getPrefixCls } = useDesign()

// 顶栏（非 classic 渲染模式）中的 Logo 加 `${prefixCls}--header` 修饰类，判断按芋道布局
const prefixCls = getPrefixCls('logo')

const appStore = useAppStore()

const title = computed(() => appStore.getTitle)

const layout = computed(() => appStore.getLayout)

const collapse = computed(() => appStore.getCollapse)
const isClassic = computed(() => getLayoutRenderMode(layout.value) === 'classic')

// 标题显隐只由当前布局与折叠状态决定：顶部 Logo（非 classic）始终显示，
// 侧栏 Logo（classic）随折叠隐藏；不依赖挂载时机与切换历史；compact 时始终隐藏
const show = computed(() => !props.compact && (!isClassic.value || !collapse.value))
const animateTitle = computed(() => !props.compact && isClassic.value && !appStore.getMobile)
</script>

<template>
  <div>
    <!-- 标题隐藏（compact 或侧栏折叠）时链接仅剩图片，以 aria-label 保留可访问名称 -->
    <router-link
      :aria-label="title"
      :class="[
        prefixCls,
        isClassic ? 'justify-center' : `${prefixCls}--header`,
        'flex !h-[var(--logo-height)] min-w-0 items-center cursor-pointer px-10px relative decoration-none overflow-hidden'
      ]"
      to="/"
    >
      <img
        :class="['flex-none', isClassic ? 'h-32px w-32px' : 'h-38px w-38px']"
        :src="appIconUrl"
      />
      <div
        v-if="show || animateTitle"
        :aria-hidden="!show"
        :class="[
          'min-w-0 truncate font-600 tracking-[-0.01em]',
          isClassic ? 'ml-12px text-14px' : 'ml-10px text-15px',
          {
            [`${prefixCls}__title--animated`]: animateTitle,
            [`${prefixCls}__title--collapsed`]: animateTitle && !show,
            'text-[var(--logo-title-text-color)]': isClassic,
            'text-[var(--top-header-text-color)]':
              getLayoutRenderMode(layout) === 'topLeft' ||
              isHeaderNavLayout(layout) ||
              getLayoutRenderMode(layout) === 'cutMenu'
          }
        ]"
      >
        {{ title }}
      </div>
    </router-link>
  </div>
</template>

<style lang="scss" scoped>
.#{$namespace}-logo__title--animated {
  max-width: calc(var(--left-menu-max-width) - 64px);
  transition-property: max-width, margin-left, opacity;
  transition-duration: var(--sidebar-transition-duration);
}

.#{$namespace}-logo__title--collapsed {
  max-width: 0;
  margin-left: 0;
  opacity: 0;
}
</style>
