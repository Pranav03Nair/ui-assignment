/**
 * Component Name: [page.tsx]
 *
 * Description:
 * User Home Page. Renders Side Panel and respective content Pane via passing values(@constant navSections) to @component SidePanel
 * Currently all panes except for `action-flow` are disabled.
 *
 * Routing:
 * Routed from src\app\page.tsx via router push
 *
 * State:
 * - `activeKey`: This decides the sidepanel - section - component that the users lands on initally
 *
 *
 * External Dependencies:
 * - phosphor-icons/react for Icons
 *
 * Returns:
 * - Function Home, which is the user homepage
 *
 * @returns {export default function Home() {}}
 */

'use client';

import React, { useState } from 'react';
import { ActionFlowPane } from './components/ActionFlowPane';

// Side Panel imports
import { SidePanel } from './components/SidePanel';
import { NavItem, NavSection } from './components/SidePanel';

// Third Party Libraries
import {
  House,
  Gear,
  Users,
  Bell,
  ArrowsClockwise,
  UsersThree,
  FileText,
  User,
  Clipboard,
  Sliders,
  Lock,
  BellRinging,
} from '@phosphor-icons/react';

export default function Home() {
  // Set active panel on User Home Page
  const [activeKey, setActiveKey] = useState<string>('action_flow');

  // Sidepanel Navigation
  const navSections: NavSection[] = [
    {
      title: 'Project',
      items: [
        { key: 'dashboard', label: 'Dashboard', icon: <House size={20} />, disabled: true },
        { key: 'services', label: 'Services', icon: <Gear size={20} />, disabled: true },
        {
          key: 'configurations',
          label: 'Configurations',
          icon: <Sliders size={20} />,
          disabled: true,
          children: [
            { key: 'general', label: 'General', icon: <Gear size={20} />, disabled: true },
            { key: 'security', label: 'Security', icon: <Lock size={20} />, disabled: true },
            {
              key: 'notifications',
              label: 'Notifications',
              icon: <BellRinging size={20} />,
              disabled: true,
            },
          ],
        },
        { key: 'members', label: 'Members', icon: <Users size={20} />, disabled: true },
      ],
    },
    {
      title: 'Notification',
      items: [
        {
          key: 'notification_handler',
          label: 'Notification Handler',
          icon: <Bell size={20} />,
          disabled: true,
        },
        { key: 'action_flow', label: 'Action Flow', icon: <ArrowsClockwise size={20} /> },
        { key: 'groups', label: 'Groups', icon: <UsersThree size={20} />, disabled: true },
        { key: 'templates', label: 'Templates', icon: <FileText size={20} />, disabled: true },
        { key: 'customers', label: 'Customers', icon: <User size={20} />, disabled: true },
        { key: 'logs', label: 'Logs', icon: <Clipboard size={20} />, disabled: true },
      ],
      collapsible: true,
    },
  ];

  // Render Content for Mock Lander Page
  const renderContent = () => {
    // FlattenItem - Pre-processing, Helps find `activeItem` even when deeply nested
    const flattenItems = (items: NavItem[]): NavItem[] => {
      return items.reduce((acc, item) => {
        acc.push(item);
        if (item.children) {
          acc.push(...flattenItems(item.children));
        }
        return acc;
      }, [] as NavItem[]);
    };

    const allItems = navSections.flatMap((section) => flattenItems(section.items));
    const activeItem = allItems.find((item) => item.key === activeKey);

    // Content Pane Render //

    // Working Render for Action Flow
    if (activeItem?.key === 'action_flow') {
      return <ActionFlowPane />;
    }

    // Mock Render for Static Components
    return (
      <div className="h-full w-full flex items-center justify-center">
        <div className="text-center max-w-xl">
          <h1 className="text-3xl font-bold text-text-primary mb-4">{activeItem?.label}</h1>
          <p className="text-text-secondary text-lg">
            {activeItem?.disabled
              ? 'This feature is coming soon!'
              : 'Feature is Mock, Not implemented for assignment'}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full flex bg-background-paper">
      <SidePanel
        sections={navSections}
        activeKey={activeKey}
        onItemSelect={setActiveKey}
        projectName="Dokaai Platform"
      />

      <main className="flex-1 bg-background-default">{renderContent()}</main>
    </div>
  );
}
