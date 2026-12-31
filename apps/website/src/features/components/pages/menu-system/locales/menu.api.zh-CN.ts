import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const menuApiZhCN = {
  api: {
    'menu-content-props.properties.align-offset.description':
      '浮层限制在视口内之前的交叉轴偏移量，单位为像素。正值向右或向下移动。',
    'menu-radio-group-props.properties.value.description': '受控的菜单单选项值。',
    'menu-radio-group-props.properties.default-value.description': '初始选中的菜单单选项值。',
    'menu-radio-group-props.properties.on-value-change.description':
      '选中新的菜单单选项时传回其值。',
    'menu-props.properties.size.description': '内置控件的尺寸规格。',
    'menu-trigger-props.properties.variant.description': '内置按钮的视觉样式。',
    'menu-trigger-props.properties.render.description': '自定义触发器，需转发按钮属性和引用。',
    'menu-item-visual-props.properties.icon.description': '标签前的装饰图标。',
    'menu-item-visual-props.properties.danger.description': '标识需要谨慎执行的危险操作。',
    'menu-item-props.properties.icon.description': '标签前的装饰图标。',
    'menu-item-props.properties.danger.description': '标识需要谨慎执行的危险操作。',
    'menu-checkbox-item-props.properties.checked.description': '受控勾选状态，支持部分选中。',
    'menu-checkbox-item-props.properties.default-checked.description':
      '非受控模式下的初始勾选状态。',
    'menu-checkbox-item-props.properties.on-checked-change.description': '用户切换勾选状态时调用。',
    'menu-checkbox-item-props.properties.icon.description': '标签前的装饰图标。',
    'menu-checkbox-item-props.properties.danger.description': '标识需要谨慎执行的危险操作。',
    'menu-radio-item-props.properties.value.description': '单选组内的唯一值。',
    'menu-radio-item-props.properties.icon.description': '标签前的装饰图标。',
    'menu-radio-item-props.properties.danger.description': '标识需要谨慎执行的危险操作。',
    'menu-submenu-trigger-props.properties.icon.description': '标签前的装饰图标。',
    'menu-submenu-trigger-props.properties.render.description':
      '自定义触发器，需转发按钮属性和引用。',
    'menu-group-props.properties.label.description': '可见的菜单分组标签。',
    'menu-content-props.properties.placement.description':
      '首选弹层位置；会自动翻转和偏移以保持在视口内。',
    'menu-content-props.properties.offset.description': '锚点与弹层之间的距离，单位为像素。',
    'menu-props.properties.open.description': '受控模式下的菜单显示状态。',
    'menu-props.properties.default-open.description': '非受控模式下的初始显示状态。',
    'menu-props.properties.on-open-change.description': '菜单显示状态变化时调用。',
    'menu-props.properties.disabled.description': '禁用菜单打开操作。',
    'menu-submenu-props.properties.open.description': '受控模式下的菜单显示状态。',
    'menu-submenu-props.properties.default-open.description': '非受控模式下的初始显示状态。',
    'menu-submenu-props.properties.on-open-change.description': '菜单显示状态变化时调用。',
    'menu-submenu-props.properties.disabled.description': '禁用菜单打开操作。',

    'menu-item-visual-props.properties.shortcut.description': '仅用于显示，不绑定快捷键。',
    'menu-item-props.properties.on-select.description': '使用 event.preventDefault() 取消选择。',
    'menu-item-props.properties.close-on-select.description':
      '操作默认使用 true，复选 / 单选条目默认使用 false。',
    'menu-item-props.properties.text-value.description':
      '富内容的搜索标签。UI 会排除快捷键显示文字。',
    'menu-item-props.properties.shortcut.description': '仅用于显示，不绑定快捷键。',
    'menu-checkbox-item-props.properties.on-select.description':
      '使用 event.preventDefault() 取消选择。',
    'menu-checkbox-item-props.properties.close-on-select.description':
      '操作默认使用 true，复选 / 单选条目默认使用 false。',
    'menu-checkbox-item-props.properties.text-value.description':
      '富内容的搜索标签。UI 会排除快捷键显示文字。',
    'menu-checkbox-item-props.properties.shortcut.description': '仅用于显示，不绑定快捷键。',
    'menu-radio-item-props.properties.on-select.description':
      '使用 event.preventDefault() 取消选择。',
    'menu-radio-item-props.properties.close-on-select.description':
      '操作默认使用 true，复选 / 单选条目默认使用 false。',
    'menu-radio-item-props.properties.text-value.description':
      '富内容的搜索标签。UI 会排除快捷键显示文字。',
    'menu-radio-item-props.properties.shortcut.description': '仅用于显示，不绑定快捷键。',
  },
} satisfies ApiDescriptionResources[string];
