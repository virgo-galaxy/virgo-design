import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const paginationApiZhCN = {
  api: {
    'pagination-labels.properties.navigation.description': '分页导航区域的无障碍名称。',
    'pagination-labels.properties.previous.description': '当前页码，从 1 开始。',
    'pagination-labels.properties.next.description': '当前每页条数。',
    'pagination-labels.properties.page.description': '生成数字页码按钮的无障碍标签。',
    'pagination-labels.properties.jump-backward.description': '向前跳过一组页面的操作标签。',
    'pagination-labels.properties.jump-forward.description': '向后跳过一组页面的操作标签。',
    'pagination-labels.properties.page-size.description': '每页条数选择器的标签。',
    'pagination-labels.properties.items-per-page.description': '格式化每页条数选项。',
    'pagination-labels.properties.jump-to.description': '跳转页码输入框的标签。',
    'pagination-labels.properties.page-unit.description': '页码旁显示的单位。',
    'pagination-labels.properties.total.description': '格式化总数和当前显示范围，包含首尾两项。',
    'pagination-props.properties.show-total.description': '显示总数或自定义当前范围的摘要。',
    'pagination-props.properties.show-size-changer.description': '显示每页条数选择器。',
    'pagination-props.properties.show-quick-jumper.description': '显示指定页码的跳转输入框。',
    'pagination-props.properties.previous-label.description': '上一页按钮的可见内容。',
    'pagination-props.properties.next-label.description': '下一页按钮的可见内容。',
    'pagination-props.properties.on-change.description': '同时报告请求的页码和每页条数。',
    'pagination-props.properties.disabled.description': '启用后禁止交互。',
    'pagination-props.properties.page.description': '受控页码，从 1 开始。',
    'pagination-props.properties.total.description': '所有页面的条目总数。',
    'pagination-props.properties.default-page.description': '初始页码，从 1 开始。',
    'pagination-props.properties.page-size.description': '受控的每页条数。',
    'pagination-props.properties.default-page-size.description': '初始每页条数。',
    'pagination-props.properties.selected-count.description':
      '跨页已选条目数，追加在总数后；未传入或为零时隐藏。',
    'pagination-labels.properties.selected.description':
      '已选数量的后缀文案，仅在 selectedCount 大于零时追加到总数后。',
    'pagination-props.properties.size.description': '页码、每页条数选择与快速跳转的尺寸。',
    'pagination-props.properties.align.description': '可用宽度内的对齐方式。',
    'pagination-props.properties.show-all.description':
      '同时启用总数、每页条数和快速跳转；各独立开关优先。',
    'pagination-props.properties.page-size-options.description':
      '正整数选项，始终包含当前每页条数。',
    'pagination-props.properties.labels.description': '可见文案与无障碍名称，默认为英文。',
  },
} satisfies ApiDescriptionResources[string];
