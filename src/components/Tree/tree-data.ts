'use client';

import { useCallback, useRef, useState } from 'react';

/* What a caller keeps for a `Tree` — the parts the tree itself does not hold
   (it "knows nothing of what it holds"), the same in every tree that has a
   search, a filter or branches read on demand:

   - `pruneTree` — a search over the tree;
   - `filterTree` — a filter that keeps what matters and what holds it;
   - `useTreeState` — which branches are open, being read, or folded by hand
     after a search or a filter opened them.

   The data is a plain node: `{ key, name, children }`, anything else carried
   along. The functions return COPIES of the nodes they keep; anything that
   acts on a node (selecting it, changing it) goes back to the full node by
   `key`, or it would reach only the children a search happened to leave. */

export interface TreeNode {
  key: string;
  name: string;
  children: TreeNode[];
  /**
   * Opened by a search or a filter, not by hand: it holds something that
   * matched. Set by `pruneTree` / `filterTree`; read by `useTreeState`.
   */
  forced?: boolean;
}

const has = (name: string, q: string) => name.toLowerCase().includes(q);

const holdsMatch = (node: TreeNode, q: string): boolean =>
  node.children.some((c) => has(c.name, q) || holdsMatch(c, q));

function prune<T extends TreeNode>(
  node: T,
  q: string,
  inMatch: boolean
): T | null {
  const hit = has(node.name, q);
  if (inMatch || hit) {
    /* A match keeps its subtree whole — and still opens wherever that
       subtree holds another match: "invo" finds the table `invoices` and the
       column `invoice_id` inside it, which a folded table hid. */
    const children = node.children.map((c) => prune(c as T, q, true) as T);
    return holdsMatch(node, q)
      ? { ...node, children, forced: true }
      : { ...node, children };
  }
  const kids = node.children
    .map((c) => prune(c as T, q, false))
    .filter((c): c is T => c !== null);
  return kids.length ? { ...node, children: kids, forced: true } : null;
}

/**
 * A search over a tree: a branch stays when its name matches or it holds
 * something that does, and a match keeps its own subtree whole. A branch
 * kept for a match inside it is opened (`forced`) — a match behind a folded
 * parent is the one thing a search on a tree must not do.
 *
 * Case-insensitive; an empty query returns the node as it is. `null` when
 * nothing in it matches.
 */
export function pruneTree<T extends TreeNode>(
  node: T,
  query: string
): T | null {
  const q = query.trim().toLowerCase();
  if (!q) return node;
  return prune(node, q, false);
}

/**
 * A filter over a tree — "only what is included", "only what has a problem":
 * a node stays when `keep` says so or it holds something that does, and only
 * what is kept stays under it. A branch kept for what is inside it opens
 * (`forced`), as a search's does; a node kept for itself keeps its own open
 * state. A level that should never be tested itself (a grouping head) returns
 * `false` from `keep`. `null` when nothing is kept.
 */
export function filterTree<T extends TreeNode>(
  node: T,
  keep: (node: T) => boolean
): T | null {
  const kids = node.children
    .map((c) => filterTree(c as T, keep))
    .filter((c): c is T => c !== null);
  const self = keep(node);
  if (!self && kids.length === 0) return null;
  return {
    ...node,
    children: kids,
    forced: node.forced || (!self && kids.length > 0),
  };
}

export interface UseTreeStateOptions<T extends TreeNode> {
  /**
   * Reads a branch's children the first time it is opened. While it runs
   * the branch is `loading` (show `TreeLoadingRow` under it); when it
   * settles the branch opens. Without it every branch opens at once.
   */
  load?: (node: T) => Promise<unknown> | undefined | void;
  /**
   * Whether this branch has to be read before it opens — false for a level
   * that is already here (a grouping head, a level gone from the source).
   * @default not read yet in this session
   */
  needsLoad?: (node: T) => boolean;
  /**
   * The keys already read, shared between trees that show the same source.
   * @default a set of this tree's own
   */
  loaded?: Set<string>;
}

const without = (set: Set<string>, key: string) => {
  const next = new Set(set);
  next.delete(key);
  return next;
};
const adding = (set: Set<string>, key: string) => new Set(set).add(key);

/**
 * Which branches of a tree are open, being read, or folded by hand after a
 * search or a filter opened them.
 *
 * A `forced` branch (opened by a search or a filter) starts open, so what is
 * folded there is the exception — `closed`; a new search or filter opens
 * them all again (`reopen`). Any other branch is open when it is in `open`.
 */
export function useTreeState<T extends TreeNode = TreeNode>(
  initialOpen: Iterable<string> = [],
  { load, needsLoad, loaded: sharedLoaded }: UseTreeStateOptions<T> = {}
) {
  const ownLoaded = useRef<Set<string>>(new Set());
  const loaded = sharedLoaded ?? ownLoaded.current;
  const [open, setOpen] = useState<Set<string>>(() => {
    const keys = new Set(initialOpen);
    for (const k of keys) loaded.add(k);
    return keys;
  });
  const [loading, setLoading] = useState<Set<string>>(() => new Set());
  const [closed, setClosed] = useState<Set<string>>(() => new Set());

  const read = useCallback(
    async (node: T) => {
      setLoading((s) => adding(s, node.key));
      try {
        await load?.(node);
      } finally {
        loaded.add(node.key);
        setLoading((s) => without(s, node.key));
      }
    },
    [load, loaded]
  );

  const isOpen = useCallback(
    (node: T) => (node.forced ? !closed.has(node.key) : open.has(node.key)),
    [open, closed]
  );

  const toggle = useCallback(
    (node: T) => {
      if (node.forced) {
        setClosed((s) =>
          s.has(node.key) ? without(s, node.key) : adding(s, node.key)
        );
        return;
      }
      if (open.has(node.key)) {
        setOpen((s) => without(s, node.key));
        return;
      }
      const mustRead =
        !!load && (needsLoad ? needsLoad(node) : !loaded.has(node.key));
      if (!mustRead) {
        setOpen((s) => adding(s, node.key));
        return;
      }
      read(node).then(() => setOpen((s) => adding(s, node.key)));
    },
    [open, load, needsLoad, loaded, read]
  );

  /** Read a branch again (a source's refresh): `loading` while it runs. */
  const refresh = useCallback((node: T) => read(node), [read]);

  /** A new search or filter: every branch it opens is open again. */
  const reopen = useCallback(
    () => setClosed((s) => (s.size ? new Set() : s)),
    []
  );

  return { open, closed, loading, isOpen, toggle, refresh, reopen };
}
