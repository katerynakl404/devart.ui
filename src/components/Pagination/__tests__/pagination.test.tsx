import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Pagination } from '../index';

const baseProps = {
  currentPage: 1,
  totalPages: 1,
  siblingCount: 1,
  boundaryCount: 1,
  showFirstLast: true,
  showPrevNext: true,
  onPageChange: () => {},
};

describe('Pagination hideOnSinglePage', () => {
  it('renders the pager at one page while the prop is off', () => {
    const { container } = render(<Pagination {...baseProps} />);

    expect(container).not.toBeEmptyDOMElement();
    expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
  });

  it('renders nothing at one page once the prop is on', () => {
    const { container } = render(
      <Pagination {...baseProps} hideOnSinglePage />
    );

    expect(container).toBeEmptyDOMElement();
  });

  /** An empty list has no page to show either. */
  it('renders nothing at zero pages', () => {
    const { container } = render(
      <Pagination {...baseProps} totalPages={0} hideOnSinglePage />
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('takes the range readout with it', () => {
    const { container } = render(
      <Pagination
        {...baseProps}
        totalItems={12}
        pageSize={25}
        hideOnSinglePage
      />
    );

    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByText(/Showing/)).toBeNull();
  });

  it('changes nothing from two pages up', () => {
    render(<Pagination {...baseProps} totalPages={2} hideOnSinglePage />);

    expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '2' })).toBeInTheDocument();
  });
});
