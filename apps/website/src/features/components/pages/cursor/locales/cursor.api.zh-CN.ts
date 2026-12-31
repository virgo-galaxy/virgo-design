import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const cursorApiZhCN = {
  api: {
    'cursor-follower-props.properties.placement.description': '相对于指针的首选方向和对齐方式。',
    'cursor-pointer.properties.subscribe.description': '订阅指针快照并返回取消订阅函数。',
    'cursor-pointer.properties.follow.description': '设置哪些浮层跟随指针。',
    'cursor-pointer.properties.scope-ref.description': '指向此指针作用域容器的引用。',
    'cursor-snapshot.properties.x.description': '指针横坐标，单位为 CSS 像素。',
    'cursor-snapshot.properties.y.description': '指针纵坐标，单位为 CSS 像素。',
    'cursor-snapshot.properties.active.description': '当前作用域是否接管指针反馈。',
    'cursor-snapshot.properties.visible.description': '当前是否显示光标图形。',
    'cursor-snapshot.properties.pointer-type.description': '指针事件报告的设备类型。',
    'cursor-snapshot.properties.buttons.description': '当前按下的指针按键位掩码。',
    'cursor-provider-props.properties.cursor.description': '在指针位置绘制的自定义图形。',
    'cursor-provider-props.properties.follow.description': '设置哪些浮层跟随指针。',
    'cursor-provider-props.properties.disabled.description': '启用后禁止交互。',
    'cursor-follower-props.properties.offset.description': '与指针的间距，单位为像素。',
    'cursor-follower-props.properties.offset-x.description': '水平锚点调整量，单位为像素。',
    'cursor-follow-options.properties.tooltip.description':
      '允许后代 Tooltip 跟随鼠标悬停，键盘聚焦仍锚定元素。',
    'cursor-pointer.properties.get-snapshot.description':
      '稳定的外部存储。在 effect 中订阅，获取每帧合并的更新，无需 React 重新渲染。',
    'cursor-pointer.properties.reset.description':
      '隐藏并重置全部指针反馈，例如在客户端导航之前调用。',
    'cursor-provider-props.properties.size.description':
      '默认 Virgo 外观：sm=16px、md=20px、lg=24px。自定义外观自行设置尺寸。',
    'cursor-provider-props.properties.reset-key.description':
      '此值变化时重置反馈；SPA 导航可传入路由的 location key。',
    'cursor-provider-props.properties.hotspot.description': '自定义视觉内与指针重合的像素坐标。',
    'cursor-provider-props.properties.visual-class-name.description':
      '应用到 portal 中非交互视觉层的 class。',
    'cursor-visual-props.properties.size.description': 'sm=16px、md=20px、lg=24px。',
  },
} satisfies ApiDescriptionResources[string];
