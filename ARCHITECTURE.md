# Consequence Simulator Architecture

## Overview

Consequence Simulator is a modern Next.js 15+ application utilizing the App Router. The architecture is split between a highly interactive React frontend (Framer Motion, Recharts) and a serverless API backend that interfaces with OpenAI.

## Directory Structure

*   **/src/app**: Next.js App Router root.
    *   `page.tsx`: The Catalyst Input Form and Landing Page.
    *   `results/page.tsx`: The Multiverse Dashboard.
    *   `api/simulate/route.ts`: The core AI engine logic.
*   **/src/components**: Reusable UI components.
    *   `ScenarioCard.tsx`: The holographic HUD component for each timeline.
    *   `ImpactRadarChart.tsx`: The 6-axis Recharts wrapper.
    *   `SimulationLoader.tsx`: The branching timeline suspense loader.
*   **/src/lib**: Utility functions and offline data.
    *   `mockData.ts`: Formatted fallback scenarios to prevent UI breaks.
*   **/src/types**: Global TypeScript definitions.
    *   `simulation.ts`: `SimulationRequest`, `SimulationResponse`, `Scenario`, `TimelineEvent`.

## Data Flow (The Catalyst Pipeline)

1.  **User Input:** The user submits a decision, context, risk tolerance, and timeframe on the Home Page (`/`).
2.  **API Request:** A POST request is fired to `/api/simulate`. The frontend shows the `SimulationLoader`.
3.  **LLM Processing:** The Route Handler constructs a strict System Prompt enforcing a specific JSON format, requesting 10 scenarios with 6-axis impact scores and 3 timeline events per scenario.
4.  **Parsing & Sanitization:** The server parses the OpenAI response. If it fails or the API key is missing, it dynamically falls back to structurally identical mock data from `mockData.ts`.
5.  **State Transfer:** The `SimulationResponse` is safely saved to `sessionStorage` and the user is routed to `/results`.
6.  **Rendering:** The Results page mounts, calculates aggregate math for the top scenarios, renders the Radar Chart, and mounts 10 interactive `ScenarioCards`.
