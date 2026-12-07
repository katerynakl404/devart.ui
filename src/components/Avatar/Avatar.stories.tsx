import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, AvatarFallback, AvatarImage } from './index';

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  args: {
    size: 'md',
    rounded: 'full',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    rounded: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
    },
    ref: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithFallback: Story = {
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src="/broken-link.png" alt="Jane Doe" />
      <AvatarFallback>JD</AvatarFallback>
    </Avatar>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      {(['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Avatar {...args} key={size} size={size}>
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
};

export const Rounding: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      {(['none', 'sm', 'md', 'lg', 'xl', 'full'] as const).map((rounded) => (
        <Avatar {...args} key={rounded} rounded={rounded}>
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
};

/**
 * The initials follow the avatar rather than holding one size at every step:
 * on a 20px mark a 14px letter had no room left, and on a 44px one it sat in
 * the middle of an empty disc. They hold about 40% of the diameter, snapped to
 * the type scale, which is why 20 and 24 share 10px — the scale stops there.
 */
export const InitialsFollowTheSize: Story = {
  render: (args) => (
    <div className="flex items-end gap-3">
      {(['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <div className="flex flex-col items-center gap-1" key={size}>
          <Avatar {...args} size={size}>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <span className="text-ink-secondary text-xxs">{size}</span>
        </div>
      ))}
    </div>
  ),
};
