import type { ApiDescriptionResources } from '@/i18n/api-description-resources';
export const carouselApiZhCN = {
  api: {
    'carousel-state.properties.index.description': '当前幻灯片索引，从 0 开始。',
    'carousel-state.properties.count.description': '轮播的幻灯片总数。',
    'carousel-state.properties.layout.description': '实际使用的分页或堆叠布局。',
    'carousel-state.properties.can-previous.description': '当前是否可以切换到上一张。',
    'carousel-state.properties.can-next.description': '当前是否可以切换到下一张。',
    'carousel-state.properties.auto-play.description': '是否启用了自动播放。',
    'carousel-state.properties.playing.description': '当前是否正在自动切换。',
    'carousel-state.properties.paused.description': '是否已暂停自动播放。',
    'carousel-state.properties.set-paused.description': '暂停或恢复自动播放。',
    'carousel-state.properties.go-to.description': '跳转到从 0 开始的幻灯片索引。',
    'carousel-state.properties.previous.description': '请求切换到上一张。',
    'carousel-state.properties.next.description': '请求切换到下一张。',
    'carousel-props.properties.size.description': '导航、指示器与播放控件的尺寸。',
    'carousel-indicators-props.properties.placement.description':
      '将指示器放在常规文档流中，或视口内部的底部。',
    'carousel-item-props.properties.index.description': '受控的从 0 开始的页码。',
    'carousel-props.properties.motion.description': '页面过渡方式；减少动态效果时禁用动画。',
    'carousel-props.properties.arrows.description':
      '圆形上/下一页按钮，默认隐藏；也可设为悬停或焦点时显示，或始终显示。',
    'carousel-props.properties.stack-below.description':
      '视口宽度低于该像素值时将所有页面堆叠显示。',
    'carousel-props.properties.count.description': '页面数量。',
    'carousel-props.properties.index.description': '受控的从 0 开始的页码。',
    'carousel-props.properties.default-index.description': '初始页码。',
    'carousel-props.properties.on-index-change.description': '请求切换页面时调用。',
    'carousel-props.properties.loop.description': '在首尾循环导航。',
    'carousel-props.properties.auto-play.description':
      '启用自动切换；悬停、焦点、拖动、隐藏文档或减少动态效果时暂停。',
    'carousel-props.properties.interval.description': '自动切换的间隔，单位毫秒。',
    'carousel-props.properties.draggable.description': '允许在非交互内容上通过鼠标或触摸横向拖动。',
    'carousel-props.properties.wheel.description':
      '启用横向触控板与 Shift 滚轮导航，保留纵向滚动。',
    'carousel-props.properties.layout.description': '分页导航或全部可访问的堆叠内容。',
    'carousel-indicators-props.properties.variant.description': '可直接导航的圆点或分段进度条。',
    'carousel-indicators-props.properties.get-slide-label.description':
      '按从 0 开始的页码提供导航按钮的无障碍名称。',
  },
} satisfies ApiDescriptionResources[string];
