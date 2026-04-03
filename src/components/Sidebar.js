import React from 'react';
import {
  IconChartsNav,
  IconChevronLeft,
  IconInsightsNav,
  IconMenu,
  IconOverview,
  IconTransactionsNav,
  IconWallet,
} from './HeaderIcons';

const NAV = [
  { href: '#overview', label: 'Overview', Icon: IconOverview },
  { href: '#charts', label: 'Charts', Icon: IconChartsNav },
  { href: '#insights', label: 'Insights', Icon: IconInsightsNav },
  { href: '#transactions', label: 'Transactions', Icon: IconTransactionsNav },
];

export default function Sidebar({
  open,
  onNavigate,
  desktopCollapsed,
  onToggleDesktopCollapse,
}) {
  return (
    <>
      <button
        type="button"
        className={`sidebar-backdrop${open ? ' is-visible' : ''}`}
        aria-label="Close menu"
        aria-hidden={!open}
        tabIndex={open ? 0 : -1}
        onClick={onNavigate}
      />
      <aside
        id="app-sidebar"
        className={`sidebar${open ? ' is-open' : ''}${desktopCollapsed ? ' is-desktop-collapsed' : ''}`}
        aria-label="Finance dashboard sections"
      >
        {desktopCollapsed ? (
          <div className="sidebar__collapsed-strip">
            <button
              type="button"
              className="sidebar-expand-btn"
              onClick={onToggleDesktopCollapse}
              aria-label="Open sidebar"
              title="Open sidebar"
            >
              <IconMenu />
            </button>
          </div>
        ) : (
          <div className="sidebar__inner">
            <div className="sidebar__head">
              <p className="sidebar__heading">
                <span className="sidebar__heading-icon" aria-hidden>
                  <IconWallet />
                </span>
                <span className="sidebar__heading-text">Finance hub</span>
              </p>
              <button
                type="button"
                className="sidebar-collapse-btn"
                onClick={onToggleDesktopCollapse}
                aria-label="Collapse sidebar"
                title="Collapse sidebar"
              >
                <IconChevronLeft />
              </button>
            </div>
            <nav className="sidebar__nav">
              {NAV.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  className="sidebar__link"
                  onClick={onNavigate}
                >
                  <Icon />
                  <span>{label}</span>
                </a>
              ))}
            </nav>
          </div>
        )}
      </aside>
    </>
  );
}
