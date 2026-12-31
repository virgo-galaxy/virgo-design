import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const tooltipApiZhCN = {
  api: {
    'tooltip-content-props.properties.align-offset.description':
      '浮层限制在视口内之前的交叉轴偏移量，单位为像素。正值向右或向下移动。',
    'tooltip-provider-props.properties.open-delay.description':
      '悬停显示的默认延迟毫秒数。键盘聚焦时立即显示。',
    'tooltip-props.properties.open.description': '受控的显示状态。',
    'tooltip-props.properties.default-open.description': '未传 open 时的初始显示状态。',
    'tooltip-props.properties.on-open-change.description': '组件请求打开或关闭时调用。',
    'tooltip-props.properties.disabled.description': '启用后禁止交互。',
    'tooltip-provider-props.properties.children.description': '共享这些默认样式的文字提示。',
    'tooltip-trigger-props.properties.variant.description': '内置按钮的视觉样式。',
    'tooltip-trigger-props.properties.size.description': '内置控件的尺寸规格。',
    'tooltip-content-props.properties.arrow.description': '显示指向触发器的装饰箭头。',
    'tooltip-content-props.properties.placement.description': '文字提示的首选方向与对齐方式。',
    'tooltip-content-props.properties.offset.description': '触发器与浮层之间的像素间距。',
    'tooltip-props.properties.anchor-ref.description':
      '受控提示可使用已有元素作为外部锚点；使用方处理悬停和聚焦。',
    'tooltip-content-props.properties.anchor-ref.description':
      '可指定定位元素；悬停、聚焦和无障碍描述仍由触发按钮负责。',
    'tooltip-provider-props.properties.size.description':
      '后代提示的默认内容密度，也适用于控件内置的提示。',
    'tooltip-provider-props.properties.arrow.description': '后代提示默认是否显示三角箭头。',
    'tooltip-props.properties.open-delay.description': '悬停延迟，单位为毫秒；键盘聚焦立即打开。',
    'tooltip-props.properties.close-on-click.description':
      '激活时关闭。设置为 false 时，在悬停或键盘聚焦期间保留动态反馈。',
    'tooltip-props.properties.smooth-transition.description':
      '在启用此选项的提示之间平滑切换；普通提示保留自身延迟与淡入淡出。',
    'tooltip-trigger-props.properties.render.description':
      '将全部提供的属性与 ref 转发到原生按钮。',
    'tooltip-content-props.properties.size.description':
      '内容密度，独立于 Tooltip.Trigger 的按钮尺寸。',
    'tooltip-content-props.properties.tone.description': '适配主题的语义颜色。',
  },
} satisfies ApiDescriptionResources[string];
