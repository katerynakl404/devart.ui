'use client';

import { useEffect, useState } from 'react';
import {
  type Decls,
  darkDecls,
  lightDecls,
  ramps,
  resolved,
  tripletToHex,
} from './tokens';

/**
 * Read the stylesheet once per theme and per colour pack.
 *
 * Both are attributes on `<html>` — `class="dark"` and `data-palette` — so one
 * observer covers the theme toolbar and the palette toolbar alike. Without it
 * the hex column would keep showing light-mode values after a theme flip while
 * the swatches beside it had already moved, which is worse than no hex.
 */
function useTokenGraph() {
  const [graph, setGraph] = useState<{
    light: Decls;
    dark: Decls;
    hex: Decls;
  }>({ light: {}, dark: {}, hex: {} });

  useEffect(() => {
    const read = () => {
      const light = lightDecls();
      // The hexes are resolved here rather than per swatch, because `resolved`
      // reads the cascade and the cascade has only just moved: taking them in
      // the same pass as the declarations is what guarantees the printed value
      // and the painted one describe the same moment.
      const hex: Decls = {};
      for (const [, names] of ramps(light)) {
        for (const name of names) hex[name] = tripletToHex(resolved(name));
      }
      setGraph({ light, dark: darkDecls(), hex });
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributeFilter: ['class', 'data-palette'],
    });
    return () => observer.disconnect();
  }, []);

  return graph;
}

export { useTokenGraph };
