import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  SegmentedControl,
  SegmentedControlList,
  SegmentedControlTrigger,
} from '../index';

// jsdom has no layout, so the heights are read off the classes: sm 28 · md 32 ·
// lg 38 by the control's full height (trigger + the track's 6). md is the
// default and sits level with Button sm; lg is what md was before the step.
const trigger = (size?: 'sm' | 'md' | 'lg') => {
  render(
    <SegmentedControl size={size} defaultValue="a">
      <SegmentedControlList>
        <SegmentedControlTrigger value="a">{`A-${size ?? 'default'}`}</SegmentedControlTrigger>
        <SegmentedControlTrigger value="b">B</SegmentedControlTrigger>
      </SegmentedControlList>
    </SegmentedControl>
  );
  return screen
    .getByText(`A-${size ?? 'default'}`)
    .closest('button') as HTMLElement;
};

describe('SegmentedControl sizes', () => {
  it('sm is a 22px trigger: 28px with the track, level with Button xs', () => {
    const el = trigger('sm');
    expect(el.className).toContain('h-[1.375rem]');
    expect(el.className).not.toContain('h-5');
  });

  it('md is the middle step: a 26px trigger, 32px with the track', () => {
    const el = trigger('md');
    expect(el.className).toContain('h-[1.625rem]');
    expect(el.className).not.toContain('h-8');
  });

  it('lg is the old md: a 32px trigger', () => {
    expect(trigger('lg').className).toContain('h-8');
  });

  it('defaults to md', () => {
    expect(trigger().className).toContain('h-[1.625rem]');
  });
});
