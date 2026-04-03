import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { MOCK_TRANSACTIONS, OPENING_BALANCE } from '../data/mockData';

const STORAGE_TX = 'finance_dashboard_transactions';
const STORAGE_THEME = 'finance_dashboard_theme';
const STORAGE_ROLE = 'finance_dashboard_role';

function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_TX);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch {}
  return MOCK_TRANSACTIONS.map((t) => ({ ...t }));
}

const initialFilters = {
  search: '',
  typeFilter: 'all',
  category: 'all',
  sortBy: 'date',
  sortDir: 'desc',
};

function financeReducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'RESET_FILTERS':
      return { ...state, filters: { ...initialFilters } };
    default:
      return state;
  }
}

const FinanceContext = createContext(null);

function readStoredRole() {
  try {
    const r = localStorage.getItem(STORAGE_ROLE);
    if (r === 'admin' || r === 'viewer') return r;
  } catch {}
  return 'viewer';
}

function readStoredTheme() {
  try {
    const t = localStorage.getItem(STORAGE_THEME);
    if (t === 'dark' || t === 'light') return t;
  } catch {}
  return 'light';
}

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, {
    transactions: loadTransactions(),
    role: readStoredRole(),
    theme: readStoredTheme(),
    filters: { ...initialFilters },
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TX, JSON.stringify(state.transactions));
    } catch {}
  }, [state.transactions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ROLE, state.role);
    } catch {}
  }, [state.role]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_THEME, state.theme);
    } catch {}
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  const filteredTransactions = useMemo(() => {
    let list = [...state.transactions];
    const { search, typeFilter, category, sortBy, sortDir } = state.filters;
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (t) =>
          t.category.toLowerCase().includes(q) ||
          (t.note && t.note.toLowerCase().includes(q)) ||
          String(t.amount).includes(q)
      );
    }
    if (typeFilter !== 'all') {
      list = list.filter((t) => t.type === typeFilter);
    }
    if (category !== 'all') {
      list = list.filter((t) => t.category === category);
    }
    list.sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'date') {
        cmp = new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'amount') {
        cmp = a.amount - b.amount;
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return list;
  }, [state.transactions, state.filters]);

  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;
    state.transactions.forEach((t) => {
      if (t.type === 'income') income += t.amount;
      else expense += t.amount;
    });
    const balance = OPENING_BALANCE + income - expense;
    return { income, expense, balance, netFlow: income - expense };
  }, [state.transactions]);

  const isAdmin = state.role === 'admin';

  const value = useMemo(
    () => ({
      ...state,
      dispatch,
      filteredTransactions,
      totals,
      isAdmin,
      openingBalance: OPENING_BALANCE,
    }),
    [state, dispatch, filteredTransactions, totals, isAdmin]
  );

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used within FinanceProvider');
  return ctx;
}
