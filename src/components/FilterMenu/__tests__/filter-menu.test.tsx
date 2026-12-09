import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { filterOptions } from '../filter-options';
import {
  FilterMenu,
  type FilterMenuOption,
  type FilterMenuProps,
} from '../index';

const CATEGORIES: FilterMenuOption[] = [
  { value: 'all', label: 'All', count: 40 },
  { value: 'finance', label: 'Finance', count: 9 },
  { value: 'marketing', label: 'Marketing', count: 7 },
  { value: 'sales', label: 'Sales', count: 12 },
  { value: 'support', label: 'Support', count: 12 },
];

const SOURCES: FilterMenuOption[] = [
  { value: 'all', label: 'All' },
  {
    value: 'g:jira',
    label: 'Jira',
    icon: <span />,
    children: [
      { value: 'c:tasks', label: 'Campaign tasks' },
      { value: 'c:bugs', label: 'Bug board' },
    ],
  },
  {
    value: 'g:sf',
    label: 'Salesforce',
    icon: <span />,
    children: [{ value: 'c:crm', label: 'Main CRM' }],
  },
];

const renderMenu = (props: Partial<FilterMenuProps> = {}) =>
  render(
    <FilterMenu
      label="Category"
      value="all"
      options={CATEGORIES}
      onValueChange={vi.fn()}
      {...props}
    />
  );

const open = async () => {
  const trigger = screen.getByRole('button', { name: /^Category:/ });
  fireEvent.keyDown(trigger, { key: 'Enter' });
  await screen.findByRole('menu');
};

const type = (field: HTMLElement, value: string) =>
  fireEvent.change(field, { target: { value } });

const key = (name: string) =>
  fireEvent.keyDown(document.activeElement ?? document.body, { key: name });

const rows = () =>
  screen.getAllByRole('menuitemradio').map((r) => r.textContent?.trim());

describe('filterOptions', () => {
  it('keeps a group whole when the group matches', () => {
    expect(filterOptions(SOURCES, 'jira', 'all')[1]?.children).toHaveLength(2);
  });

  it('keeps a group with only its matching children', () => {
    const out = filterOptions(SOURCES, 'crm', 'all');
    expect(out.map((o) => o.value)).toEqual(['all', 'g:sf']);
    expect(out[1]?.children?.map((c) => c.value)).toEqual(['c:crm']);
  });

  it('returns the list untouched for a blank query', () => {
    expect(filterOptions(SOURCES, '  ', 'all')).toBe(SOURCES);
  });
});

describe('FilterMenu', () => {
  it('has no search field unless it is searchable', async () => {
    renderMenu();
    await open();
    expect(screen.queryByRole('searchbox')).toBeNull();
    expect(rows()).toHaveLength(CATEGORIES.length);
  });

  it('opens a searchable menu with the caret in its field', async () => {
    renderMenu({ searchable: true });
    await open();
    const field = screen.getByRole('searchbox', { name: 'Search' });
    expect(field).toHaveAttribute('placeholder', 'Search…');
    await waitFor(() => expect(field).toHaveFocus());
  });

  it('narrows the options by label, case-insensitive, and keeps All', async () => {
    renderMenu({ searchable: true, searchPlaceholder: 'Search categories…' });
    await open();
    type(screen.getByRole('searchbox', { name: 'Search categories' }), 'SU');
    expect(rows()).toEqual(['All (40)', 'Support (12)']);
  });

  it('shows a group when a child matches, with that child only', async () => {
    renderMenu({ searchable: true, options: SOURCES });
    await open();
    type(screen.getByRole('searchbox'), 'crm');
    expect(rows()).toEqual(['All', 'Salesforce', 'Main CRM']);
  });

  it('says so when nothing matches', async () => {
    renderMenu({ searchable: true });
    await open();
    type(screen.getByRole('searchbox'), 'zzz');
    expect(rows()).toEqual(['All (40)']);
    expect(screen.getByRole('status')).toHaveTextContent(/^No matches$/);
  });

  it('steps into the list with ↓ from the field', async () => {
    renderMenu({ searchable: true });
    await open();
    const field = screen.getByRole('searchbox');
    await waitFor(() => expect(field).toHaveFocus());
    type(field, 'a');
    key('ArrowDown');
    expect(screen.getByRole('menuitemradio', { name: /^All/ })).toHaveFocus();
    key('ArrowUp');
    expect(field).toHaveFocus();
  });

  it('sends a character typed on a row on into the field', async () => {
    renderMenu({ searchable: true });
    await open();
    const field = screen.getByRole('searchbox');
    await waitFor(() => expect(field).toHaveFocus());
    key('ArrowDown');
    key('s');
    expect(field).toHaveFocus();
    expect(field).toHaveValue('s');
    expect(rows()).toEqual(['All (40)', 'Sales (12)', 'Support (12)']);
  });

  it('closes on Escape from the field', async () => {
    renderMenu({ searchable: true });
    await open();
    await waitFor(() => expect(screen.getByRole('searchbox')).toHaveFocus());
    key('Escape');
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
  });

  it('forgets the query once the menu closes', async () => {
    renderMenu({ searchable: true });
    await open();
    type(screen.getByRole('searchbox'), 'fin');
    expect(rows()).toHaveLength(2);
    key('Escape');
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
    await open();
    expect(screen.getByRole('searchbox')).toHaveValue('');
    expect(rows()).toHaveLength(CATEGORIES.length);
  });

  it('picks a filtered option', async () => {
    const onValueChange = vi.fn();
    renderMenu({ searchable: true, onValueChange });
    await open();
    type(screen.getByRole('searchbox'), 'mark');
    fireEvent.click(screen.getByRole('menuitemradio', { name: /Marketing/ }));
    expect(onValueChange).toHaveBeenCalledWith('marketing');
  });
});
