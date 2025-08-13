# Higher Ground - PWA Prototype

This is a prototype of the "Higher Ground" application, a responsive Progressive Web App (PWA) designed to help users reduce their cannabis consumption.

This prototype was built rapidly to demonstrate the core features and user flows. It is not production-ready.

## Tech Stack

- **Framework:** React + Vite
- **Styling:** TailwindCSS
- **State Management:** Zustand
- **Local Database:** Dexie.js (for IndexedDB)
- **Charts:** Recharts

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation & Setup

1.  **Clone the repository** (or download the source code).

2.  **Navigate to the project directory:**
    ```bash
    cd path/to/your/project
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Application

Once the dependencies are installed, you can run the application in development mode:

```bash
npm run dev
```

This will start the Vite development server, and you can view the application by navigating to the URL provided in your terminal (usually `http://localhost:5173`).

### Building for Production

To create a production-ready build of the application, including the PWA service worker:

```bash
npm run build
```

The output files will be located in the `dist/` directory. You can serve this directory with any static file server to see the production version.
