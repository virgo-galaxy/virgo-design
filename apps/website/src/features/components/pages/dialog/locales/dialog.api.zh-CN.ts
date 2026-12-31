import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const dialogApiZhCN = {
  api: {
    'dialog-props.properties.open.description': '受控的显示状态。',
    'dialog-props.properties.default-open.description': '未传 open 时的初始显示状态。',
    'dialog-props.properties.on-open-change.description': '组件请求打开或关闭时调用。',
    'dialog-root-props.properties.open.description': '受控的显示状态。',
    'dialog-root-props.properties.default-open.description': '未传 open 时的初始显示状态。',
    'dialog-root-props.properties.on-open-change.description': '组件请求打开或关闭时调用。',
    'dialog-portal-props.properties.children.description': '挂载到传送容器的遮罩和内容。',
    'dialog-content-props.properties.on-open-auto-focus.description':
      '阻止默认行为可自行指定初始焦点。',
    'dialog-content-props.properties.on-close-auto-focus.description':
      '阻止默认行为可自行恢复焦点。',
    'dialog-content-props.properties.on-escape-key-down.description':
      '阻止默认行为可让 Esc 保持对话框打开。',
    'dialog-content-props.properties.on-pointer-down-outside.description':
      '阻止默认行为可忽略外部按下操作。',
    'dialog-props.properties.modal.description': '打开时阻止与对话框外部内容交互。',
    'dialog-root-props.properties.modal.description': '打开时阻止与对话框外部内容交互。',
    'dialog-trigger-props.properties.variant.description':
      '未提供自定义 render 时的 Virgo Button 样式。',
    'dialog-trigger-props.properties.size.description':
      '未提供自定义 render 时的 Virgo Button 尺寸。',
    'dialog-trigger-props.properties.render.description':
      '渲染自定义按钮，转发全部提供的属性与 ref。',
    'dialog-content-props.properties.size.description': '对话框面板的宽度与内部间距。',
    'dialog-close-props.properties.variant.description':
      '未提供自定义 render 时的 Virgo Button 样式。',
    'dialog-close-props.properties.size.description':
      '未提供自定义 render 时的 Virgo Button 尺寸。',
    'dialog-close-props.properties.render.description':
      '渲染自定义按钮，转发全部提供的属性与 ref。',
  },
} satisfies ApiDescriptionResources[string];
