/**
 * Component Name: [SidePanel.tsx]
 *
 * Description:
 * Re-usable SidePanel components. Used to render sections and categories for user to navigate between.
 *
 * Rendering:
 * Rendered from src\app\action-flow\page.tsx via component rendering
 *
 * State:
 * - `collapsedSections`: Controls entire sections - collapsed or not
 * - `expandedItems`: Controls individual items that have children
 *
 * Returns:
 * - @component SidePanel
 *
 * @returns {export const SidePanel: React.FC<{...props}>}
 */

'use client';

import React, { useState } from 'react';

// Structure of Navigation Items of a Section
export interface NavItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  children?: NavItem[];
}

// Navigation Sections containing Navigation Items
export interface NavSection {
  title: string;
  items: NavItem[];
  collapsible?: boolean;
}

// SidePanel Component
export const SidePanel: React.FC<{
  sections: NavSection[];
  activeKey: string;
  onItemSelect: (key: string) => void;
  projectName?: string;
}> = ({ sections, activeKey, onItemSelect, projectName = 'Project' }) => {
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleSection = (title: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const toggleItem = (key: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Rendering Individual Side Pane Item
  const renderNavItem = (item: NavItem, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems[item.key];
    const isActive = activeKey === item.key;

    return (
      <div key={item.key} className={`${level > 0 ? 'ml-4' : ''}`}>
        <button
          onClick={() => {
            if (!item.disabled) {
              onItemSelect(item.key);
              if (hasChildren) {
                toggleItem(item.key);
              }
            }
          }}
          disabled={item.disabled}
          className={`w-full text-left px-4 py-2.5 rounded-lg transition-all duration-200 flex items-center ${
            isActive
              ? 'bg-primary-main text-white shadow-sm'
              : item.disabled
                ? 'text-text-disabled cursor-not-allowed'
                : 'text-text-primary hover:bg-primary-main/10'
          }`}
          tabIndex={item.disabled ? -1 : 0}
        >
          {item.icon && <span className="mr-3 flex-shrink-0">{item.icon}</span>}
          <span className="font-medium flex-1 text-left truncate">{item.label}</span>
          {hasChildren && (
            <svg
              className={`w-4 h-4 transition-transform duration-200 flex-shrink-0 ${
                isExpanded ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          )}

          {/* Disabled Item Render */}
          {item.disabled && !hasChildren && (
            <span className="ml-2 text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full flex-shrink-0">
              Soon
            </span>
          )}
        </button>

        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.children!.map((child) => renderNavItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside
      className="w-64 min-h-screen shrink-0 border-r border-text-secondary/20 bg-white flex flex-col py-4 h-full shadow-lg"
      role="navigation"
    >
      <div className="px-4 py-3 text-lg font-bold text-text-primary border-b border-text-secondary/10 mb-4">
        {projectName}
      </div>
      <nav className="flex-1 overflow-y-auto px-2">
        {sections.map((section) => (
          <div key={section.title} className="mb-4">
            <button
              onClick={() => section.collapsible && toggleSection(section.title)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  section.collapsible && toggleSection(section.title);
                }
              }}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold uppercase tracking-wide text-text-secondary hover:bg-background-offset-weak rounded-lg transition-colors ${
                section.collapsible ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <span>{section.title}</span>
              {section.collapsible && (
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    collapsedSections[section.title] ? '' : 'rotate-180'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              )}
            </button>

            {(!section.collapsible || !collapsedSections[section.title]) && (
              <div id={`section-${section.title}`} className="mt-1 space-y-1">
                {section.items.map((item) => renderNavItem(item))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
};
