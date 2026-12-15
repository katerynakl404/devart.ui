import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { ConnectorLogo } from '../ConnectorLogo';
import {
  FilterMenu,
  type FilterMenuOption,
  type FilterMenuProps,
} from './index';

const TYPES: FilterMenuOption[] = [
  { value: 'all', label: 'All', count: 45 },
  { value: 'builtin', label: 'Built-in', count: 38 },
  { value: 'custom', label: 'Custom', count: 7 },
];

const PROVIDERS: FilterMenuOption[] = [
  { value: 'all', label: 'All', count: 45 },
  {
    value: 'g:jira',
    label: 'Jira Software Cloud',
    count: 9,
    icon: <ConnectorLogo connector="jira" size="xs" />,
    children: [
      { value: 'c:skyvia-jira', label: 'Skyvia Jira', count: 1 },
      { value: 'c:campaign-tasks', label: 'Campaign tasks', count: 2 },
    ],
  },
  {
    value: 'g:github',
    label: 'GitHub',
    count: 5,
    icon: <ConnectorLogo connector="github" size="xs" />,
  },
  {
    value: 'g:salesforce',
    label: 'Salesforce',
    count: 12,
    icon: <ConnectorLogo connector="salesforce" size="xs" />,
    children: [{ value: 'c:main-crm', label: 'Main CRM', count: 12 }],
  },
];

/**
 * `FilterMenu` is a filter as a pill — "Type: All ▾" — and its menu: plain choices,
 * or a hierarchy (a source, its connections under it). Counts sit after each label;
 * the chosen one has a check. A chosen filter carries a ✕ before the chevron that
 * puts the first choice back without opening the menu.
 */
const meta = {
  title: 'Compositions/FilterMenu',
  component: FilterMenu,
  tags: ['autodocs'],
  args: { label: 'Type', value: 'all', options: TYPES, onValueChange: fn() },
  argTypes: { options: { control: false }, onValueChange: { control: false } },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof FilterMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Something chosen: the pill names it, and ✕ before the chevron clears it. */
export const Chosen: Story = { args: { value: 'custom' } };

/** A hierarchy: each source with its mark, its connections under it, every label on one line. */
export const Tree: Story = { args: { label: 'Provider', options: PROVIDERS } };

export const TreeOpen: Story = {
  args: { label: 'Provider', options: PROVIDERS, defaultOpen: true },
  parameters: { layout: 'padded' },
};

/** Live: pick, then clear with ✕. */
export const Interactive: Story = {
  render: () => {
    const [type, setType] = useState('all');
    const [prov, setProv] = useState('c:main-crm');
    return (
      <div className="flex flex-wrap items-center gap-2">
        <FilterMenu
          label="Type"
          value={type}
          options={TYPES}
          onValueChange={setType}
        />
        <FilterMenu
          label="Provider"
          value={prov}
          options={PROVIDERS}
          onValueChange={setProv}
        />
      </div>
    );
  },
};

const CATEGORIES: FilterMenuOption[] = [
  { value: 'all', label: 'All', count: 312 },
  ...[
    ['Finance', 24],
    ['Marketing', 31],
    ['Sales', 42],
    ['Support', 18],
    ['Product', 27],
    ['Operations', 15],
    ['HR', 9],
    ['Legal', 4],
    ['Engineering', 22],
    ['Customer success', 13],
    ['Procurement', 6],
    ['Supply chain', 11],
    ['Logistics', 8],
    ['Inventory', 7],
    ['Revenue', 19],
    ['Billing', 5],
    ['Subscriptions', 10],
    ['Retention', 6],
    ['Growth', 12],
    ['Partnerships', 3],
    ['Security', 4],
    ['Compliance', 3],
    ['Data quality', 5],
    ['Web analytics', 9],
  ].map(([label, count]) => ({
    value: String(label).toLowerCase().replace(/ /g, '-'),
    label: String(label),
    count: Number(count),
  })),
];

/**
 * A long list: `searchable` puts a field at the top of the menu. Typing narrows
 * the options by label; "All" stays, and "No matches" says when nothing else does.
 * The field empties when the menu closes.
 */
export const Searchable: Story = {
  args: {
    label: 'Category',
    options: CATEGORIES,
    searchable: true,
    searchPlaceholder: 'Search categories…',
    defaultOpen: true,
  },
};

/** In a hierarchy a source stays while one of its connections matches, with only those under it. */
export const SearchableTree: Story = {
  args: {
    label: 'Provider',
    options: PROVIDERS,
    searchable: true,
    searchPlaceholder: 'Search providers…',
    defaultOpen: true,
  },
};

/** A multiple filter keeps its set in args, so a toggle shows on the pill at once. */
const MultipleRender = (args: FilterMenuProps) => {
  const [, updateArgs] = useArgs<FilterMenuProps>();
  return args.multiple ? (
    <FilterMenu
      {...args}
      onValuesChange={(values: string[]) => {
        args.onValuesChange(values);
        updateArgs({ values });
      }}
    />
  ) : (
    <FilterMenu {...args} />
  );
};

/**
 * `multiple`: each row has a checkbox and toggles; the menu stays open. There
 * is no "All" row — nothing chosen is all; once something is, a foot under the
 * list says how many, beside a Clear button. The pill names the first choice and how many
 * more; ✕ clears them all too.
 */
export const Multiple: Story = {
  args: {
    label: 'Type',
    options: TYPES,
    multiple: true,
    values: ['builtin'],
    onValuesChange: fn(),
    defaultOpen: true,
  },
  argTypes: { onValuesChange: { control: false } },
  render: MultipleRender,
};

/** `multiple` with `searchable`: a search hides rows, never what is chosen. */
export const MultipleSearchable: Story = {
  args: {
    label: 'Category',
    options: CATEGORIES,
    multiple: true,
    values: ['finance', 'sales'],
    onValuesChange: fn(),
    searchable: true,
    searchPlaceholder: 'Search categories…',
    defaultOpen: true,
  },
  argTypes: { onValuesChange: { control: false } },
  render: MultipleRender,
};
