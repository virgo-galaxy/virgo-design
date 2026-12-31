import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const dropdownApiZhCN = {
  api: {
    'dropdown-props.properties.open.description': '受控的显示状态。',
    'dropdown-props.properties.default-open.description': '未传 open 时的初始显示状态。',
    'dropdown-props.properties.on-open-change.description': '组件请求打开或关闭时调用。',
    'dropdown-props.properties.disabled.description': '启用后禁止交互。',
    'dropdown-content-props.properties.offset.description': '触发器与浮层之间的像素间距。',
    'dropdown-props.properties.trigger.description': '指针激活方式；两种模式均支持键盘与触摸激活。',
    'dropdown-trigger-props.properties.render.description':
      '渲染自定义按钮，转发全部提供的属性与 ref。',
    'dropdown-content-props.properties.placement.description':
      '首选物理位置；在视口边缘翻转与偏移。',
    'dropdown-item-props.properties.checked.description':
      '提供 checked 时，条目变为 menuitemradio。',
    'dropdown-item-props.properties.on-select.description': '阻止事件默认行为可保持菜单打开。',
  },
} satisfies ApiDescriptionResources[string];
