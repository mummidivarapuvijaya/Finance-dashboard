import React, { useMemo, useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { CATEGORIES } from '../data/mockData';
import { formatCurrency, formatDate } from '../utils/format';
import { exportTransactionsCsv } from '../utils/exportCsv';
import TransactionFormModal from './TransactionFormModal';

function newId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function TransactionsPanel() {
  const {
    dispatch,
    filters,
    filteredTransactions,
    transactions,
    isAdmin,
  } = useFinance();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const categoryOptions = useMemo(() => {
    const set = new Set(CATEGORIES);
    transactions.forEach((t) => set.add(t.category));
    return ['all', ...Array.from(set).sort()];
  }, [transactions]);

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (row) => {
    if (!isAdmin) return;
    setEditing(row);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditing(null);
  };

  const handleSave = (payload) => {
    if (payload.id) {
      dispatch({ type: 'UPDATE_TRANSACTION', payload });
    } else {
      dispatch({
        type: 'ADD_TRANSACTION',
        payload: { ...payload, id: newId() },
      });
    }
  };

  const handleDelete = (id) => {
    if (!isAdmin) return;
    if (window.confirm('Remove this transaction?')) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    }
  };

  const handleExport = () => {
    exportTransactionsCsv(filteredTransactions, 'finance-transactions.csv');
  };

  return (
    <section id="transactions" className="transactions section-anchor" aria-label="Transactions">
      <div className="transactions__head">
        <h2 className="section-title">Transactions</h2>
        <div className="transactions__toolbar">
          {isAdmin && (
            <button type="button" className="btn btn--primary" onClick={openAdd}>
              Add transaction
            </button>
          )}
          <button type="button" className="btn btn--ghost" onClick={handleExport}>
            Export CSV
          </button>
        </div>
      </div>

      <div className="filters">
        <label className="field field--inline">
          <span className="sr-only">Search</span>
          <input
            type="search"
            placeholder="Search category, note, amount…"
            value={filters.search}
            onChange={(e) =>
              dispatch({ type: 'SET_FILTER', payload: { search: e.target.value } })
            }
            aria-label="Search transactions"
          />
        </label>
        <label className="field field--inline">
          <span>Type</span>
          <select
            className="select"
            value={filters.typeFilter}
            onChange={(e) =>
              dispatch({ type: 'SET_FILTER', payload: { typeFilter: e.target.value } })
            }
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>
        <label className="field field--inline">
          <span>Category</span>
          <select
            className="select"
            value={filters.category}
            onChange={(e) =>
              dispatch({ type: 'SET_FILTER', payload: { category: e.target.value } })
            }
          >
            {categoryOptions.map((c) => (
              <option key={c} value={c}>
                {c === 'all' ? 'All categories' : c}
              </option>
            ))}
          </select>
        </label>
        <label className="field field--inline">
          <span>Sort</span>
          <select
            className="select"
            value={`${filters.sortBy}-${filters.sortDir}`}
            onChange={(e) => {
              const [sortBy, sortDir] = e.target.value.split('-');
              dispatch({ type: 'SET_FILTER', payload: { sortBy, sortDir } });
            }}
          >
            <option value="date-desc">Date (newest)</option>
            <option value="date-asc">Date (oldest)</option>
            <option value="amount-desc">Amount (high)</option>
            <option value="amount-asc">Amount (low)</option>
          </select>
        </label>
        <button type="button" className="btn btn--ghost btn--small" onClick={() => dispatch({ type: 'RESET_FILTERS' })}>
          Reset filters
        </button>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon" aria-hidden />
          <h3 className="empty-state__title">No transactions yet</h3>
          <p className="empty-state__text">
            {isAdmin
              ? 'Add your first transaction to populate the dashboard and charts.'
              : 'Ask an admin to add data, or switch to Admin role for this demo.'}
          </p>
          {isAdmin && (
            <button type="button" className="btn btn--primary" onClick={openAdd}>
              Add transaction
            </button>
          )}
        </div>
      ) : filteredTransactions.length === 0 ? (
        <div className="empty-state empty-state--soft">
          <h3 className="empty-state__title">No matches</h3>
          <p className="empty-state__text">Try adjusting search or filters.</p>
          <button type="button" className="btn btn--ghost" onClick={() => dispatch({ type: 'RESET_FILTERS' })}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Category</th>
                <th scope="col">Type</th>
                <th scope="col">Note</th>
                <th scope="col" className="num">
                  Amount
                </th>
                {isAdmin && <th scope="col">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((row) => (
                <tr
                  key={row.id}
                  className={isAdmin ? 'data-table__row--clickable' : undefined}
                  onClick={isAdmin ? () => openEdit(row) : undefined}
                  onKeyDown={
                    isAdmin
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openEdit(row);
                          }
                        }
                      : undefined
                  }
                  tabIndex={isAdmin ? 0 : undefined}
                  title={isAdmin ? 'Click to edit' : undefined}
                >
                  <td>{formatDate(row.date)}</td>
                  <td>{row.category}</td>
                  <td>
                    <span className={`pill pill--${row.type}`}>{row.type}</span>
                  </td>
                  <td className="muted">{row.note || '—'}</td>
                  <td className={`num num--${row.type}`}>
                    {row.type === 'expense' ? '−' : '+'}
                    {formatCurrency(row.amount)}
                  </td>
                  {isAdmin && (
                    <td>
                      <button
                        type="button"
                        className="btn btn--danger-ghost btn--small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(row.id);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <TransactionFormModal
        open={modalOpen}
        onClose={closeModal}
        onSave={handleSave}
        initial={editing}
      />
    </section>
  );
}
