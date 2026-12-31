import type { ApiDescriptionResources } from '@/i18n/api-description-resources';
export const fieldApiZhCN = {
  api: {
    'field-control-attributes.properties.id.description': '与标签关联的控件标识。',
    'field-control-attributes.properties.disabled.description': '启用后禁止交互。',
    'field-control-attributes.properties.read-only.description': '是否允许聚焦但禁止编辑。',
    'field-control-attributes.properties.required.description': '提交时是否需要填写。',
    'field-control-attributes.properties.aria-describedby.description':
      '说明和反馈元素的标识，以空格分隔。',
    'field-control-attributes.properties.aria-invalid.description': '向辅助技术提供校验状态。',
    'field-control-attributes.properties.aria-required.description':
      '向辅助技术声明必须填写此控件。',
    'field-props.properties.layout.description':
      '当前字段的标签与控件排列方式，省略时继承 Form 布局。',
    'field-props.properties.control-id.description': '字段内单个控件的 ID，省略时自动生成。',
    'field-props.properties.disabled.description': '控件的默认禁用状态。',
    'field-props.properties.read-only.description': '阻止编辑，同时保留聚焦与表单提交能力。',
    'field-props.properties.required.description': '将控件标为必填并显示标签指示符。',
    'field-props.properties.invalid.description': '由使用方提供的校验状态，Field 不执行数据校验。',
    'field-control-props.properties.render.description': '使用字段提供的语义属性渲染自定义控件。',
  },
} satisfies ApiDescriptionResources[string];
