# Consequence Simulator V2 (The Catalyst Multiverse)

> *See Your Future Before You Decide.*

Consequence Simulator is an ultra-premium, AI-powered decision engine. Input a pending life choice (e.g., "Should I quit my job to start a startup?"), and the platform uses a fine-tuned GPT-4o Prompt Architecture to generate **10 distinct multiverse scenarios** (Branching Timelines) ranging from the Best Case to the Worst Case.

## 🌟 Key Features

*   **10 Parallel Timelines:** Automatically calculates 10 different futures with unique probabilities.
*   **6-Axis Impact Radar:** Each scenario is plotted onto a 6-dimensional Radar Chart tracking:
    *   ❤️ Emotional
    *   💵 Financial
    *   🏥 Health
    *   💼 Career
    *   👥 Social
    *   🌱 Future Growth
*   **Holographic UI & Expanding Timelines:** Interactive HUD-style cards that expand into chronological 3-milestone roadmaps.
*   **Offline Fallback DB:** A vast mock database ensures the app still works seamlessly even if the OpenAI API is unavailable.
*   **PWA & Mobile Ready:** Fully responsive design with Next-PWA setup.

## 🚀 Getting Started

1.  **Clone the Repository**

2.  **Install Dependencies**
    ```bash
    npm install
    # or pnpm install / yarn install
    ```

3.  **Environment Variables**
    Create a `.env.local` file in the root directory and add your OpenAI Key:
    ```env
    OPENAI_API_KEY=your_openai_api_key_here
    ```

4.  **Run the Development Server**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000)

## 🛠️ Tech Stack

*   **Framework:** Next.js 15+ (App Router)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS V4 + Framer Motion
*   **AI Engine:** OpenAI Node.js SDK (GPT-4o)
*   **Data Visualization:** Recharts
*   **Icons:** Lucide React
