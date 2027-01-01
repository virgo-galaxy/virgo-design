import type { ApiDescriptionResources } from '@/i18n/api-description-resources';

export const selectApiZhCN = {
  api: {
    'select-content-props.properties.align-offset.description':
      '浮层限制在视口内之前的交叉轴偏移量，单位为像素。正值向右或向下移动。',
    'select-props.properties.typeahead-on-trigger.description':
      '单选列表收起时，在触发按钮上输入标签前缀即可选值。',
    'select-option-props.properties.text-value.description':
      '为含图标或自定义内容的选项指定键盘匹配文本，默认使用标签文字。',
    'select-content-props.properties.scroll-arrows.description':
      '列表超出可用高度时显示滚动箭头，鼠标悬停即可滚动。',
    'select-content-props.properties.align-item-with-trigger.description':
      '用方向键打开时聚焦当前选项。向上或向下展开且空间足够时，选中项与触发按钮居中对齐。',
    'select-group-props.properties.label.description': '可见的分组标题，默认用作无障碍名称。',
    'select-props.properties.children.description': '此选择器的触发器与选项。',
    'select-props.properties.size.description': '控制触发按钮和选项的尺寸与间距。',
    'select-props.properties.invalid.description': '标记选择值无效。',
    'select-props.properties.class-name.description': '应用到选择器根容器的类名。',
    'select-props.properties.default-value.description': '非受控模式下的初始选中值。',
    'select-props.properties.value.description': '与选项匹配的受控值。',
    'select-props.properties.disabled.description': '启用后禁止交互。',
    'select-props.properties.name.description': '表单字段名。多选时同一字段名提交多个值。',
    'select-props.properties.open.description': '受控的显示状态。',
    'select-props.properties.default-open.description': '未传 open 时的初始显示状态。',
    'select-props.properties.on-open-change.description': '组件请求打开或关闭时调用。',
    'select-props.properties.on-value-change.description': '选中新选项时传回其值。',
    'select-multiple-props.properties.children.description': '此选择器的触发器与选项。',
    'select-multiple-props.properties.size.description': '内置控件的尺寸规格。',
    'select-multiple-props.properties.invalid.description': '标记选择值无效。',
    'select-multiple-props.properties.class-name.description': '应用到选择器根容器的类名。',
    'select-multiple-props.properties.disabled.description': '启用后禁止交互。',
    'select-multiple-props.properties.name.description': '表单字段名。多选时同一字段名提交多个值。',
    'select-multiple-props.properties.open.description': '受控的显示状态。',
    'select-multiple-props.properties.default-open.description': '未传 open 时的初始显示状态。',
    'select-multiple-props.properties.on-open-change.description': '组件请求打开或关闭时调用。',
    'select-trigger-props.properties.children.description': '替代选中标签的自定义内容。',
    'select-trigger-props.properties.placeholder.description': '没有选中项时显示的内容。',
    'select-content-props.properties.children.description': '浮层中显示的选项列表。',
    'select-content-props.properties.offset.description': '触发器与浮层之间的像素间距。',
    'select-option-props.properties.children.description': '此选项的可见标签。',
    'select-option-props.properties.value.description': '此选项的唯一标识。',
    'select-option-props.properties.disabled.description': '禁止选择此项，键盘导航时跳过。',
    'select-option-props.properties.intent.description':
      '选中值和可移除已选标签的语义颜色；下拉选项保持中性样式。',
    'select-multiple-props.properties.value.description': '受控选中值，空数组表示没有选择。',
    'select-multiple-props.properties.default-value.description': '初始选中值。',
    'select-multiple-props.properties.on-value-change.description': '勾选选项或移除选中值时调用。',
    'select-multiple-props.properties.id.description': '应用到交互触发器的标识。',
    'select-multiple-props.properties.read-only.description':
      '保留聚焦能力，同时阻止打开列表或改变选择。',

    'select-content-props.properties.placement.description':
      '优先展开方向；空间不足时自动翻转并约束在视口内。',

    'select-trigger-props.properties.indicator.description': '自定义装饰指示器；null 隐藏指示器。',
    'select-trigger-props.properties.render-value.description':
      '自定义选中值呈现，保留选项名称和键盘行为。',
    'select-props.properties.read-only.description': '保留聚焦能力，同时阻止打开列表或改变选择。',

    'select-props.properties.id.description': '应用到交互触发器的标识。',
    'select-trigger-props.properties.aria-invalid.description': '表示输入值不符合应用期望的格式。',
  },
} satisfies ApiDescriptionResources[string];
