import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const breadcrumbApiZhCN = {
  api: {
    'breadcrumb-current-item-props.properties.href.description': '当前页不设置链接地址。',
    'breadcrumb-current-item-props.properties.render.description': '当前页使用不可交互的文字标签。',
    'breadcrumb-item-props.properties.render.description':
      '路由适配函数，需要将属性、内容和 ref 转发给原生链接。',
    'breadcrumb-link-item-props.properties.render.description':
      '路由适配函数，需要将属性、内容和 ref 转发给原生链接。',
    'breadcrumb-props.properties.children.description': '按路径顺序渲染的面包屑条目。',
    'breadcrumb-props.properties.separator.description': '条目之间的装饰内容。',
    'breadcrumb-link-item-props.properties.href.description': '原生链接目标。',
    'breadcrumb-link-item-props.properties.children.description': '可见条目内容。',
    'breadcrumb-current-item-props.properties.children.description': '可见的当前页面内容。',
    'breadcrumb-item-props.properties.href.description': '原生链接目标。',
    'breadcrumb-item-props.properties.children.description': '可见条目内容。\n可见的当前页面内容。',
  },
} satisfies ApiDescriptionResources[string];
