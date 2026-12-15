import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TooltipProvider } from '../../Tooltip';
import { Tabs, TabsList, TabsTrigger } from '..';

const REASON = 'Add a connection first';

const strip = () => (
  <TooltipProvider>
    <Tabs defaultValue="overview">
      <TabsList overflow="none">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="model">Data model</TabsTrigger>
        <TabsTrigger value="permissions" disabled disabledReason={REASON}>
          Permissions
        </TabsTrigger>
        <TabsTrigger value="access" disabled>
          Effective access
        </TabsTrigger>
      </TabsList>
    </Tabs>
  </TooltipProvider>
);

const tab = (name: string) => screen.getByRole('tab', { name });

describe('a tab that says why it is off', () => {
  it('is soft-disabled, so the reason can be reached', () => {
    render(strip());
    expect(tab('Permissions')).toHaveAttribute('aria-disabled', 'true');
    expect(tab('Permissions')).not.toBeDisabled();
  });

  it('leaves a tab with no reason natively disabled', () => {
    render(strip());
    expect(tab('Effective access')).toBeDisabled();
    expect(tab('Effective access')).not.toHaveAttribute('aria-disabled');
  });

  it('does not open under the pointer', () => {
    render(strip());
    fireEvent.mouseDown(tab('Permissions'), { button: 0 });
    expect(tab('Permissions')).toHaveAttribute('aria-selected', 'false');
    expect(tab('Overview')).toHaveAttribute('aria-selected', 'true');
  });

  it('does not open on Enter or Space', () => {
    render(strip());
    for (const key of ['Enter', ' ']) {
      fireEvent.keyDown(tab('Permissions'), { key });
    }
    expect(tab('Permissions')).toHaveAttribute('aria-selected', 'false');
    expect(tab('Overview')).toHaveAttribute('aria-selected', 'true');
  });

  it('does not open on focus, which a plain strip opens a tab on', () => {
    render(strip());
    act(() => {
      tab('Permissions').focus();
    });
    expect(tab('Permissions')).toHaveFocus();
    expect(tab('Permissions')).toHaveAttribute('aria-selected', 'false');
    expect(tab('Overview')).toHaveAttribute('aria-selected', 'true');

    // The tab beside it still opens on focus, so nothing was turned off for
    // the strip as a whole.
    act(() => {
      tab('Data model').focus();
    });
    expect(tab('Data model')).toHaveAttribute('aria-selected', 'true');
  });

  it('the arrows reach it and stop there', async () => {
    render(strip());
    act(() => {
      tab('Overview').focus();
    });
    // Radix moves the roving focus in a timeout of its own.
    fireEvent.keyDown(tab('Overview'), { key: 'ArrowRight' });
    await waitFor(() => expect(tab('Data model')).toHaveFocus());
    fireEvent.keyDown(tab('Data model'), { key: 'ArrowRight' });
    await waitFor(() => expect(tab('Permissions')).toHaveFocus());

    expect(tab('Data model')).toHaveAttribute('aria-selected', 'true');

    // The one with no reason is out of the rotation, as Radix leaves it:
    // the arrow finds nothing past it and the focus stays put.
    fireEvent.keyDown(tab('Permissions'), { key: 'ArrowRight' });
    await waitFor(() => expect(tab('Permissions')).toHaveFocus());
    expect(tab('Effective access')).not.toHaveFocus();
  });

  it('says the reason on keyboard focus', async () => {
    render(strip());
    fireEvent.keyDown(document, { key: 'Tab' });
    act(() => {
      tab('Permissions').focus();
    });
    await waitFor(() =>
      expect(screen.getByRole('tooltip')).toHaveTextContent(REASON)
    );
  });
  // A root given neither `value` nor `defaultValue`: Radix would keep the
  // open tab itself and only tell the kit afterwards, so a refusal on the
  // root would cancel the kit’s copy of the value while the panel had
  // already switched. The root is controlled on every path for that reason.
  it('stays shut on a strip with no tab open', () => {
    render(
      <TooltipProvider>
        <Tabs>
          <TabsList overflow="none">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="permissions" disabled disabledReason={REASON}>
              Permissions
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </TooltipProvider>
    );
    fireEvent.mouseDown(tab('Permissions'), { button: 0 });
    act(() => {
      tab('Permissions').focus();
    });
    fireEvent.keyDown(tab('Permissions'), { key: 'Enter' });
    expect(tab('Permissions')).toHaveAttribute('aria-selected', 'false');
  });
});
