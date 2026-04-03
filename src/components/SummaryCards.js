import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/format';

export default function SummaryCards() {
  const { totals, openingBalance } = useFinance();

  const cards = [
    {
      key: 'balance',
      label: 'Total balance',
      value: formatCurrency(totals.balance),
      hint: `Includes opening ${formatCurrency(openingBalance)}`,
      accent: 'balance',
    },
    {
      key: 'income',
      label: 'Total income',
      value: formatCurrency(totals.income),
      hint: 'All recorded inflows',
      accent: 'income',
    },
    {
      key: 'expense',
      label: 'Total expenses',
      value: formatCurrency(totals.expense),
      hint: 'All recorded outflows',
      accent: 'expense',
    },
  ];

  return (
    <section id="overview" className="summary section-anchor" aria-label="Financial summary">
      <div className="summary__grid">
        {cards.map((c) => (
          <article key={c.key} className={`summary-card summary-card--${c.accent}`}>
            <h2 className="summary-card__label">{c.label}</h2>
            <p className="summary-card__value">{c.value}</p>
            <p className="summary-card__hint">{c.hint}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
