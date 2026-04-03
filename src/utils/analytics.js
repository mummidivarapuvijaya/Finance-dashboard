import { OPENING_BALANCE } from '../data/mockData';

function signed(t) {
  return t.type === 'income' ? t.amount : -t.amount;
}

export function balanceTrendByMonth(transactions, monthsBack = 6) {
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
  const now = new Date();
  const points = [];
  for (let i = monthsBack - 1; i >= 0; i--) {
    const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
    const label = end.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
    let bal = OPENING_BALANCE;
    sorted.forEach((t) => {
      if (new Date(t.date) <= end) bal += signed(t);
    });
    points.push({ label, balance: Math.round(bal * 100) / 100 });
  }
  return points;
}

export function spendingByCategory(transactions) {
  const map = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
    .sort((a, b) => b.value - a.value);
}

export function highestSpendingCategory(transactions) {
  const rows = spendingByCategory(transactions);
  if (!rows.length) return null;
  return rows[0];
}

export function monthlyExpenseComparison(transactions) {
  const now = new Date();
  const thisY = now.getFullYear();
  const thisM = now.getMonth();
  const prev = new Date(thisY, thisM - 1, 1);
  const prevY = prev.getFullYear();
  const prevM = prev.getMonth();
  let thisMonth = 0;
  let lastMonth = 0;
  transactions.forEach((t) => {
    if (t.type !== 'expense') return;
    const d = new Date(t.date);
    if (d.getFullYear() === thisY && d.getMonth() === thisM) thisMonth += t.amount;
    else if (d.getFullYear() === prevY && d.getMonth() === prevM) lastMonth += t.amount;
  });
  const pct =
    lastMonth > 0 ? Math.round(((thisMonth - lastMonth) / lastMonth) * 1000) / 10 : null;
  return {
    thisMonth: Math.round(thisMonth * 100) / 100,
    lastMonth: Math.round(lastMonth * 100) / 100,
    pctChange: pct,
  };
}

export function buildInsights(transactions, totals) {
  const high = highestSpendingCategory(transactions);
  const comp = monthlyExpenseComparison(transactions);
  const expenses = transactions.filter((t) => t.type === 'expense');
  const expenseSum = expenses.reduce((s, t) => s + t.amount, 0);
  const avgExpense = expenseSum / Math.max(1, expenses.length);
  const list = [];

  if (high) {
    list.push({
      id: 'top-cat',
      title: 'Top spending category',
      body: `${high.name} leads your expenses at $${high.value.toFixed(2)} total.`,
    });
  }
  if (comp.lastMonth > 0 || comp.thisMonth > 0) {
    const dir =
      comp.pctChange == null
        ? 'Not enough history to compare.'
        : comp.pctChange > 0
          ? `Up ${comp.pctChange}% from last month.`
          : comp.pctChange < 0
            ? `Down ${Math.abs(comp.pctChange)}% from last month.`
            : 'Flat vs last month.';
    list.push({
      id: 'month-compare',
      title: 'Monthly spend',
      body: `This month: $${comp.thisMonth.toFixed(2)} · Last month: $${comp.lastMonth.toFixed(2)} · ${dir}`,
    });
  }
  list.push({
    id: 'avg',
    title: 'Average expense',
    body: `Across ${expenses.length} expense entries, the average is $${avgExpense.toFixed(2)}.`,
  });
  if (totals.netFlow >= 0) {
    list.push({
      id: 'net-positive',
      title: 'Cash flow',
      body: 'Income currently covers expenses with a positive net flow.',
    });
  } else {
    list.push({
      id: 'net-negative',
      title: 'Cash flow',
      body: 'Expenses exceed income in the recorded period — worth reviewing discretionary categories.',
    });
  }
  return list;
}
