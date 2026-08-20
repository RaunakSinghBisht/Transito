# Transito — Frontend Phase 1 Implementation Plan

Phase 1 goal: Build the **Commuter Web App** and **Driver PWA** with live bus tracking, route search, and the driver location broadcast UI — wired to the backend Socket.IO + REST APIs.

> [!IMPORTANT]
> The Frontend (`React + Vite`) is already scaffolded at `Frontend/`. Only React and React-DOM are installed. All other dependencies must be added.

---

> [!NOTE]
> **Decisions locked in**: Admin is a `/admin` sub-route inside this app. Commuters must register and log in — no guest mode.

## Proposed Changes

### 1. Dependencies

Install the following packages:

| Package | Purpose |
|---|---|
| `react-router-dom` | Client-side routing |
| `leaflet` + `react-leaflet` | Interactive map (OpenStreetMap, free) |
| `socket.io-client` | Real-time bus position updates |
| `zustand` | Lightweight global state (auth, live bus data) |
| `axios` | HTTP client for REST API calls |

---

### 2. Folder Structure (Feature-Based)

```
src/
├── assets/
├── components/          # Shared UI components
│   ├── Map/             # LeafletMap, BusMarker, StopMarker
│   ├── Layout/          # Navbar, Sidebar
│   └── UI/              # Button, Input, Card, Spinner
├── features/
│   ├── auth/            # Login page + form (driver/admin)
│   │   ├── LoginPage.jsx
│   │   └── useAuth.js
│   ├── commuter/        # Commuter-facing views
│   │   ├── CommuterHome.jsx      # Map + stop search
│   │   ├── RouteResults.jsx      # Route list from search
│   │   ├── BusTracker.jsx        # Live track single bus
│   │   └── useRouteSearch.js
│   ├── driver/          # Driver-facing views
│   │   ├── DriverHome.jsx        # Start/End trip button
│   │   └── useLocationBroadcast.js  # GPS emit logic
│   └── admin/           # Basic admin (sub-route)
│       ├── AdminDashboard.jsx
│       ├── RouteManager.jsx
│       └── StopManager.jsx
├── services/            # API & socket abstraction
│   ├── api.js           # Axios instance + all REST calls
│   └── socket.js        # Socket.IO client singleton
├── store/               # Zustand stores
│   ├── authStore.js
│   └── busStore.js
├── hooks/               # Generic reusable hooks
│   └── useGeolocation.js
├── styles/              # Global CSS + CSS Modules
│   └── variables.css
├── App.jsx              # Route definitions
├── main.jsx
└── index.css
```

---

### 3. Pages & Routes

| Route | Component | Role | Guard |
|---|---|---|---|
| `/` | `CommuterHome` | Commuter map + stop search | Auth required |
| `/route/:routeId/track` | `BusTracker` | Live bus on map | Auth required |
| `/register` | `RegisterPage` | Commuter / Driver registration | Public |
| `/login` | `LoginPage` | All roles login | Public |
| `/driver` | `DriverHome` | Driver GPS broadcast | Auth + role: driver |
| `/admin` | `AdminDashboard` | Fleet overview map | Auth + role: admin |
| `/admin/routes` | `RouteManager` | CRUD routes/stops | Auth + role: admin |

---

### 4. Core Feature Implementations

#### A. Auth & Registration
- `RegisterPage`: role selector (Commuter / Driver) + form → `POST /api/auth/register`.
- `LoginPage`: all roles → `POST /api/auth/login` → JWT stored in `authStore` + `localStorage`.
- Role-based `<ProtectedRoute>` wrapper: redirects to `/login` if unauthenticated; redirects to `/` if role mismatch.

#### B. Live Bus Map (Commuter)
- `LeafletMap` renders OpenStreetMap tiles.
- On load, `GET /api/buses/live?routeId=` fetches active buses.
- Subscribes to Socket.IO room `route:{routeId}` → `bus:update` event moves markers in real time.
- Stop markers rendered from `GET /api/stops`.

#### C. Route Search
- Source + Destination stop selector → `GET /api/routes/search?from=&to=`.
- Results list shows route name, stops, nearest bus, and ETA from `GET /api/buses/:id/eta?stopId=`.

#### D. Driver Location Broadcast
- Protected route (`/driver`), requires JWT.
- **Start Trip**: calls `navigator.geolocation.watchPosition` → emits `location` event `{ busId, lat, lng }` via Socket.IO every 5s.
- **End Trip**: stops watcher, disconnects from socket room.
- Minimal UI — single full-screen button, status indicator.

#### E. Auth (Axios + Store)
- `POST /api/auth/login` → stores JWT in `authStore` (Zustand) + `localStorage`.
- Axios interceptor attaches `Authorization: Bearer <token>` to all requests.
- Protected routes redirect to `/login` if unauthenticated.

#### F. Admin Panel (Minimal, Phase 1)
- Fleet map: all live buses via `GET /api/buses/live`.
- Route/Stop CRUD forms wired to `POST/PUT /api/admin/routes` and `POST /api/admin/stops`.

---

### 5. Services Layer

#### [NEW] `src/services/api.js`
- Axios instance pointed at `VITE_API_URL` (env var).
- Exports: `authAPI`, `routesAPI`, `stopsAPI`, `busesAPI`, `adminAPI`.

#### [NEW] `src/services/socket.js`
- Singleton Socket.IO client.
- Exports: `connectSocket(token)`, `joinRoute(routeId)`, `emitLocation(data)`, `onBusUpdate(cb)`.

---

### 6. State Management (Zustand)

#### [NEW] `src/store/authStore.js`
```js
{ user, token, login(), logout() }
```

#### [NEW] `src/store/busStore.js`
```js
{ liveBuses: Map<busId, { lat, lng, ts }>, updateBus(), clearBuses() }
```

---

### 7. Styling

- Design system in `src/styles/variables.css` — dark-mode color palette, spacing, typography (Google Fonts: **Outfit**).
- CSS Modules per feature component.
- Map container fills viewport; UI overlaid with glassmorphism panels.

---

## Verification Plan

### Automated
```bash
npm run lint        # ESLint check
npm run build       # Vite production build — zero errors
```

### Manual
1. Open `CommuterHome` → map loads with OSM tiles, stop markers visible.
2. Search Source → Dest → route results appear with ETA.
3. Driver logs in → `/driver` unlocks → Start Trip → backend receives `location` events.
4. Commuter tracker page shows bus marker moving in real time.
5. Admin → route/stop create forms post successfully.
