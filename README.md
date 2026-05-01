# Customer Churn & Revenue Optimization

A React + Vite app that visualizes customer churn, revenue segmentation, and retention impact for a churn optimization story. The interface lets users explore customer segments and simulate churn reduction outcomes for high-value cohorts.

## Features

- Interactive segment explorer for Top 20%, Mid 50%, and New customer cohorts
- Revenue share, churn rate, ARPU, and LTV metrics by segment
- Retention curve visualization for cohort performance
- Churn reduction impact simulator with retained customer and recovered revenue estimates
- Built with React, Vite, Tailwind CSS, and Framer Motion

## Getting Started

### Prerequisites

- Node.js 20+ recommended
- npm or another compatible package manager

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open the URL shown in the terminal to preview the app locally.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project Structure

- `src/App.tsx` - main application UI and interaction logic
- `src/main.tsx` - React app entry point
- `src/index.css` - global styling and Tailwind imports
- `public/images/` - visual assets used by the landing screen

## Tech Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion

## Notes

This project is a demo visualization for customer churn analysis and revenue optimization. The app uses example cohort data to demonstrate segmentation and business impact modeling.
