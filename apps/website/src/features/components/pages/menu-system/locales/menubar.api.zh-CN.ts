import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const menubarApiZhCN = {
  api: {
    'menubar-content-props.properties.align-offset.description':
      '浮层限制在视口内之前的交叉轴偏移量，单位为像素。正值向右或向下移动。',
    'menubar-props.properties.size.description': '内置控件的尺寸规格。',
    'menubar-props.properties.default-value.description': '初始展开的顶层菜单，null 表示全部关闭。',
    'menubar-props.properties.on-value-change.description':
      '报告新展开的菜单，全部关闭时传回 null。',
    'menubar-menu-props.properties.value.description': '在菜单栏中标识该顶层菜单。',
    'menubar-trigger-props.properties.render.description': '自定义触发器，需转发按钮属性和引用。',
    'menubar-content-props.properties.placement.description':
      '首选弹层位置；会自动翻转和偏移以保持在视口内。',
    'menubar-content-props.properties.offset.description': '锚点与弹层之间的距离，单位为像素。',
    'menubar-menu-props.properties.disabled.description': '禁用菜单打开操作。',

    'menubar-props.properties.value.description': '打开的顶层菜单值；null 关闭全部菜单。',
  },
} satisfies ApiDescriptionResources[string];
