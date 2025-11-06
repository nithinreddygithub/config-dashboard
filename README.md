# Config-Driven Dashboard

A config-driven dashboard built with React, TypeScript, and Material UI. Define your dashboard layout through JSON configuration files.

## Getting Started

### Installation

```bash
npm install
```

### Running the Project

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Auto-fix linting issues
npm run lint:fix
```

The app will be available at `http://localhost:5173` (or the next available port).

## Packages Used

### Core
- **react** (`^18.2.0`) - UI framework
- **react-dom** (`^18.2.0`) - React DOM renderer
- **typescript** (`^5.2.2`) - Type safety

### UI Components
- **@mui/material** (`^6.1.0`) - Material UI components
- **@mui/icons-material** (`^6.1.0`) - Material UI icons
- **@emotion/react** (`^11.13.0`) & **@emotion/styled** (`^11.13.0`) - CSS-in-JS styling

### Data & Charts
- **@tanstack/react-table** (`^8.20.0`) - Data tables with sorting and pagination
- **recharts** (`^3.3.0`) - Chart library (bar, pie, line charts)

### Utilities
- **date-fns** (`^4.1.0`) - Date manipulation
- **react-date-range** (`^2.0.1`) - Date range picker

### Build Tools
- **vite** (`^5.2.0`) - Build tool and dev server
- **@vitejs/plugin-react** (`^4.2.1`) - Vite React plugin

### Development Tools
- **eslint** (`^8.57.0`) - Code linting
- **@typescript-eslint/parser** & **@typescript-eslint/eslint-plugin** - TypeScript ESLint support
- **eslint-plugin-react-hooks** & **eslint-plugin-react-refresh** - React linting rules

## Features

- Config-driven widget system
- Multiple chart types (bar, pie, line)
- Data tables with sorting and pagination
- Light/dark theme toggle
- Responsive design
- TypeScript support

## Notes

- **Mock Data**: The mock data in `src/data/mockData.ts` was generated with AI assistance to create realistic sample datasets.
- **TanStack Table**: The table widget implementation using TanStack Table was built with AI assistance for sorting, pagination, and column definitions.
