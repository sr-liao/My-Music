<script lang="tsx">
import { defineComponent, computed, Teleport } from 'vue'
import type { PropType } from 'vue'
import { Message } from '@/layout/components/Message'
import { Collapse } from '@/layout/components/Collapse'
import { UserInfo } from '@/layout/components/UserInfo'
import { Screenfull } from '@/layout/components/Screenfull'
import { Breadcrumb } from '@/layout/components/Breadcrumb'
import RouterSearch from '@/components/RouterSearch/index.vue'
import TenantVisit from '@/layout/components/TenantVisit/index.vue'
import { useSetting } from '@/layout/components/Setting'
import { useAppStore } from '@/store/modules/app'
import { useDesign } from '@/hooks/web/useDesign'
import { Icon } from '@/components/Icon'
import { checkPermi } from '@/utils/permission'
import { isHorizontalMenuLayout, isMixedNavLayout, isTwoColumnLayout } from '@/utils/layout'

const { getPrefixCls, variables } = useDesign()

const prefixCls = getPrefixCls('tool-header')

const appStore = useAppStore()

// 面包屑
const breadcrumb = computed(() => appStore.getBreadcrumb)

// 折叠图标
const hamburger = computed(() => appStore.getHamburger)

// 全屏图标
const screenfull = computed(() => appStore.getScreenfull)

// 搜索图片
const search = computed(() => appStore.search)

// 布局
const layout = computed(() => appStore.getLayout)

// 消息图标
const message = computed(() => appStore.getMessage)

// 是否隐藏全局设置入口，仅 VITE_HIDE_GLOBAL_SETTING 为 'true' 时隐藏
const hideSetting = import.meta.env.VITE_HIDE_GLOBAL_SETTING === 'true'

// 租户切换权限
const hasTenantVisitPermission = computed(
  () => import.meta.env.VITE_APP_TENANT_ENABLE === 'true' && checkPermi(['system:tenant:visit'])
)

export default defineComponent({
  name: 'ToolHeader',
  props: {
    titlebarNavigation: Object as PropType<HTMLElement>,
    titlebarActions: Object as PropType<HTMLElement>
  },
  setup(props) {
    const { t } = useI18n()
    const { openSetting } = useSetting()
    const showSidebarControl = computed(
      () => !isHorizontalMenuLayout(layout.value) || isMixedNavLayout(layout.value)
    )
    const showBreadcrumb = computed(() => !isHorizontalMenuLayout(layout.value))

    return () => (
      <div
        id={`${variables.namespace}-tool-header`}
        class={[
          prefixCls,
          'relative px-[var(--top-tool-p-x)] flex items-center justify-between',
          props.titlebarActions ? 'h-0' : 'h-[var(--top-tool-height)]',
          // 暗色底色：默认主题跟随头部色，已保存自定义头部色时为 --el-bg-color（由 app store 内联）
          'dark:bg-[var(--top-tool-dark-bg-color)]'
        ]}
      >
        {showSidebarControl.value || showBreadcrumb.value ? (
          <Teleport to={props.titlebarNavigation ?? 'body'} disabled={!props.titlebarNavigation}>
            <div class="h-full flex items-center">
              {showSidebarControl.value && hamburger.value && !isTwoColumnLayout(layout.value) ? (
                <Collapse class="header-action" color="var(--top-header-text-color)"></Collapse>
              ) : undefined}
              {showBreadcrumb.value && breadcrumb.value ? (
                <Breadcrumb class="lt-md:hidden"></Breadcrumb>
              ) : undefined}
            </div>
          </Teleport>
        ) : undefined}
        <Teleport to={props.titlebarActions ?? 'body'} disabled={!props.titlebarActions}>
          <div
            class={[
              'h-full flex items-center',
              props.titlebarActions ? 'flex-wrap' : { 'ml-auto': props.titlebarNavigation }
            ]}
          >
            {hasTenantVisitPermission.value ? <TenantVisit /> : undefined}
            {/* 项目配置为原生 button，可键盘聚焦并带可访问名称 */}
            {hideSetting ? undefined : (
              <button
                type="button"
                class={['v-setting header-action', `${prefixCls}__action`]}
                title={t('setting.projectSetting')}
                aria-label={t('setting.projectSetting')}
                onClick={openSetting}
              >
                <Icon color="var(--top-header-text-color)" size={18} icon="ep:setting" />
              </button>
            )}
            {screenfull.value ? (
              <Screenfull class="header-action" color="var(--top-header-text-color)"></Screenfull>
            ) : undefined}
            {search.value ? (
              <RouterSearch isModal={false} color="var(--top-header-text-color)" />
            ) : undefined}
            {message.value ? (
              <Message class="header-action" color="var(--top-header-text-color)"></Message>
            ) : undefined}
            <UserInfo></UserInfo>
          </div>
        </Teleport>
      </div>
    )
  }
})
</script>

<style lang="scss" scoped>
$prefix-cls: #{$namespace}-tool-header;

.#{$prefix-cls} {
  transition: left var(--transition-time-02);
}

// :where 不增加优先级，只重置原生 button 默认样式；高度、内边距、hover 仍由 header-action 决定，保留 focus outline
:where(.#{$prefix-cls}__action) {
  padding: 0;
  font: inherit;
  color: inherit;
  background: transparent;
  border: 0;
}
</style>
