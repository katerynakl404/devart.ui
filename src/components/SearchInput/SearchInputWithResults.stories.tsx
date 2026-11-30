import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, waitFor, within } from 'storybook/test';
import { Button } from '../Button';
import { TooltipProvider } from '../Tooltip';
import { Typography } from '../Typography';
import {
  SearchInputWithResults,
  type SearchInputWithResultsProps,
} from './index';

const PEOPLE = [
  'Anna Shevchenko',
  'BI & Reporting Analysts',
  'David Miller',
  'External Contractors — Data Migration 2026',
  'Finance & Accounting — EMEA',
  'Iryna Bondar',
  'John Doe',
  'Maria Kovalenko',
  'Oleh Fesenko',
  'Platform Engineering',
  'Sales Operations',
  'Taras Melnyk',
].map((name, i) => ({ id: `p${i}`, label: name }));

/**
 * `SearchInputWithResults` is a `SearchInput` that offers what matches, in a
 * short list that opens only while something is typed — no chevron, since
 * there is no whole list to browse — at most seven and a half rows, picked
 * with the pointer or the keys. Picking puts the name in the field and calls
 * `onSelect`. The caller matches; the field shows what it is given, or
 * `emptyText`.
 */
const meta = {
  title: 'Compositions/SearchInputWithResults',
  component: SearchInputWithResults,
  tags: ['autodocs'],
  args: {
    placeholder: 'Search users and groups…',
    emptyText: 'No user or group matches',
    clearLabel: 'Clear Search',
    size: 'md',
    results: PEOPLE,
    onValueChange: fn(),
    onClear: fn(),
    onSelect: fn(),
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    variant: {
      control: 'inline-radio',
      options: ['outline'],
    },
    value: { control: false },
    results: { control: false },
    onValueChange: { control: false },
    onClear: { control: false },
    onSelect: { control: false },
    getResultLabel: { control: false },
    renderResult: { control: false },
    ref: { control: false, table: { disable: true } },
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof SearchInputWithResults>;

export default meta;
type Story = StoryObj<typeof meta>;
type Person = (typeof PEOPLE)[number];

const matchPeople = (query: string) =>
  PEOPLE.filter((p) =>
    p.label.toLowerCase().includes(query.trim().toLowerCase())
  );

/**
 * Holds the value the way an application would, lists the people who match
 * it, and still reports to the args.
 */
const usePeopleSearch = (
  args: Omit<SearchInputWithResultsProps<Person>, 'results'>
) => {
  const [value, setValue] = useState('');
  const props: SearchInputWithResultsProps<Person> = {
    ...args,
    value,
    results: matchPeople(value),
    onValueChange: (next) => {
      setValue(next);
      args.onValueChange?.(next);
    },
    onClear: () => {
      setValue('');
      args.onClear?.();
    },
  };
  return { props, setValue };
};

/** A search that offers matches — anyone in a directory, found by name. */
export const Default: Story = {
  render: (args) => {
    const [picked, setPicked] = useState<string | null>(null);
    const search = usePeopleSearch({
      ...args,
      onClear: () => {
        setPicked(null);
        args.onClear?.();
      },
      onSelect: (person) => {
        setPicked(person.label);
        args.onSelect?.(person);
      },
    });
    return (
      <div className="flex w-96 flex-col gap-3">
        <SearchInputWithResults {...search.props} />
        <Typography variant="p" textColor="secondary">
          {picked ? `Showing ${picked}` : 'Type a name — try “a”.'}
        </Typography>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const page = within(document.body);
    const field = canvas.getByPlaceholderText('Search users and groups…');

    await userEvent.click(field);
    await expect(page.queryByRole('listbox')).not.toBeInTheDocument();

    await userEvent.type(field, 'a');
    const list = await page.findByRole('listbox');
    const [row] = within(list).getAllByRole('option');
    await expect(list.clientHeight / (row?.offsetHeight ?? 1)).toBeLessThan(8);
    await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);

    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(field).toHaveValue('Anna Shevchenko');
    await expect(
      canvas.getByText('Showing Anna Shevchenko')
    ).toBeInTheDocument();

    await userEvent.clear(field);
    await userEvent.type(field, 'zzz');
    await expect(
      await page.findByText('No user or group matches')
    ).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: 'Clear Search' }));
    await waitFor(() =>
      expect(page.queryByRole('listbox')).not.toBeInTheDocument()
    );
    await expect(field).toHaveFocus();
  },
};

/**
 * Escape closes the list; leaving the field keeps what was typed. The clear
 * button is reachable with Tab and works from the keyboard: Enter or Space
 * clears the field and returns focus to it.
 */
export const KeepsText: Story = {
  render: (args) => {
    const search = usePeopleSearch(args);
    return (
      <div className="w-96">
        <SearchInputWithResults {...search.props} />
      </div>
    );
  },
  play: async ({ args, canvas, userEvent }) => {
    const page = within(document.body);
    const field = canvas.getByPlaceholderText('Search users and groups…');

    await userEvent.type(field, 'an');
    await page.findByRole('listbox');
    await userEvent.keyboard('{Escape}');
    await waitFor(() =>
      expect(page.queryByRole('listbox')).not.toBeInTheDocument()
    );
    await expect(field, 'Escape keeps the text').toHaveValue('an');

    // Tab moves focus to the clear button, so the field loses focus
    await userEvent.tab();
    await expect(field).not.toHaveFocus();
    await expect(field, 'leaving the field keeps the text').toHaveValue('an');

    await expect(
      canvas.getByRole('button', { name: 'Clear Search' })
    ).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClear).toHaveBeenCalledTimes(1);
    await expect(field, 'Enter on the clear button clears').toHaveValue('');
    await expect(field).toHaveFocus();

    await userEvent.type(field, 'an');
    await userEvent.keyboard('{Escape}');
    await userEvent.tab();
    await expect(
      canvas.getByRole('button', { name: 'Clear Search' })
    ).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(args.onClear).toHaveBeenCalledTimes(2);
    await expect(field, 'Space on the clear button clears').toHaveValue('');
    await expect(field).toHaveFocus();
  },
};

/** After a pick, a reset from outside the field empties it for good. */
export const ResetFromOutside: Story = {
  render: (args) => {
    const search = usePeopleSearch(args);
    return (
      <div className="flex w-96 flex-col gap-3">
        <SearchInputWithResults {...search.props} />
        <Button variant="secondary" onClick={() => search.setValue('')}>
          Reset filters
        </Button>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByPlaceholderText('Search users and groups…');

    await userEvent.type(field, 'a');
    await within(document.body).findByRole('listbox');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(field).toHaveValue('Anna Shevchenko');

    await userEvent.click(
      canvas.getByRole('button', { name: 'Reset filters' })
    );
    await waitFor(() => expect(field).toHaveValue(''));

    // The reset forgot the pick: its full label lists the result again
    await userEvent.type(field, 'Anna Shevchenko');
    const list = await within(document.body).findByRole('listbox');
    await expect(
      within(list).getByRole('option', { name: 'Anna Shevchenko' })
    ).toBeInTheDocument();
  },
};

/**
 * A value set from outside the field never opens the list, even after the
 * field was typed in and emptied: only typing opens it.
 */
export const OutsideValue: Story = {
  render: (args) => {
    const search = usePeopleSearch(args);
    return (
      <div className="flex w-96 flex-col gap-3">
        <SearchInputWithResults {...search.props} />
        <Button variant="secondary" onClick={() => search.setValue('an')}>
          Apply saved filter
        </Button>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const page = within(document.body);
    const field = canvas.getByPlaceholderText('Search users and groups…');

    await userEvent.type(field, 'a');
    await page.findByRole('listbox');
    await userEvent.keyboard('{Backspace}');
    await expect(field).toHaveValue('');

    const apply = canvas.getByRole('button', { name: 'Apply saved filter' });
    await userEvent.click(apply);
    await expect(field).toHaveValue('an');
    // A late open would land after the value renders
    await new Promise((resolve) => setTimeout(resolve, 100));
    await expect(page.queryByRole('listbox')).not.toBeInTheDocument();
    await expect(apply).toHaveFocus();
  },
};

const onSubmit = fn().mockName('onSubmit');

/**
 * Enter in the field submits the enclosing form when nothing is highlighted;
 * picking a result with Enter does not submit it.
 */
export const SubmitsForm: Story = {
  render: (args) => {
    const search = usePeopleSearch(args);
    return (
      <form
        aria-label="Directory search"
        className="w-96"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <SearchInputWithResults {...search.props} />
      </form>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const page = within(document.body);
    const field = canvas.getByPlaceholderText('Search users and groups…');
    onSubmit.mockClear();

    await userEvent.type(field, 'an');
    await page.findByRole('listbox');
    await userEvent.keyboard('{Enter}');
    await expect(onSubmit).toHaveBeenCalledTimes(1);
    await waitFor(() =>
      expect(page.queryByRole('listbox')).not.toBeInTheDocument()
    );

    // The first ArrowDown only reopens the list, the second highlights
    await userEvent.keyboard('{ArrowDown}');
    await page.findByRole('listbox');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(field).toHaveValue('Anna Shevchenko');
    await expect(onSubmit, 'picking does not submit').toHaveBeenCalledTimes(1);
  },
};
