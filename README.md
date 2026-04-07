# PulseBoard Dashboard

A feature-rich analytics dashboard built with React, TypeScript, Tailwind CSS, and Recharts.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)

## Features

- **Collapsible Sidebar** -- 7 navigation items with active state highlighting and collapse/expand toggle
- **Stats Cards** -- Total Revenue, Orders, Customers, and Net Profit with trend indicators
- **Revenue Overview** -- Area chart showing monthly revenue, expenses, and profit
- **Sales by Category** -- Donut pie chart with category breakdown
- **Website Traffic** -- Bar chart with daily visitors and page views
- **Recent Activity** -- Live feed of user actions with timestamps
- **Orders Table** -- Filterable table with status badges (Completed, Processing, Shipped, Pending) and pagination
- **Top Products** -- Ranked product list with sales progress bars and growth indicators
- **Performance Metrics** -- Progress bars for Conversion Rate, Avg. Order Value, Customer Satisfaction, Return Rate, and Cart Abandonment
- **Revenue Trend** -- Line chart showing monthly revenue and profit trajectory
- **Quick Stats Footer** -- Sessions, Bounce Rate, Avg Session Duration, Pages/Session
- **Notifications Dropdown** -- Bell icon with unread notification badges
- **Dark Mode Toggle** -- Switch between light and dark themes
- **Responsive Layout** -- Mobile-friendly with hamburger menu and adaptive grid

## Tech Stack

| Technology | Purpose |
|---|---|
| [React 18](https://react.dev) | UI framework |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Vite](https://vitejs.dev) | Build tool and dev server |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first styling |
| [Recharts](https://recharts.org) | Charts and data visualization |
| [Lucide React](https://lucide.dev) | Icon library |

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/usama805/dashboard-app.git
cd dashboard-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

The production build will be output to the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
dashboard-app/
├── public/
│   └── vite.svg
├── src/
│   ├── App.tsx          # Main dashboard component (~916 lines)
│   ├── App.css          # Root styles
│   ├── index.css        # Tailwind imports
│   ├── main.tsx         # Entry point
│   └── lib/
│       └── utils.ts     # Utility functions
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Live Demo

[View Live Dashboard](https://first-session-tracker-4ca0qrvc.devinapps.com)

## License

MIT
