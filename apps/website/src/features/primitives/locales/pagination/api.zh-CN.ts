import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const paginationApiZhCN = {
  api: {
    'pagination-state.properties.page.description': '当前页码，从 1 开始。',
    'pagination-state.properties.page-size.description': '当前每页条数。',
    'pagination-state.properties.page-count.description': '可用总页数。',
    'pagination-state.properties.total.description': '所有页面的条目总数。',
    'pagination-state.properties.range.description': '当前首尾条目序号，无数据时为 [0, 0]。',
    'pagination-state.properties.items.description': '按显示顺序排列的页码与省略标记。',
    'pagination-state.properties.disabled.description': '启用后禁止交互。',
    'pagination-state.properties.set-page.description': '请求跳转到指定页码，从 1 开始。',
    'pagination-props.properties.total.description': '所有页面的条目总数。',
    'pagination-props.properties.page.description': '受控页码，从 1 开始。',
    'pagination-props.properties.default-page.description': '初始页码，从 1 开始。',
    'pagination-props.properties.page-size.description': '受控的每页条数。',
    'pagination-props.properties.default-page-size.description': '初始每页条数。',
    'pagination-props.properties.on-change.description': '同时报告请求的页码和每页条数。',
    'pagination-props.properties.disabled.description': '启用后禁止交互。',
    'pagination-props.properties.children.description': '分页控件或接收当前状态的渲染函数。',
    'pagination-item-props.properties.page.description': '此操作要跳转到的目标页码。',
    'pagination-state.properties.set-page-size.description':
      '在一次变更通知中改变每页条数并返回第一页。',
    'pagination-item-props.properties.current.description':
      '仅数字条目代表当前页面，上一页 / 下一页或跳转操作不代表当前页面。',
  },
} satisfies ApiDescriptionResources[string];
