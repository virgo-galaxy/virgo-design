import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const dropdownApiZhCN = {
  api: {
    'dropdown-props.properties.size.description': '内置控件的尺寸规格。',
    'dropdown-props.properties.open.description': '受控的显示状态。',
    'dropdown-props.properties.default-open.description': '未传 open 时的初始显示状态。',
    'dropdown-props.properties.on-open-change.description': '组件请求打开或关闭时调用。',
    'dropdown-props.properties.disabled.description': '启用后禁止交互。',
    'dropdown-text-trigger-props.properties.icon-only.description':
      '带可见标签的触发器使用文字布局。',
    'dropdown-text-trigger-props.properties.variant.description': '内置按钮的视觉样式。',
    'dropdown-text-trigger-props.properties.danger.description': '标识需要谨慎执行的危险操作。',
    'dropdown-icon-trigger-props.properties.variant.description': '内置按钮的视觉样式。',
    'dropdown-icon-trigger-props.properties.danger.description': '标识需要谨慎执行的危险操作。',
    'dropdown-trigger-props.description': '设置 iconOnly 后须通过 aria-label 提供无障碍名称。',
    'dropdown-trigger-props.properties.variant.description': '内置按钮的视觉样式。',
    'dropdown-trigger-props.properties.danger.description': '标识需要谨慎执行的危险操作。',
    'dropdown-content-props.properties.arrow.description': '显示指向触发器的装饰箭头。',
    'dropdown-content-props.properties.offset.description': '触发器与浮层之间的像素间距。',
    'dropdown-item-props.properties.icon.description': '标签前的装饰图标。',
    'dropdown-item-props.properties.danger.description': '标识需要谨慎执行的危险操作。',
    'dropdown-button-props.properties.menu-icon.description': '分离按钮中独立菜单触发器上的图标。',
    'dropdown-button-props.properties.variant.description': '内置按钮的视觉样式。',
    'dropdown-button-props.properties.danger.description': '标识需要谨慎执行的危险操作。',
    'dropdown-props.properties.trigger.description': '指针激活方式；两种模式均支持键盘与触摸激活。',
    'dropdown-trigger-props.properties.render.description':
      '自定义按钮渲染；须转发全部传入属性及 ref。',
    'dropdown-text-trigger-props.properties.render.description':
      '自定义按钮渲染；须转发全部传入属性及 ref。',
    'dropdown-icon-trigger-props.properties.render.description':
      '自定义按钮渲染；须转发全部传入属性及 ref。',
    'dropdown-trigger-props.properties.indicator.description':
      '装饰性后置图标；false 隐藏图标，默认使用 ChevronDownIcon。',
    'dropdown-trigger-props.properties.icon-only.description':
      '使用方形纯图标按钮，并提供无障碍名称。',
    'dropdown-trigger-props.properties.aria-label.description': '为按钮提供无障碍名称。',
    'dropdown-text-trigger-props.properties.indicator.description':
      '装饰性后置图标；false 隐藏图标，默认使用 ChevronDownIcon。',
    'dropdown-icon-trigger-props.properties.icon-only.description':
      '使用方形纯图标按钮，并提供无障碍名称。',
    'dropdown-icon-trigger-props.properties.aria-label.description': '为按钮提供无障碍名称。',
    'dropdown-icon-trigger-props.properties.indicator.description':
      '装饰性后置图标；false 隐藏图标，默认使用 ChevronDownIcon。',
    'dropdown-content-props.properties.placement.description':
      '首选物理位置；在视口边缘翻转与偏移。',
    'dropdown-item-props.properties.checked.description':
      '提供 checked 时，条目变为 menuitemradio。',
    'dropdown-item-props.properties.on-select.description': '阻止事件默认行为可保持菜单打开。',
    'dropdown-button-props.properties.menu-label.description': '独立菜单按钮的无障碍标签。',
  },
} satisfies ApiDescriptionResources[string];
