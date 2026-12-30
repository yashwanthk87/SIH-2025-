# ARCANA Frontend

## Overview
The Arcana Frontend is a Next.js application that provides the visual interface for the Policy Analysis & Debate system. It connects to the FastAPI backend to display real-time metrics, persona clustering, and interactive agent simulations.

## Quick Start

1.  **Navigate to the directory**:
    ```bash
    cd arcana-frontend
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Access the application**:
    Open [http://localhost:3001](http://localhost:3001) in your browser.

## Key Features

- **Dashboard**: Real-time policy sentiment metrics and alerts.
- **Live Debate**: Interactive persona simulation with "Start Debate" actions.
- **Persona Clustering**:
    - **Overview**: 2D UMAP Visualization of 5,000+ comments (`/personas`).
    - **Debate Screen**: Integrated Cluster Analysis.
- **Policy Agent**: Enhanced comment submission workflow with approval history.

## Development Notes

- **API Configuration**: The frontend expects the backend to be running on `http://localhost:8000`. This is configured in `lib/api.ts`.
- **UI Components**: Built with Shadcn/UI and Tailwind CSS.
- **Visualization**: Uses `Recharts` for dashboard metrics and `react-plotly.js` for advanced clustering.
