import { Ellipsis } from 'lucide-react';

import { type PaginationSize, paginationEllipsisVariants } from './size';

const EllipsisIndicator = ({ size = 'sm' }: { size?: PaginationSize }) => (
  <span aria-hidden className={paginationEllipsisVariants({ size })}>
    <Ellipsis />
  </span>
);

EllipsisIndicator.displayName = 'EllipsisIndicator';

export { EllipsisIndicator };
