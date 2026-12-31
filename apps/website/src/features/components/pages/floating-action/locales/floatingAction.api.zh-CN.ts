import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const floatingActionApiZhCN = {
  api: {
    'floating-action-content-props.properties.align-offset.description':
      '浮层限制在视口内之前的交叉轴偏移量，单位为像素。正值向右或向下移动。',
    'floating-action-props.properties.leading-icon.description': '纯图标模式下不支持后置图标。',
    'floating-action-props.properties.trailing-icon.description': '纯图标模式下不支持后置图标。',
    'floating-action-group-props.properties.open.description': '受控的显示状态。',
    'floating-action-group-props.properties.default-open.description':
      '未传 open 时的初始显示状态。',
    'floating-action-group-props.properties.on-open-change.description':
      '组件请求打开或关闭时调用。',
    'floating-action-group-props.properties.disabled.description': '启用后禁止交互。',
    'floating-action-trigger-props.properties.variant.description': '内置按钮的视觉样式。',
    'floating-action-trigger-props.properties.size.description': '内置控件的尺寸规格。',
    'floating-action-group-props.properties.auto-focus.description':
      '展开时将焦点移入浮层；设为 false 时保留可编辑输入的焦点。',
    'floating-action-group-props.properties.anchor.description':
      '浮层相对于触发按钮或完整的根控件定位。',
    'floating-action-props.properties.aria-label.description':
      '操作没有可见文字标签，因此必须提供无障碍名称。',
    'floating-action-props.properties.children.description': '按钮唯一可见内容中的图标。',
    'floating-action-props.properties.size.description': '按钮视觉尺寸。',
    'floating-action-props.properties.variant.description': '按钮视觉样式。',
    'floating-action-group-props.properties.trigger.description':
      '指针激活方式；两种模式均支持键盘与触摸点击。',
    'floating-action-group-props.properties.restore-focus-on-close.description':
      '程序关闭后将焦点返回触发器；Escape 始终返回焦点。',
    'floating-action-trigger-props.properties.aria-label.description':
      '纯图标控件必须提供的无障碍名称。',
    'floating-action-trigger-props.properties.render.description':
      '提供转发原生属性与 ref 的按钮。',
    'floating-action-content-props.properties.placement.description':
      '逻辑 Start/End 对齐遵循触发器的文字方向。',
    'floating-action-content-props.properties.offset.description':
      '触发器与面板之间的间距，单位为像素。',
  },
} satisfies ApiDescriptionResources[string];
