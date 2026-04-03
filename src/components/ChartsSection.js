import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { useFinance } from '../context/FinanceContext';
import { balanceTrendByMonth, spendingByCategory } from '../utils/analytics';
import { formatCurrency } from '../utils/format';

const PIE_COLORS = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
  'var(--chart-6)',
];

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  const v = p.value;
  const isMoney = typeof v === 'number';
  return (
    <div className="chart-tooltip">
      <strong>{label}</strong>
      <div>{isMoney ? formatCurrency(v) : v}</div>
    </div>
  );
}

export default function ChartsSection() {
  const { transactions } = useFinance();
  const trend = useMemo(() => balanceTrendByMonth(transactions, 6), [transactions]);
  const pieData = useMemo(() => spendingByCategory(transactions), [transactions]);
  const emptyPie = pieData.length === 0;

  return (
    <section id="charts" className="charts section-anchor" aria-label="Visualizations">
      <div className="charts__grid">
        <div className="panel chart-panel">
          <h2 className="panel__title">Balance trend</h2>
          <p className="panel__desc">End-of-month balance over the last six months</p>
          <div className="chart-wrap" style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-muted)" />
                <XAxis dataKey="label" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <YAxis
                  tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                  tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`}
                />
                <Tooltip content={<ChartTooltip />} />
                <Line
                  type="monotone"
                  dataKey="balance"
                  stroke="var(--accent)"
                  strokeWidth={2}
                  dot={{ r: 3, fill: 'var(--accent)' }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="panel chart-panel">
          <h2 className="panel__title">Spending by category</h2>
          <p className="panel__desc">Expense breakdown across all recorded data</p>
          {emptyPie ? (
            <p className="empty-inline">No expenses yet — category chart will appear here.</p>
          ) : (
            <div className="chart-wrap" style={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={88}
                    paddingAngle={2}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {pieData.map((_, i) => (
                      <Cell key={pieData[i].name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      background: 'var(--surface-elevated)',
                      border: '1px solid var(--border)',
                      borderRadius: 8,
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
