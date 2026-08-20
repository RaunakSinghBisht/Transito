# Transito — Real-Time Bus Tracking Platform
### Implementation Plan for Tier-2 Cities & Small Towns

---

## Problem Summary

Over 60% of commuters in small cities face bus delays due to zero real-time information. This causes overcrowding, private vehicle dependency, and worsened urban pollution. Transito solves this with a GPS-based, low-bandwidth-friendly platform for commuters, drivers, and transport authorities.

---

## Vision

> *"Know when your bus arrives — before you leave home."*

A full-stack web + mobile platform where:
- **Commuters** locate buses on a live map, see ETAs, and plan journeys.
- **Bus drivers** broadcast their location via a lightweight driver app.
- **Transport authorities** monitor the entire fleet on an admin dashboard.

---

## Core User Flows

### 🚌 Commuter Flow
1. User opens Transito → sees nearby bus stops on a map.
2. Enters **Source → Destination** (e.g., Bus Stand A → Market B).
3. System finds all **routes** covering that journey.
4. For each route, shows **nearest approaching bus** + **ETA**.
5. User can **track the bus live** on a map until it arrives.
6. Optional: **SMS/push notification** when bus is ~2 stops away.

### 🚍 Driver Flow
1. Driver logs in with credentials.
2. Taps **"Start Trip"** → begins broadcasting GPS every 5–10 seconds.
3. App works in **low-data mode** (minimal UI, only location pings).
4. Taps **"End Trip"** → location stops broadcasting.

### 🏛️ Admin (Transport Authority) Flow
1. Dashboard shows **all active buses** on a live city map.
2. Can add/edit **routes, stops, schedules**.
3. View **analytics**: on-time performance, peak load times, dead zones.
4. Manage **driver accounts** and assign them routes.

---

## Feature Set

### MVP (Phase 1)
| Feature | Description |
|---|---|
| Live Bus Map | Real-time GPS positions of all active buses |
| Route Search | Find routes from Stop A → Stop B |
| Nearest Bus Finder | Show closest bus on the relevant route with ETA |
| Stop Info | List all stops on a route with sequence |
| Driver Location Broadcast | Lightweight driver app to emit GPS pings |
| Admin Panel | Manage routes, stops, drivers |

### Phase 2 — Enhanced UX
| Feature | Description |
|---|---|
| Push Notifications | Alert when bus is N stops away |
| Favorites | Save frequently used routes |
| Crowd Report | Driver/commuter can report bus occupancy level |
| Offline Mode | Cache last-known stop/route data for no-internet zones |
| Multi-language UI | Hindi + regional language support |
| Schedule View | When no GPS data, fall back to static timetable |

### Phase 3 — Smart Features
| Feature | Description |
|---|---|
| ETA Prediction ML | Predict arrival using historical speed/traffic data |
| Route Optimizer | Suggest fastest route combination with interchanges |
| Authority Analytics | Heatmaps of delays, peak commuter demand by stop |
| Ticketing Integration | QR-based digital passes (future scope) |

---

## System Architecture

```
┌─────────────────────────────────────────────────────┐
│                   CLIENT LAYER                      │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────┐  │
│  │  Commuter    │  │   Driver     │  │   Admin   │  │
│  │  Web/PWA     │  │   Web/PWA    │  │ Dashboard │  │
│  └──────┬───────┘  └──────┬───────┘  └─────┬─────┘  │
└─────────┼─────────────────┼────────────────┼─────────┘
          │  REST / WS      │  WS emit       │  REST
┌─────────▼─────────────────▼────────────────▼─────────┐
│                  API GATEWAY (Express)                │
│  Auth │ Routes API │ Stops API │ Tracking API         │
└──────────────────────────┬───────────────────────────┘
                           │
          ┌────────────────┼─────────────────┐
          ▼                ▼                 ▼
    ┌──────────┐    ┌────────────┐    ┌──────────────┐
    │ MongoDB  │    │  Redis     │    │  Socket.IO   │
    │ (routes, │    │ (live bus  │    │  (real-time  │
    │  stops,  │    │  positions)│    │  GPS events) │
    │  users)  │    └────────────┘    └──────────────┘
    └──────────┘
```

### Why Redis for Live Positions?
- Bus GPS pings arrive every 5–10 seconds → extremely write-heavy.
- Redis stores `bus:{busId}:location` as a simple key-value (lat/lng/timestamp).
- TTL of ~30s auto-expires stale positions (bus went offline).
- MongoDB only stores **historical trips** (snapshots every few minutes) for analytics.

---

## Technology Stack

### Backend
| Layer | Technology | Reason |
|---|---|---|
| Runtime | Node.js 20+ | Non-blocking I/O ideal for real-time |
| Framework | Express 5 | Already set up in this project |
| Real-time | **Socket.IO** | WebSocket abstraction; handles reconnects gracefully |
| Database | **MongoDB + Mongoose** | Flexible schema for routes/stops/trips |
| Cache / Live State | **Redis** | Sub-millisecond live bus position reads |
| Auth | JWT + bcrypt | Stateless, works well across web & mobile |
| Geo Queries | MongoDB `2dsphere` index | Native `$near` queries for "nearest bus to me" |
| Validation | express-validator | Already in package.json |

### Frontend (Commuter & Driver PWA)
| Layer | Technology | Reason |
|---|---|---|
| Framework | **React + Vite** | Fast, PWA-friendly |
| Maps | **Leaflet.js + OpenStreetMap** | Free, works offline tiles, no API cost |
| Real-time Client | **Socket.IO-client** | Matches backend |
| State Management | Zustand | Lightweight, no boilerplate |
| Styling | Vanilla CSS / CSS Modules | Low overhead |
| PWA | Vite PWA plugin | Offline support, installable on Android |

### Admin Dashboard
| Layer | Technology |
|---|---|
| Framework | React + Vite (separate app or sub-route) |
| Charts | Recharts |
| Map | Leaflet.js |

### Infrastructure
| Service | Tool |
|---|---|
| Hosting (Backend) | Railway / Render (free tier for MVP) |
| Hosting (Frontend) | Vercel |
| Redis | Upstash (free serverless Redis) |
| MongoDB | MongoDB Atlas (free tier) |
| Notifications | Firebase Cloud Messaging (FCM) — free |

---

## Data Models

### `Bus`
```js
{
  busNumber: String,       // e.g. "UP-32-AB-1234"
  routeId: ObjectId,
  driverId: ObjectId,
  status: 'active' | 'inactive',
  currentLocation: {       // Updated via Redis, snapshotted here
    type: 'Point',
    coordinates: [lng, lat]
  },
  lastSeen: Date
}
```

### `Route`
```js
{
  name: String,            // e.g. "Route 12 - Civil Lines ↔ Railway Station"
  stops: [ObjectId],       // ordered array of Stop refs
  totalDistance: Number,   // km
  avgDuration: Number      // minutes
}
```

### `Stop`
```js
{
  name: String,            // "Gandhi Chowk Bus Stand"
  location: {
    type: 'Point',
    coordinates: [lng, lat]
  },
  routes: [ObjectId]       // which routes pass through here
}
```

### `Trip` (for analytics)
```js
{
  busId: ObjectId,
  routeId: ObjectId,
  driverId: ObjectId,
  startTime: Date,
  endTime: Date,
  locationHistory: [{ lat, lng, timestamp }]
}
```

---

## Real-Time GPS Flow (Technical Detail)

```
Driver App                   Backend                    Commuter App
    │                           │                            │
    │── emit('location', {      │                            │
    │     busId, lat, lng }) ──►│                            │
    │                           │── SET bus:123:loc Redis ──►│
    │                           │── broadcast to room        │
    │                           │   'route:12' ─────────────►│
    │                           │                      update map pin
```

1. Driver emits `location` event via WebSocket every **5 seconds**.
2. Backend receives → stores in **Redis** (TTL 30s) → broadcasts to **Socket.IO room** named `route:{routeId}`.
3. Commuter app, subscribed to `route:12`, receives update → moves bus marker on Leaflet map.
4. Every 2 minutes, backend snapshots location to MongoDB `trips` collection.

---

## ETA Calculation

**MVP approach (no ML):**
```
ETA = (Stops remaining × avg time per stop interval)
    + adjustment for current speed
```

- Use Haversine formula to find which stop segment the bus is currently between.
- Calculate speed from last 2 GPS readings.
- Estimate time to reach commuter's stop.

**Phase 3 (ML):** Train a regression model on historical `Trip.locationHistory` data to account for time-of-day traffic patterns.

---

## Low-Bandwidth Optimizations

A core requirement for tier-2 towns:

| Optimization | Implementation |
|---|---|
| GPS ping interval | 5–10s (not continuous streaming) |
| Payload size | Only `{busId, lat, lng, ts}` — ~40 bytes per ping |
| Map tiles | OpenStreetMap cached tiles; offline fallback |
| PWA caching | Service Worker caches routes/stops JSON on first load |
| SMS fallback | Twilio/MSG91: "Your bus arrives in 8 mins" via SMS for no-data users |
| Gzip API responses | Express `compression` middleware |
| Delta updates | Only send position if bus moved > 20m (reduces redundant pings) |

---

## API Endpoints Plan

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register driver/admin |
| POST | `/api/auth/login` | Login → JWT |
| POST | `/api/auth/logout` | Clear cookie |

### Routes & Stops
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/routes` | List all routes |
| GET | `/api/routes/:id` | Route detail with stops |
| GET | `/api/stops` | All stops |
| GET | `/api/stops/nearby?lat=&lng=&radius=` | Stops near a location |
| GET | `/api/routes/search?from=stopId&to=stopId` | Find routes between two stops |

### Live Tracking
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/buses/live?routeId=` | All live buses on a route |
| GET | `/api/buses/:id/eta?stopId=` | ETA for a bus to reach a stop |
| WebSocket | `emit('location', {...})` | Driver sends location |
| WebSocket | `on('bus:update', cb)` | Commuter receives live position |

### Admin
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/admin/routes` | Create route |
| PUT | `/api/admin/routes/:id` | Edit route |
| POST | `/api/admin/stops` | Create stop |
| GET | `/api/admin/analytics` | Fleet overview |

---

## Domain File Plan (Backend Folder)

Following the existing `Transito/Backend/` structure, these domains need to be created:

```
src/
├── models/
│   ├── user.model.js       ← drivers + admins + commuters
│   ├── bus.model.js
│   ├── route.model.js
│   ├── stop.model.js
│   └── trip.model.js
├── controllers/
│   ├── auth.controller.js
│   ├── bus.controller.js
│   ├── route.controller.js
│   ├── stop.controller.js
│   └── admin.controller.js
├── routes/
│   ├── auth.route.js
│   ├── bus.route.js
│   ├── route.route.js
│   ├── stop.route.js
│   └── admin.route.js
├── services/
│   ├── tracking.service.js  ← Redis read/write, ETA logic
│   ├── geo.service.js       ← Haversine, nearest stop helpers
│   └── notification.service.js ← FCM / SMS
└── sockets/
    └── tracking.socket.js   ← Socket.IO event handlers
```

---

## Development Phases & Timeline

| Phase | Scope | Est. Duration |
|---|---|---|
| **Phase 1 — Core** | Backend models + APIs + Socket.IO live tracking + basic commuter UI | 3–4 weeks |
| **Phase 2 — UX** | PWA, offline mode, notifications, driver app polish | 2–3 weeks |
| **Phase 3 — Admin** | Authority dashboard, analytics, route management UI | 2 weeks |
| **Phase 4 — Smart** | ETA ML model, crowd reporting, multi-language | 3–4 weeks |

---

## Pre-Commit Checklist (from Skill)
- [x] `.env` in `.gitignore`
- [x] `.env.example` committed
- [x] `"type": "module"` in `package.json`
- [ ] Redis client initialized in `src/config/redis.js`
- [ ] MongoDB `2dsphere` index on `Stop.location` and `Bus.currentLocation`
- [ ] Socket.IO server wired up in `server.js`
- [ ] `JWT_SECRET` >= 32 chars set in `.env`
