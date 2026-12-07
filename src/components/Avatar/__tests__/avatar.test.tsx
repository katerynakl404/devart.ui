import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Avatar, AvatarFallback } from '../index';

describe('Avatar', () => {
  it('carries the 24 step the ladder was missing', () => {
    const { container } = render(
      <Avatar size="2xs">
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    );

    expect(container.firstChild).toHaveClass('size-6');
  });

  it('spells the 20 step as IconButton spells its own', () => {
    const { container } = render(
      <Avatar size="3xs">
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    );

    expect(container.firstChild).toHaveClass('size-5');
  });

  /**
   * The initials used to be one size at every step. jsdom lays nothing out, so
   * what the test can hold is that the fallback takes a step from the avatar at
   * all, and that two different avatars give it two different ones.
   */
  it('sizes the initials from the avatar, not from itself', () => {
    const { rerender } = render(
      <Avatar size="3xs">
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    );
    expect(screen.getByText('JD')).toHaveClass('text-xxs');

    rerender(
      <Avatar size="xl">
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    );
    expect(screen.getByText('JD')).toHaveClass('text-base');
  });

  it('takes the default step when the avatar names none', () => {
    render(
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    );

    expect(screen.getByText('JD')).toHaveClass('text-sm');
  });
});
