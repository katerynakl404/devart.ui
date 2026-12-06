import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { filterTree, pruneTree, type TreeNode, useTreeState } from '../index';

interface N extends TreeNode {
  picked?: boolean;
  children: N[];
}

const leaf = (key: string, picked = false): N => ({
  key,
  name: key.split('.').pop() as string,
  picked,
  children: [],
});

const ROOT: N = {
  key: 'root',
  name: 'source',
  children: [
    {
      key: 'invoices',
      name: 'invoices',
      children: [leaf('invoices.invoice_id'), leaf('invoices.total', true)],
    },
    {
      key: 'deals',
      name: 'deals',
      children: [leaf('deals.amount'), leaf('deals.stage')],
    },
  ],
};

const keys = (n: N | null): string[] =>
  n ? [n.key, ...n.children.flatMap((c) => keys(c))] : [];

describe('pruneTree', () => {
  it('returns the tree as it is for an empty query', () => {
    expect(pruneTree(ROOT, '  ')).toBe(ROOT);
  });

  it('keeps a match and the path to it, opening that path', () => {
    const out = pruneTree(ROOT, 'AMOUNT');

    expect(keys(out)).toEqual(['root', 'deals', 'deals.amount']);
    expect(out?.forced).toBe(true);
    expect(out?.children[0]?.forced).toBe(true);
  });

  /** "invo" is both the table and a column inside it: the table opens. */
  it('keeps a matching subtree whole and opens it for a match inside', () => {
    const out = pruneTree(ROOT, 'invo');
    const invoices = out?.children[0];

    expect(keys(invoices ?? null)).toEqual([
      'invoices',
      'invoices.invoice_id',
      'invoices.total',
    ]);
    expect(invoices?.forced).toBe(true);
  });

  it('is null when nothing matches', () => {
    expect(pruneTree(ROOT, 'nothing')).toBeNull();
  });

  it('copies the nodes it keeps', () => {
    const out = pruneTree(ROOT, 'total');
    expect(out).not.toBe(ROOT);
    expect(ROOT.forced).toBeUndefined();
  });
});

describe('filterTree', () => {
  it('keeps what is kept and what holds it, opening what holds it', () => {
    const out = filterTree(ROOT, (n) => !!n.picked);

    expect(keys(out)).toEqual(['root', 'invoices', 'invoices.total']);
    expect(out?.children[0]?.forced).toBe(true);
  });

  it('is null when nothing is kept', () => {
    expect(filterTree(ROOT, () => false)).toBeNull();
  });
});

describe('useTreeState', () => {
  const branch = (key: string, forced = false): N => ({
    key,
    name: key,
    forced,
    children: [],
  });

  it('opens and folds a branch by hand', () => {
    const { result } = renderHook(() => useTreeState<N>());

    act(() => result.current.toggle(branch('deals')));
    expect(result.current.isOpen(branch('deals'))).toBe(true);

    act(() => result.current.toggle(branch('deals')));
    expect(result.current.isOpen(branch('deals'))).toBe(false);
  });

  /** Opened by a search: open until folded by hand, open again on a new search. */
  it('treats a forced branch as open until it is folded, and reopens it', () => {
    const { result } = renderHook(() => useTreeState<N>());
    const forced = branch('invoices', true);

    expect(result.current.isOpen(forced)).toBe(true);
    act(() => result.current.toggle(forced));
    expect(result.current.isOpen(forced)).toBe(false);
    act(() => result.current.reopen());
    expect(result.current.isOpen(forced)).toBe(true);
  });

  it('reads a branch the first time it opens, and only the first time', async () => {
    const load = vi.fn(() => Promise.resolve());
    const { result } = renderHook(() => useTreeState<N>([], { load }));

    act(() => result.current.toggle(branch('deals')));
    expect(result.current.loading.has('deals')).toBe(true);
    await waitFor(() =>
      expect(result.current.isOpen(branch('deals'))).toBe(true)
    );
    expect(result.current.loading.has('deals')).toBe(false);

    act(() => result.current.toggle(branch('deals')));
    act(() => result.current.toggle(branch('deals')));
    expect(load).toHaveBeenCalledOnce();
  });

  it('starts with the branches it is given open, and counts them as read', () => {
    const load = vi.fn(() => Promise.resolve());
    const { result } = renderHook(() => useTreeState<N>(['deals'], { load }));

    expect(result.current.isOpen(branch('deals'))).toBe(true);
    act(() => result.current.toggle(branch('deals')));
    act(() => result.current.toggle(branch('deals')));
    expect(load).not.toHaveBeenCalled();
  });
});
