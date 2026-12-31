import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const popoverApiZhCN = {
  api: {
    'popover-content-props.properties.align-offset.description':
      '浮层限制在视口内之前的交叉轴偏移量，单位为像素。正值向右或向下移动。',
    'popover-props.properties.open.description': '受控的显示状态。',
    'popover-props.properties.default-open.description': '未传 open 时的初始显示状态。',
    'popover-props.properties.on-open-change.description': '组件请求打开或关闭时调用。',
    'popover-props.properties.disabled.description': '启用后禁止交互。',
    'popover-content-props.properties.arrow.description': '显示指向触发器的装饰箭头。',
    'popover-props.properties.auto-focus.description':
      '展开时将焦点移入浮层；设为 false 时保留可编辑输入的焦点。',
    'popover-props.properties.anchor.description': '浮层相对于触发按钮或完整的根控件定位。',
    'popover-props.properties.trigger.description': '指针激活方式；两种模式均支持键盘与触摸点击。',
    'popover-props.properties.restore-focus-on-close.description':
      '程序关闭后将焦点返回触发器；Escape 始终返回焦点。',
    'popover-trigger-props.properties.variant.description':
      '未提供自定义 render 时的 Virgo Button 样式。',
    'popover-trigger-props.properties.size.description':
      '未提供自定义 render 时的 Virgo Button 尺寸。',
    'popover-trigger-props.properties.render.description': '提供转发原生属性与 ref 的按钮。',
    'popover-content-props.properties.placement.description':
      '逻辑 Start/End 对齐遵循触发器的文字方向。',
    'popover-content-props.properties.offset.description': '触发器与面板之间的间距，单位为像素。',
  },
} satisfies ApiDescriptionResources[string];
