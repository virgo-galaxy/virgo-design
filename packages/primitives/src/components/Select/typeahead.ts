import {
  Children,
  isValidElement,
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useRef,
} from 'react';

import type { SelectOptionProps } from './Select.types';

function labelText(children: ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(labelText).join('');
  if (isValidElement<{ children?: ReactNode }>(children)) return labelText(children.props.children);
  return '';
}

// The popup is unmounted while closed. Both UI and headless options expose the
// same part name, including inside fragments and labelled groups.
export function declaredOptions(children: ReactNode) {
  const options: SelectOptionProps[] = [];
  function visit(node: ReactNode) {
    Children.forEach(node, (child) => {
      if (!isValidElement<SelectOptionProps>(child)) return;
      const type = child.type;
      const name =
        type && (typeof type === 'object' || typeof type === 'function') && 'displayName' in type
          ? type.displayName
          : undefined;
      if (name === 'Select.Option') {
        if (!child.props.disabled) options.push(child.props);
      } else if (name !== 'Select' && name !== 'Select.Multiple' && name !== 'Select.Trigger') {
        visit(child.props.children);
      }
    });
  }
  visit(children);
  return options;
}

export function optionLabel(option: SelectOptionProps) {
  return option.textValue ?? labelText(option.children);
}

export function isComposing(event: KeyboardEvent) {
  return event.nativeEvent.isComposing || event.keyCode === 229;
}

export function useTypeahead() {
  const buffer = useRef({ text: '', time: 0 });
  const reset = useCallback(() => {
    buffer.current.text = '';
  }, []);
  function match<T>(event: KeyboardEvent, items: T[], current: number, text: (item: T) => string) {
    const { key } = event;
    if (
      key.length !== 1 ||
      key === ' ' ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      isComposing(event)
    )
      return;
    const previous = event.timeStamp - buffer.current.time < 500 ? buffer.current.text : '';
    const letter = key.toLocaleLowerCase();
    const query = previous === letter ? letter : previous + letter;
    buffer.current = { text: query, time: event.timeStamp };
    // Continue matching the current option on a longer prefix. A repeated
    // single letter cycles between matching options.
    const start = current < 0 ? 0 : current + Number(query === letter);
    for (let i = 0; i < items.length; i++) {
      const item = items[(start + i) % items.length]!;
      if (text(item).trim().toLocaleLowerCase().startsWith(query)) {
        event.preventDefault();
        return item;
      }
    }
  }
  return { match, reset };
}
