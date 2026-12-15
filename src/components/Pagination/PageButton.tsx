'use client';

import { Button } from '../Button';
import type { PaginationSize } from './size';

interface Props {
  page: number;
  isActive: boolean;
  onClick: () => void;
  size?: PaginationSize;
}

const PageButton = ({ page, isActive, onClick, size = 'sm' }: Props) => (
  <Button
    type="button"
    variant={isActive ? 'primary' : 'secondary'}
    size={size}
    rounded="md"
    square
    onClick={onClick}
    aria-current={isActive ? 'page' : undefined}
  >
    {page}
  </Button>
);

PageButton.displayName = 'PageButton';

export { PageButton };
