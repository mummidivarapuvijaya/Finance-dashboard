# Finance Dashboard UI

React app (Create React App) with mock data and client-side state—no backend.

## Setup

Node.js (LTS) and npm:

```bash
cd finance-dashboard
npm install
npm start
```

App: [http://localhost:3000](http://localhost:3000). Build: `npm run build`.

## Features

- Summary cards (balance, income, expenses), balance trend line chart, spending-by-category chart.
- Transactions table with search, filters, sort; **Viewer** (read-only) vs **Admin** (add/edit/delete) via header dropdown.
- Insights (top category, monthly comparison, cash-flow note). State: Context + `useReducer`.
- Dark mode, `localStorage` for data/role/theme, CSV export of filtered transactions.

Data: positive amounts; `income` / `expense` sets sign. Balance = opening balance in `src/data/mockData.js` + net of transactions.
