import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../index';

const renderTabs = (trigger: React.ReactNode) =>
  render(
    <Tabs defaultValue="a">
      <TabsList>{trigger}</TabsList>
      <TabsContent value="a">Panel</TabsContent>
    </Tabs>
  );

describe('TabsTrigger count', () => {
  it('draws nothing when the tab has no count', () => {
    renderTabs(<TabsTrigger value="a">Workspaces</TabsTrigger>);

    expect(screen.getByRole('tab')).toHaveAccessibleName('Workspaces');
    expect(screen.queryByText('0')).toBeNull();
  });

  /** Zero is a count; hiding it would teach that no number means "many". */
  it('draws a zero', () => {
    renderTabs(
      <TabsTrigger count={0} value="a">
        Invites
      </TabsTrigger>
    );

    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('draws the count after the name, and speaks it as part of the name', () => {
    renderTabs(
      <TabsTrigger count={3} value="a">
        Workspaces
      </TabsTrigger>
    );

    const tab = screen.getByRole('tab');
    expect(tab).toHaveAccessibleName('Workspaces 3');
    // The name first, then the count — the product's own rule.
    expect(tab.textContent).toBe('Workspaces3');
  });

  it('speaks countLabel instead of the bare number, and hides the number', () => {
    renderTabs(
      <TabsTrigger count={3} countLabel="3 still sending" value="a">
        Queue
      </TabsTrigger>
    );

    expect(screen.getByRole('tab')).toHaveAccessibleName(
      'Queue 3 still sending'
    );
    expect(screen.getByText('3')).toHaveAttribute('aria-hidden', 'true');
  });
});
