# Finance Dashboard UI
live link:https://finance-dashboard-ui-seven-sigma.vercel.app/
A visually stunning, completely responsive Finance Dashboard built for tracking transactions dynamically. Developed using React, modern Tailwind CSS styling, and Recharts.

## Features

- **Responsive Viewport**: Transitions seamlessly into stacked mobile views with bottom navigation, ensuring functional access globally.
- **Dynamic Role Management**: Features built-in mock "Viewer" vs "Admin" access tracking where admins have real-time transactional data-editing rights.
- **Persistent Memory**: Uses seamless LocalStorage synchronization to remember additions/deletions accurately across browser refreshes.
- **Organic Insight Analytics**: Calculates exact percentage-shifts from past accounting periods cleanly without relying on hard-coded or static mathematics.
- **Responsive Charts & Graphs**: Embedded Line and Pie charts that flex naturally across containers and fail securely when wiped of active transactions.

## Technologies Used

- **React** (+ Hooks `useState`, `useEffect`)
- **Vite**
- **Tailwind CSS v3**
- **Recharts**
- **Lucide React** (icons)

## Running Locally

1. Install all system dependencies directly from the package manager:
```bash
npm install
```

2. Boot into the development proxy server running silently over localhost:
```bash
npm run dev
```
Navigate to your active localhost terminal link (typically \`http://localhost:5173\`) in your web browser.

## Project Structure
- **/src/components/Sidebar.jsx**: Adaptive Left / Bottom Navigation Bar configuration mapping global features natively.
- **/src/components/TransactionTable.jsx**: Full data sorting, tracking, highlighting and admin-management tables mapped iteratively.
- **/src/components/Charts.jsx**: Self-loading dynamic dashboard analytics charting layout wrappers for native pie/lines handling missing nodes properly.
- **/src/components/AddTransaction.jsx**: Secure data validation modal built directly tracking float mathematics perfectly into the layout map.
