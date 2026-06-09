# GO-BRICS Team Performance Dashboard (TASK_O09)

A live team performance tracking web application built with **React**, **Vite**, **Tailwind CSS v4**, **Recharts**, and **Lucide Icons**. This dashboard is styled in a premium black-and-green matrix-like aesthetic, optimized for both desktop/mobile viewports and high-contrast A4 print layouts.

## Key Features

### 1. Tab 1 — Overview (Default View)
*   **Performance Metrics:** 4 summary cards showing Total GBP Earned (4,280 GBP), Tasks Completed (47), Active Members (8), and Top Performer (Krisshna).
*   **Earnings BarChart:** Visualizes GBP Earned Per Participant.
*   **Weekly Trend LineChart:** Displays progress over 4 weeks of data with interactive tooltips and green grid coordinates.

### 2. Tab 2 — Participant Breakdown
*   **Grid Layout:** Renders 8 interactive profile cards displaying contributor rank, total GBP, and tasks count.
*   **Dynamic Progress Tracking:** Custom visual progress bar representing individual milestones relative to the 3,000 GBP target.
*   **Highlight Logs:** Shows active departments (badges) and the contributor's top highlight task.

### 3. Tab 3 — Tasks by Department
*   **Visual Breakdown:** Multi-colored PieChart displaying GBP distribution across departments.
*   **Comparison BarChart:** Grouped bar chart comparing *Completed* vs. *Available* tasks per department.
*   **Department Cards:** Highlights contributor leader, completed tasks, and total GBP for each of the 6 core business divisions: Tech, Sales, Content, Operations, Product Research, and Production Research.

### 4. Tab 4 — Weekly Activity & Insights
*   **Weekly Log Table:** Tabular activity tracker displaying week details, tasks done, weekly GBP, top performers, active departments, and kickoff or cap removal notes.
*   **CSV Exporter:** Interactive button converting tabular logs into download-ready CSV format on-the-fly.
*   **PDF/Print Engine:** Responsive print style formatting automatically overrides dark styles into high-contrast A4 portrait sheets, hides navigational/non-printing buttons, and forces hidden tabs to print sequentially.

---

## Tech Stack
*   **Framework:** React 19 (Vite 8)
*   **Styling:** Tailwind CSS v4 (using `@tailwindcss/vite` configuration)
*   **Visualizations:** Recharts (responsive charts with custom dark/light tooltips)
*   **Icons:** Lucide React
*   **Typography:** Inter (imported dynamically from Google Fonts)

---

## Installation & Local Development

### 1. Navigate to directory
```bash
cd go-brics-team-dashboard
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```

### 4. Compile for Production
```bash
npm run build
```
The compiled files will be located in the `dist/` directory, ready to be served from the `/O09-go-brics/` subpath.
