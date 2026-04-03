export const CATEGORIES = [
  'Food',
  'Transport',
  'Shopping',
  'Bills',
  'Entertainment',
  'Healthcare',
  'Salary',
  'Freelance',
  'Other',
];

const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
};

export const OPENING_BALANCE = 8500;

export const MOCK_TRANSACTIONS = [
  { id: '1', date: daysAgo(2), amount: 48.5, category: 'Food', type: 'expense', note: 'Groceries' },
  { id: '2', date: daysAgo(3), amount: 120, category: 'Transport', type: 'expense', note: 'Transit pass' },
  { id: '3', date: daysAgo(5), amount: 3200, category: 'Salary', type: 'income', note: 'Payroll' },
  { id: '4', date: daysAgo(7), amount: 89.99, category: 'Shopping', type: 'expense', note: 'Supplies' },
  { id: '5', date: daysAgo(9), amount: 210, category: 'Bills', type: 'expense', note: 'Utilities' },
  { id: '6', date: daysAgo(12), amount: 650, category: 'Freelance', type: 'income', note: 'Client invoice' },
  { id: '7', date: daysAgo(14), amount: 42, category: 'Food', type: 'expense', note: 'Dining out' },
  { id: '8', date: daysAgo(16), amount: 15.5, category: 'Entertainment', type: 'expense', note: 'Streaming' },
  { id: '9', date: daysAgo(18), amount: 175, category: 'Healthcare', type: 'expense', note: 'Pharmacy' },
  { id: '10', date: daysAgo(22), amount: 3200, category: 'Salary', type: 'income', note: 'Payroll' },
  { id: '11', date: daysAgo(25), amount: 220, category: 'Shopping', type: 'expense', note: 'Clothing' },
  { id: '12', date: daysAgo(28), amount: 65, category: 'Food', type: 'expense', note: 'Weekly shop' },
  { id: '13', date: daysAgo(35), amount: 95, category: 'Transport', type: 'expense', note: 'Fuel' },
  { id: '14', date: daysAgo(40), amount: 180, category: 'Bills', type: 'expense', note: 'Internet' },
  { id: '15', date: daysAgo(45), amount: 400, category: 'Freelance', type: 'income', note: 'Side project' },
  { id: '16', date: daysAgo(50), amount: 55, category: 'Entertainment', type: 'expense', note: 'Concert' },
  { id: '17', date: daysAgo(55), amount: 3100, category: 'Salary', type: 'income', note: 'Payroll' },
  { id: '18', date: daysAgo(60), amount: 412, category: 'Shopping', type: 'expense', note: 'Electronics' },
  { id: '19', date: daysAgo(65), amount: 33, category: 'Food', type: 'expense', note: 'Coffee' },
  { id: '20', date: daysAgo(72), amount: 145, category: 'Bills', type: 'expense', note: 'Phone' },
];
