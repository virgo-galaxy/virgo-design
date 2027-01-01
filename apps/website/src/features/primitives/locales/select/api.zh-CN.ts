import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const selectApiZhCN = {
  api: {
    'select-content-props.properties.align-offset.description':
      '浮层限制在视口内之前的交叉轴偏移量，单位为像素。正值向右或向下移动。',
    'select-props.properties.typeahead-on-trigger.description':
      '单选列表收起时，在触发按钮上输入标签前缀即可选值。',
    'select-option-props.properties.text-value.description':
      '为含图标或自定义内容的选项指定键盘匹配文本，默认使用标签文字。',
    'select-content-props.properties.align-item-with-trigger.description':
      '用方向键打开时聚焦当前选项。向上或向下展开且空间足够时，选中项与触发按钮居中对齐。',
    'select-state.properties.multiple.description': '区分单选值和多选值数组。',
    'select-state.properties.value.description': '当前选中值。单选时可能为空。',
    'select-props.properties.children.description': '此选择器的触发器与选项。',
    'select-props.properties.value.description': '与选项匹配的受控值。',
    'select-props.properties.default-value.description': '非受控模式下的初始选中值。',
    'select-props.properties.on-value-change.description': '选中新选项时传回其值。',
    'select-props.properties.open.description': '受控的显示状态。',
    'select-props.properties.default-open.description': '未传 open 时的初始显示状态。',
    'select-props.properties.on-open-change.description': '组件请求打开或关闭时调用。',
    'select-props.properties.disabled.description': '启用后禁止交互。',
    'select-props.properties.name.description': '表单字段名。多选时同一字段名提交多个值。',
    'select-multiple-props.properties.children.description': '此选择器的触发器与选项。',
    'select-multiple-props.properties.disabled.description': '启用后禁止交互。',
    'select-multiple-props.properties.name.description': '表单字段名。多选时同一字段名提交多个值。',
    'select-multiple-props.properties.open.description': '受控的显示状态。',
    'select-multiple-props.properties.default-open.description': '未传 open 时的初始显示状态。',
    'select-multiple-props.properties.on-open-change.description': '组件请求打开或关闭时调用。',
    'select-content-props.properties.offset.description': '触发器与浮层之间的像素间距。',
    'select-option-props.properties.value.description': '此选项的唯一标识。',
    'select-option-props.properties.disabled.description': '禁止选择此项，键盘导航时跳过。',
    'select-multiple-props.properties.value.description': '受控选中值，空数组表示没有选择。',
    'select-multiple-props.properties.default-value.description': '初始选中值。',
    'select-multiple-props.properties.on-value-change.description': '勾选选项或移除选中值时调用。',
    'select-multiple-props.properties.id.description': '应用到交互触发器的标识。',
    'select-multiple-props.properties.read-only.description':
      '保留聚焦能力，同时阻止打开列表或改变选择。',
    'select-remove-props.properties.value.description': '要移除的选中值，移除后聚焦触发器。',

    'select-content-props.properties.placement.description':
      '优先展开方向；空间不足时自动翻转并约束在视口内。',

    'select-props.properties.read-only.description': '保留聚焦能力，同时阻止打开列表或改变选择。',

    'select-props.properties.id.description': '应用到交互触发器的标识。',
  },
} satisfies ApiDescriptionResources[string];
