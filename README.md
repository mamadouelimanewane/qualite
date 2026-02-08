# Qualipro Clone - High-End QMS Application

This is a Next.js application designed as a high-fidelity clone of a Quality Management System (QMS) like Qualipro.
It features a premium, responsive design with a focus on usability and data visualization.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS v4 (with custom theme variables)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Language**: TypeScript

## Modules Implemented (Demo)

1.  **Dashboard**: 
    -   Real-time KPI cards with trend indicators.
    -   Interactive charts for compliance and action tracking.
    -   Recent activity feed.
2.  **Documentation (EDM)**:
    -   Document tracking table with status badges.
    -   Search and filter interface.
3.  **Action Plans (CAPA)**:
    -   Corrective/Preventive action tracking.
    -   Priority indicators and progress bars.
4.  **Audits**:
    -   Audit program management with calendar-style cards.
    -   Findings summary (minor/major non-conformities).
5.  **Risk Management**:
    -   Risk register with criticality calculation.
    -   Visual risk matrix indicators.
6.  **Settings**:
    -   User profile and application configuration interface.
7.  **Layout**:
    -   Collapsible sidebar navigation.
    -   Global header with search, notifications, and profile.

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## Customization

-   **Theme**: Edit `app/globals.css` to change color variables (`--color-brand`, etc.).
-   **Navigation**: Update `components/Sidebar.tsx` to add/remove modules.
-   **Charts**: Modify `components/Chart.tsx` to change data/visualization types.
