// Compile against the declarations installed from tarballs on both React versions.
import { UserIcon } from '@virgo-design/icons';
import {
  Button,
  type ButtonProps,
  Dropdown,
  type DropdownIconTriggerProps,
  type DropdownTextTriggerProps,
  Select,
  Steps,
} from '@virgo-design/ui';

const text: DropdownTextTriggerProps = { children: 'Account' };
const icon: DropdownIconTriggerProps = {
  iconOnly: true,
  'aria-label': 'Account',
  children: <UserIcon />,
};

const twoIcons = {
  iconOnly: true,
  'aria-label': 'Menu',
  children: <UserIcon />,
  leadingIcon: <UserIcon />,
} as const;

// @ts-expect-error Icon-only triggers require an accessible name.
export const missingName: DropdownIconTriggerProps = { iconOnly: true, children: <UserIcon /> };
// @ts-expect-error Shape is reserved for icon-only buttons.
export const invalidShape: ButtonProps = { shape: 'square', children: 'Account' };
// @ts-expect-error Icon-only buttons cannot have a second leading icon.
export const duplicateIcon: ButtonProps = twoIcons;

export const controls = (
  <>
    <Button iconOnly aria-label="Account">
      <UserIcon />
    </Button>
    <Dropdown>
      <Dropdown.Trigger {...text} />
    </Dropdown>
    <Dropdown>
      <Dropdown.Trigger {...icon} />
    </Dropdown>
    <Select.Multiple
      defaultValue={['a']}
      onValueChange={(items) => items.map((item) => item.toUpperCase())}
    >
      <Select.Trigger aria-label="Teams" />
      <Select.Content>
        <Select.Option value="a">A</Select.Option>
      </Select.Content>
    </Select.Multiple>
    <Steps>
      <Steps.Item status="current">
        <Steps.Trigger>Continue</Steps.Trigger>
      </Steps.Item>
    </Steps>
  </>
);
