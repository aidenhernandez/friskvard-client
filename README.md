# Wellness Client

The frontend for the wellness provider directory — a React + TypeScript app that lets users search, filter, and browse wellness providers (gyms, yoga studios, massage, etc.) that accept friskvårdsbidrag (wellness allowance).

## Tech Stack

- **React 19** with TypeScript
- **Vite** — dev server and bundler
- **Tailwind CSS v4** — styling
- **React Router v7** — client-side routing
- **Axios** — API requests
- **Leaflet / React Leaflet** — interactive map

## Prerequisites

- Node.js v18+
- The backend API server forked and running on `http://localhost:3001` — fork it from [aidenhernandez/friskvard-server](https://github.com/aidenhernandez/friskvard-server) and follow its README to get it running before starting the client

## Setup

```bash
npm install
```

## Running in Development

```bash
npm run dev
```

The app runs at `http://localhost:5173`. API requests to `/api/*` are proxied to `http://localhost:3001` by Vite — the backend must be running for data to load.

## Building for Production

```bash
npm run build
```

Output is in the `dist/` directory. For production deployments, configure your web server to proxy `/api/*` requests to the backend.

## Other Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── api/
│   └── client.ts          # Axios instance configured with credentials
├── components/            # Reusable UI components
│   ├── CategoryFilter.tsx
│   ├── KommunFilter.tsx
│   ├── Layout.tsx
│   ├── Map.tsx
│   ├── Pagination.tsx
│   ├── ProtectedRoute.tsx
│   ├── ProviderCard.tsx
│   ├── ProviderForm.tsx
│   └── SearchBar.tsx
├── context/
│   └── AuthContext.tsx    # Session-based admin auth state
├── hooks/
│   ├── useCategories.ts
│   └── useProviders.ts
├── pages/
│   ├── HomePage.tsx
│   ├── ProvidersPage.tsx
│   ├── ProviderDetailPage.tsx
│   ├── AdminLoginPage.tsx
│   ├── AdminDashboardPage.tsx
│   ├── AdminProviderNewPage.tsx
│   └── AdminProviderEditPage.tsx
├── types/
│   └── index.ts           # Shared TypeScript interfaces
└── utils/
    └── formatters.ts
```

## Routes

| Path | Access | Description |
|---|---|---|
| `/` | Public | Home page with search and category browse |
| `/providers` | Public | Provider listing with search, filter, and map |
| `/providers/:slug` | Public | Provider detail page |
| `/admin/login` | Public | Admin login |
| `/admin` | Protected | Admin dashboard — manage providers |
| `/admin/providers/new` | Protected | Add a new provider |
| `/admin/providers/:id/edit` | Protected | Edit an existing provider |

## Authentication

Admin routes are protected via server-side sessions. The Axios client sends credentials (`withCredentials: true`) on every request so the session cookie is included automatically. The `ProtectedRoute` component redirects unauthenticated users to `/admin/login`.
