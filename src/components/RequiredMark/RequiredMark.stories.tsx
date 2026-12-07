import type { Meta, StoryObj } from '@storybook/react-vite';
import { Typography } from '../Typography';
import { RequiredMark } from './index';

/**
 * The red asterisk after a required field's label.
 *
 * It exists so the mark is written once rather than at every call site, and it
 * is `aria-hidden`: a screen reader hears `required` on the control itself, and
 * a second announcement of "star" adds nothing. It takes the size of the text
 * it sits in, so the same component serves a 12px label and a 14px one.
 *
 * Fields that take a label already carry it — `InputGroup` and its kin render
 * `RequiredMark` themselves. Reach for it directly only for a label this
 * package does not own.
 */
const meta = {
  title: 'Components/RequiredMark',
  component: RequiredMark,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof RequiredMark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** It follows the label's size rather than naming one of its own. */
export const FollowsTheLabelSize: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Typography className="text-xs" element="span" variant="span">
        Connection name
        <RequiredMark />
      </Typography>
      <Typography element="span" variant="span">
        Connection name
        <RequiredMark />
      </Typography>
      <Typography className="text-base" element="span" variant="span">
        Connection name
        <RequiredMark />
      </Typography>
    </div>
  ),
};
