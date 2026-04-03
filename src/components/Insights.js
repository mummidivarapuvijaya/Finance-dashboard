import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { buildInsights } from '../utils/analytics';

export default function Insights() {
  const { transactions, totals } = useFinance();
  const items = useMemo(
    () => buildInsights(transactions, totals),
    [transactions, totals]
  );

  return (
    <section id="insights" className="insights section-anchor" aria-label="Insights">
      <h2 className="section-title">Insights</h2>
      {!transactions.length ? (
        <p className="empty-inline">No data yet — insights will appear when you add transactions.</p>
      ) : (
        <ul className="insights__list">
          {items.map((item, i) => (
            <li key={item.id} className="insight-card" style={{ animationDelay: `${i * 60}ms` }}>
              <h3 className="insight-card__title">{item.title}</h3>
              <p className="insight-card__body">{item.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
