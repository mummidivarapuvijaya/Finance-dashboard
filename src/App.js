import React, { useCallback, useEffect, useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import SummaryCards from './components/SummaryCards';
import ChartsSection from './components/ChartsSection';
import Insights from './components/Insights';
import TransactionsPanel from './components/TransactionsPanel';
import './App.css';

const SIDEBAR_COLLAPSED_KEY = 'finance_sidebar_collapsed';

function useIsMobile(breakpoint = 900) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(`(max-width: ${breakpoint}px)`).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [breakpoint]);

  return isMobile;
}

function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1';
    } catch {
      return false;
    }
  });

  const isMobile = useIsMobile(900);
  const desktopCollapsed = sidebarCollapsed && !isMobile;

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((o) => !o), []);

  const toggleSidebarCollapse = useCallback(() => {
    setSidebarCollapsed((c) => {
      const next = !c;
      try {
        localStorage.setItem(SIDEBAR_COLLAPSED_KEY, next ? '1' : '0');
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return (
    <div className="app-shell">
      <div
        className={`app-shell__sidebar-rail${desktopCollapsed ? ' is-collapsed' : ''}`}
      >
        <Sidebar
          open={menuOpen}
          onNavigate={closeMenu}
          desktopCollapsed={desktopCollapsed}
          onToggleDesktopCollapse={toggleSidebarCollapse}
        />
      </div>
      <div className="app-shell__column">
        <Header menuOpen={menuOpen} onMenuToggle={toggleMenu} />
        <div className="app-shell__body">
          <div className="app-shell__body-inner">
            <main className="app-main">
              <SummaryCards />
              <ChartsSection />
              <Insights />
              <TransactionsPanel />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <FinanceProvider>
      <AppLayout />
    </FinanceProvider>
  );
}

export default App;
