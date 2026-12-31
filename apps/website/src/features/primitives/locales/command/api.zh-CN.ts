import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const commandApiZhCN = {
  api: {
    'command-props.properties.search.description': '受控搜索文本，独立于高亮命令。',
    'command-props.properties.default-search.description': '非受控模式下的初始搜索文本。',
    'command-props.properties.on-search-change.description': '用户编辑查询文本时调用。',
    'command-props.properties.value.description': '受控的高亮命令值。',
    'command-props.properties.default-value.description': '初始高亮的命令值。',
    'command-props.properties.on-value-change.description':
      '高亮项变化时调用。执行命令请使用 Item.onSelect。',
    'command-props.properties.filter.description': '判断命令是否匹配搜索文本和关键词。',
    'command-root-props.properties.search.description': '受控搜索文本，独立于高亮命令。',
    'command-root-props.properties.default-search.description': '非受控模式下的初始搜索文本。',
    'command-root-props.properties.on-search-change.description': '用户编辑查询文本时调用。',
    'command-root-props.properties.value.description': '受控的高亮命令值。',
    'command-root-props.properties.default-value.description': '初始高亮的命令值。',
    'command-root-props.properties.on-value-change.description':
      '高亮项变化时调用。执行命令请使用 Item.onSelect。',
    'command-root-props.properties.filter.description': '判断命令是否匹配搜索文本和关键词。',
    'command-group-props.properties.heading.description': '标识命令分组的可见标题。',
    'command-item-props.properties.value.description': '用于高亮和执行命令的唯一标识。',
    'command-item-props.properties.keywords.description': '此命令的附加搜索词。',
    'command-item-props.properties.disabled.description': '启用后禁止交互。',
    'command-item-props.properties.text-value.description': '富内容命令用于搜索的纯文本标签。',
    'command-item-props.properties.on-select.description': '用户通过键盘或指针执行该命令时调用。',
    'command-props.properties.should-filter.description': '禁用内置过滤，保留集合与键盘协议。',
    'command-root-props.properties.should-filter.description': '禁用内置过滤，保留集合与键盘协议。',
  },
} satisfies ApiDescriptionResources[string];
