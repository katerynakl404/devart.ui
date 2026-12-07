import type { Meta, StoryObj } from '@storybook/react-vite';
import { MessageSquare, Settings, Users } from 'lucide-react';
import { Typography } from '../Typography';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './index';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: {
    defaultValue: 'chats',
    size: 'md',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md'],
    },
    defaultValue: { control: false },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="chats">Chats</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="chats">
        <Typography>Chats panel content</Typography>
      </TabsContent>
      <TabsContent value="members">
        <Typography>Members panel content</Typography>
      </TabsContent>
      <TabsContent value="settings">
        <Typography>Settings panel content</Typography>
      </TabsContent>
    </Tabs>
  ),
};

export const WithIcons: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="chats">
          <MessageSquare className="size-4" />
          Chats
        </TabsTrigger>
        <TabsTrigger value="members">
          <Users className="size-4" />
          Members
        </TabsTrigger>
        <TabsTrigger value="settings">
          <Settings className="size-4" />
          Settings
        </TabsTrigger>
      </TabsList>
      <TabsContent value="chats">
        <Typography>Chats panel content</Typography>
      </TabsContent>
      <TabsContent value="members">
        <Typography>Members panel content</Typography>
      </TabsContent>
      <TabsContent value="settings">
        <Typography>Settings panel content</Typography>
      </TabsContent>
    </Tabs>
  ),
};

export const WithDisabledTab: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="chats">Chats</TabsTrigger>
        <TabsTrigger value="members" disabled>
          Members
        </TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="chats">
        <Typography>Chats panel content</Typography>
      </TabsContent>
      <TabsContent value="settings">
        <Typography>Settings panel content</Typography>
      </TabsContent>
    </Tabs>
  ),
};

export const Small: Story = {
  args: { size: 'sm' },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="chats">Chats</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
      </TabsList>
      <TabsContent value="chats">
        <Typography>Chats panel content</Typography>
      </TabsContent>
      <TabsContent value="members">
        <Typography>Members panel content</Typography>
      </TabsContent>
    </Tabs>
  ),
};

/**
 * `count` on a trigger draws a `Counter` after the name. It takes a number, so
 * a tab cannot compute one and forget to render it; `undefined` is a tab with
 * no count, and `0` is drawn, because a tab that hides its count when there is
 * nothing teaches that no number means "many".
 */
export const WithCounts: Story = {
  render: (args) => (
    <Tabs {...args} defaultValue="workspaces">
      <TabsList>
        <TabsTrigger count={3} value="workspaces">
          Workspaces
        </TabsTrigger>
        <TabsTrigger count={12} value="members">
          Members
        </TabsTrigger>
        <TabsTrigger count={0} value="invites">
          Invites
        </TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="workspaces">
        <Typography>Three workspaces</Typography>
      </TabsContent>
      <TabsContent value="members">
        <Typography>Twelve members</Typography>
      </TabsContent>
      <TabsContent value="invites">
        <Typography>No invites yet</Typography>
      </TabsContent>
      <TabsContent value="settings">
        <Typography>Settings panel content</Typography>
      </TabsContent>
    </Tabs>
  ),
};

/**
 * `countLabel` says what the number means. Without it the digits join the tab's
 * name, so a screen reader says "Workspaces 3"; with it the count is hidden
 * from assistive tech and the label is spoken instead.
 */
export const CountWithALabel: Story = {
  render: (args) => (
    <Tabs {...args} defaultValue="queue">
      <TabsList>
        <TabsTrigger count={3} countLabel="3 still sending" value="queue">
          Queue
        </TabsTrigger>
        <TabsTrigger count={128} countLabel="128 delivered" value="sent">
          Sent
        </TabsTrigger>
      </TabsList>
      <TabsContent value="queue">
        <Typography>Queue panel content</Typography>
      </TabsContent>
      <TabsContent value="sent">
        <Typography>Sent panel content</Typography>
      </TabsContent>
    </Tabs>
  ),
};
