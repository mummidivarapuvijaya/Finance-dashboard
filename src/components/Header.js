import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { IconClose, IconEye, IconMenu, IconMoon, IconPencil, IconSun } from './HeaderIcons';

export default function Header({ menuOpen, onMenuToggle }) {
  const { role, theme, dispatch } = useFinance();

  return (
    <header className="app-header">
      <div className="app-header__brand">
        <button
          type="button"
          className="header-menu-btn"
          onClick={onMenuToggle}
          aria-expanded={menuOpen}
          aria-controls="app-sidebar"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        >
          {menuOpen ? <IconClose /> : <IconMenu />}
        </button>
        <span className="app-header__mark" aria-hidden />
        <div>
          <h1 className="app-header__title">Finance Dashboard</h1>
          <p className="app-header__subtitle">Track activity, spending, and cash flow</p>
        </div>
      </div>
      <div className="app-header__controls">
        <div className="role-toggle" role="group" aria-label="Role">
          <button
            type="button"
            className={`role-toggle__btn${role === 'viewer' ? ' is-active' : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'viewer' })}
            aria-pressed={role === 'viewer'}
          >
            <IconEye />
            <span className="role-toggle__label">Viewer</span>
          </button>
          <button
            type="button"
            className={`role-toggle__btn${role === 'admin' ? ' is-active' : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'admin' })}
            aria-pressed={role === 'admin'}
          >
            <IconPencil />
            <span className="role-toggle__label">Admin</span>
          </button>
        </div>
        <button
          type="button"
          className="icon-toggle"
          onClick={() =>
            dispatch({ type: 'SET_THEME', payload: theme === 'dark' ? 'light' : 'dark' })
          }
          aria-pressed={theme === 'dark'}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        >
          {theme === 'dark' ? <IconSun /> : <IconMoon />}
        </button>
      </div>
    </header>
  );
}
