'use client';

import { createContext, useContext } from 'react';

type TableContextValue = {
  /**
   * How many columns the frame has. Counted from the header's own cells, so no
   * row has to be told; `columnCount` on `Table` overrides it for a table whose
   * header is drawn elsewhere or not at all.
   */
  columnCount: number;
};

/**
 * `null` outside a `Table`, so a `TableCell` used on its own behaves as a cell
 * and not as a cell that thinks it spans a table it is not in.
 */
const TableContext = createContext<TableContextValue | null>(null);

const useTableColumnCount = () => useContext(TableContext)?.columnCount;

export { TableContext, useTableColumnCount };
