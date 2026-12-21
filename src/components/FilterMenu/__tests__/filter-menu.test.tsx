import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { filterMenuClearRowVariants } from '../FilterMenuClearRow';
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

type SingleProps = Extract<FilterMenuProps, { multiple?: false }>;

const renderMenu = (props: Partial<SingleProps> = {}) =>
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

/** A multiple filter that keeps its own set, as a page would. */
const Multi = ({
  initial = [],
  options = CATEGORIES,
  searchable = false,
  onValuesChange,
}: {
  initial?: string[];
  options?: FilterMenuOption[];
  searchable?: boolean;
  onValuesChange?: (values: string[]) => void;
}) => {
  const [values, setValues] = useState(initial);
  return (
    <FilterMenu
      label="Category"
      multiple
      values={values}
      options={options}
      searchable={searchable}
      onValuesChange={(v) => {
        setValues(v);
        onValuesChange?.(v);
      }}
    />
  );
};

const boxes = () => screen.getAllByRole('menuitemcheckbox');
const box = (name: RegExp) => screen.getByRole('menuitemcheckbox', { name });
const pill = () =>
  screen.getByRole('button', { name: /^Category:/, hidden: true });
const clearButton = () => screen.queryByRole('button', { name: 'Clear' });

describe('FilterMenu multiple', () => {
  it('draws checkbox rows and no All row', async () => {
    render(<Multi />);
    await open();
    expect(screen.queryAllByRole('menuitemradio')).toHaveLength(0);
    expect(boxes().map((r) => r.textContent?.trim())).toEqual([
      'Finance (9)',
      'Marketing (7)',
      'Sales (12)',
      'Support (12)',
    ]);
  });

  it('shows the count and a Clear button only while something is chosen', async () => {
    render(<Multi />);
    await open();
    expect(clearButton()).toBeNull();
    fireEvent.click(box(/Finance/));
    fireEvent.click(box(/Sales/));
    expect(screen.getByRole('status')).toHaveTextContent(/^2 selected$/);
    expect(clearButton()).toBeInTheDocument();
  });

  // jsdom lays nothing out: the foot is checked by the classes that pin it,
  // and by there being no separator left to scroll away from it.
  it('keeps the foot at the bottom while the list scrolls', async () => {
    render(<Multi initial={['finance']} />);
    await open();
    const row = screen.getByRole('status').parentElement as HTMLElement;
    expect(row).toHaveClass('sticky', '-bottom-1', 'border-t');
    expect(filterMenuClearRowVariants()).toMatch(/\bsticky\b/);
    const menu = row.closest('[role="menu"]') as HTMLElement;
    expect(
      menu.querySelectorAll('[data-slot="dropdown-menu-separator"]')
    ).toHaveLength(0);
  });

  it('does not make the foot a menu row', async () => {
    render(<Multi initial={['finance']} />);
    await open();
    const row = screen.getByRole('status').parentElement as HTMLElement;
    expect(row).not.toHaveAttribute('role');
    expect(row.closest('[role^="menuitem"]')).toBeNull();
    expect(screen.queryAllByRole('menuitem')).toHaveLength(0);
  });

  it('steps from the last row to Clear with ↓, and back with ↑', async () => {
    render(<Multi initial={['finance']} />);
    await open();
    const last = box(/Support/);
    last.focus();
    key('ArrowDown');
    expect(clearButton()).toHaveFocus();
    key('ArrowUp');
    expect(last).toHaveFocus();
  });

  it('toggles a row and stays open', async () => {
    const onValuesChange = vi.fn();
    render(<Multi onValuesChange={onValuesChange} />);
    await open();
    fireEvent.click(box(/Finance/));
    fireEvent.click(box(/Sales/));
    expect(onValuesChange).toHaveBeenLastCalledWith(['finance', 'sales']);
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(box(/Finance/)).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(box(/Finance/));
    expect(onValuesChange).toHaveBeenLastCalledWith(['sales']);
  });

  it('empties the set with the Clear button and stays open', async () => {
    const onValuesChange = vi.fn();
    render(
      <Multi initial={['finance', 'sales']} onValuesChange={onValuesChange} />
    );
    await open();
    fireEvent.click(clearButton() as HTMLElement);
    expect(onValuesChange).toHaveBeenLastCalledWith([]);
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(box(/Finance/)).toHaveAttribute('aria-checked', 'false');
    expect(clearButton()).toBeNull();
    expect(pill()).toHaveTextContent('Category: All');
  });

  it('toggles a group itself, not its children', async () => {
    const onValuesChange = vi.fn();
    render(<Multi options={SOURCES} onValuesChange={onValuesChange} />);
    await open();
    fireEvent.click(box(/^Jira/));
    expect(onValuesChange).toHaveBeenLastCalledWith(['g:jira']);
    expect(box(/Campaign tasks/)).toHaveAttribute('aria-checked', 'false');
  });

  it('names none, one, or the first and how many more', () => {
    const { unmount } = render(<Multi />);
    expect(pill()).toHaveTextContent('Category: All');
    unmount();
    const one = render(<Multi initial={['sales']} />);
    expect(pill()).toHaveTextContent('Category: Sales');
    one.unmount();
    render(<Multi initial={['sales', 'finance', 'hr-missing']} />);
    expect(pill()).toHaveTextContent('Category: Sales +2');
  });

  it('clears the whole set with ✕', () => {
    const onValuesChange = vi.fn();
    render(
      <Multi initial={['sales', 'finance']} onValuesChange={onValuesChange} />
    );
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Clear Category' }));
    });
    expect(onValuesChange).toHaveBeenLastCalledWith([]);
    expect(pill()).toHaveTextContent('Category: All');
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('keeps what is chosen while a search hides it', async () => {
    const onValuesChange = vi.fn();
    render(
      <Multi initial={['finance']} searchable onValuesChange={onValuesChange} />
    );
    await open();
    type(screen.getByRole('searchbox'), 'sal');
    expect(boxes().map((r) => r.textContent?.trim())).toEqual(['Sales (12)']);
    fireEvent.click(box(/Sales/));
    expect(onValuesChange).toHaveBeenLastCalledWith(['finance', 'sales']);
    expect(pill()).toHaveTextContent('Category: Finance +1');
  });

  it('keeps the clear row below No matches', async () => {
    render(<Multi initial={['finance']} searchable />);
    await open();
    type(screen.getByRole('searchbox'), 'zzz');
    expect(screen.queryAllByRole('menuitemcheckbox')).toHaveLength(0);
    const status = screen.getByText('No matches');
    const clear = clearButton() as HTMLElement;
    expect(
      status.compareDocumentPosition(clear) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });
});
