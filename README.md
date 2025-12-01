# Multi-Agent Next.js System

A production-ready Next.js 14 application featuring a server-side multi-agent system powered by Vercel AI SDK and OpenAI.

## Features

- **Next.js 14 App Router**: Modern React framework with server components.
- **Vercel AI SDK**: Seamless AI integration with streaming support.
- **Multi-Agent Architecture**:
  - **PlannerAgent**: Breaks down user goals.
  - **ResearchAgent**: Simulates information gathering.
  - **ExecutorAgent**: Synthesizes findings into a final response.
- **Message Bus**: In-memory pub/sub system for agent communication.
- **TailwindCSS**: Clean, minimalist UI.

## Prerequisites

- Node.js 18+
- OpenAI API Key

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Configure Environment**:
    Create a `.env.local` file in the root directory and add your OpenAI API key:
    ```env
    OPENAI_API_KEY=sk-...
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open the app**:
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture

- **`app/page.tsx`**: Client-side chat interface using `useChat`.
- **`app/api/agent/route.ts`**: Server-side API route that orchestrates the agents.
- **`lib/messageBus.ts`**: Shared in-memory message store.
- **`lib/agents/`**: Agent definitions and logic.

## How it works

1.  User sends a message via the UI.
2.  The API route initializes the `MessageBus` and agents.
3.  The **PlannerAgent** analyzes the request and creates a plan.
4.  The **ResearchAgent** sees the plan and provides simulated research.
5.  The **ExecutorAgent** sees the research and formulates the final answer.
6.  All agent activities are streamed back to the UI in real-time.
