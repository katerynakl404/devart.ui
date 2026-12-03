import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { InputGroup, InputGroupInput } from '../InputGroup';
import { Input } from './index';

/**
 * Not a field: the bare `<input>` inside one, with no border, padding or
 * label of its own. A field is always `InputGroup` with `InputGroupInput`.
 */
const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    placeholder: 'Type here…',
    disabled: false,
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url'],
    },
    ref: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A letter typed or pasted never reaches the value: "30s" pasted is 30. */
export const AllowDigits: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', {
      name: 'Port',
    }) as HTMLInputElement;

    await userEvent.click(field);
    field.select();
    await userEvent.keyboard('a');
    await expect(field).toHaveValue('5432');
    await expect(field.selectionStart).toBe(0);
    await expect(field.selectionEnd).toBe(4);

    await userEvent.paste('30s');
    await expect(field).toHaveValue('30');

    document.execCommand('undo');
    await expect(field).toHaveValue('5432');
  },
  render: (args) => (
    <div className="w-72">
      <InputGroup label="Port" inputId="input-allow-digits">
        <InputGroupInput {...args} allow="digits" defaultValue="5432" />
      </InputGroup>
    </div>
  ),
};
