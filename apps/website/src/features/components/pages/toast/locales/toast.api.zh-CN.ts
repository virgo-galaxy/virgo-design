import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const toastApiZhCN = {
  api: {
    'toast-props.properties.timer-key.description':
      '更改此键可重新开始自动关闭倒计时，保留当前消息节点。',
    'toast-root-props.properties.timer-key.description':
      '更改此键可重新开始自动关闭倒计时，保留当前消息节点。',
    'toast-options.properties.id.description': '重复使用同一 ID 会替换当前消息并重置计时器。',
    'toast-options.properties.description.description': '在消息下方显示的补充信息。',
    'toast-options.properties.appearance.description': '面板通知或适应内容宽度的紧凑提示。',
    'toast-options.properties.priority.description': '读屏播报优先级。',
    'toast-options.properties.duration.description': '自动关闭前的毫秒数。设为 0 可保持显示。',
    'toast-options.properties.icon.description': '替换状态图标。设为 false 可隐藏。',
    'toast-options.properties.intent.description': '决定图标和强调色的语义状态。',
    'toaster-props.properties.manager.description':
      '每个通知栈使用一个管理器。在渲染周期外或状态初始化函数中创建一次。',
    'toaster-props.properties.placement.description': '通知栈在视口中的位置。',
    'toaster-props.properties.portal.description':
      '将通知挂载到页面布局外并保留主题与方向，设为 false 时在原位置显示。',
    'toaster-props.properties.hotkey.description': '将焦点移入通知区域的快捷键。',
    'toast-provider-props.properties.children.description': '共享此提供器的通知和显示区域。',
    'toast-props.properties.intent.description': '决定图标和强调色的语义状态。',
    'toast-props.properties.open.description': '受控的显示状态。',
    'toast-props.properties.default-open.description': '未传 open 时的初始显示状态。',
    'toast-props.properties.on-open-change.description': '组件请求打开或关闭时调用。',
    'toast-root-props.properties.intent.description': '决定图标和强调色的语义状态。',
    'toast-root-props.properties.open.description': '受控的显示状态。',
    'toast-root-props.properties.default-open.description': '未传 open 时的初始显示状态。',
    'toast-root-props.properties.on-open-change.description': '组件请求打开或关闭时调用。',
    'toast-viewport-props.properties.placement.description': '通知堆栈在视口中的位置。',
    'toast-viewport-props.properties.portal.description':
      '将消息挂载到页面布局外，并继承主题和方向。设为 false 可在原位置渲染。',
    'toast-props.properties.appearance.description': '消息卡片或按内容宽度呈现的紧凑反馈。',
    'toast-root-props.properties.appearance.description': '消息卡片或按内容宽度呈现的紧凑反馈。',
    'toast-provider-props.properties.hotkey.description': '将焦点移入消息视口的键盘快捷键。',
    'toast-props.properties.icon.description': '覆盖状态图标；使用 false 隐藏图标。',
    'toast-props.properties.duration.description':
      '自动关闭延迟，单位为毫秒。使用 0 保持消息打开。',
    'toast-props.properties.priority.description': '播报优先级。',
    'toast-root-props.properties.icon.description': '覆盖状态图标；使用 false 隐藏图标。',
    'toast-root-props.properties.duration.description':
      '自动关闭延迟，单位为毫秒。使用 0 保持消息打开。',
    'toast-root-props.properties.priority.description': '播报优先级。',
    'toast-action-props.properties.render.description': '渲染自定义按钮，转发提供的属性与 ref。',
    'toast-close-props.properties.render.description': '渲染自定义按钮，转发提供的属性与 ref。',
  },
} satisfies ApiDescriptionResources[string];
