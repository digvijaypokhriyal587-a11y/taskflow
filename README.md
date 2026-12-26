# TaskFlow

A clean, responsive task management board built with **React 18**, **TypeScript**, and **Vite** as part of **React 18 Training – Session 1 (Assignment 1: Static Board)**.

## Features

- **Add tasks:** Create new tasks with trimmed input validation.
- **Toggle completion:** Mark tasks as active or done with strikethrough styling.
- **Inline title editing:** Click **Edit** or double-click a task title to rename it in place (`Save` / `Cancel`).
- **Delete tasks:** Remove tasks with immutable state updates.
- **Filter & count:** Switch between **All**, **Active**, and **Done** views with a live count of open tasks.
- **Empty state:** Displays a helpful message when no tasks match the current view.
- **Persistent storage:** Automatically saves tasks to the browser's `localStorage` via a custom `useLocalStorage` hook.

## Tech Stack

- **React 18** (`react`, `react-dom`)
- **TypeScript** (`@types/react`, `@types/react-dom` v18)
- **Vite** (dev server & bundler)
- **CSS3** (custom dark-theme styling)
- **ESLint**

## Project Structure

```text
taskflow/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── components/
    │   ├── AddTaskForm.tsx
    │   ├── Header.tsx
    │   ├── TaskBoard.tsx
    │   ├── TaskCard.tsx
    │   └── TaskList.tsx
    ├── features/
    ├── hooks/
    │   └── useLocalStorage.ts
    ├── pages/
    ├── services/
    ├── store/
    ├── types/
    │   └── task.ts
    ├── App.css
    ├── App.tsx
    └── main.tsx
## Getting Started

## Getting Started

1. **Clone the repository**
   ```bash
   git clone [https://github.com/digvijaypokhriyal587-a11y/taskflow.git](https://github.com/digvijaypokhriyal587-a11y/taskflow.git)
   cd taskflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in your browser**
   Visit `http://localhost:5173`

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run build` | Builds the app for production |
| `npm run lint` | Runs ESLint to check for code issues |
| `npm run preview` | Previews the production build locally |

## Author

- **Digvijay Pokhriyal** — [GitHub](https://github.com/digvijaypokhriyal587-a11y)