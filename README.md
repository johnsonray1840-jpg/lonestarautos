# Lonestar Autos

A full-stack automotive dealership and logistics platform built with **Node.js**, **Express**, **MongoDB**, and **Socket.IO**. Lonestar Autos combines a customer-facing vehicle marketplace with an end-to-end operations backend covering inventory management, reservations, payment approval workflows, financing applications, compliance documentation, and **real-time WebSocket shipment tracking**.

---

## Key Capabilities

### Customer Experience
- **Vehicle Marketplace & Filtering**: Browse available, reserved, and featured inventory with dynamic make filtering, detailed vehicle specification pages, and high-resolution Cloudinary-hosted galleries.
- **Checkout, Reservations & Financing**: Submit vehicle reservations, down-payment/full-payment requests across configurable payment methods (PayPal, Venmo, Cash App, Wire Transfer), and financing applications.
- **Live Shipment Tracking**: Track vehicle deliveries in real time via a dedicated tracking portal powered by WebSockets (`Socket.IO`) and geospatial route interpolation (`@turf/turf`), complete with ETA countdowns, milestone progress, and status history.
- **Compliance & Document Uploads**: Upload government-issued photo IDs and shipment documents (insurance, registration, bill of lading, inspection reports) with verification status tracking.

### Admin Operations Console (`/admin`)
- **JWT-Protected Administration**: Role-based authentication (`super_admin`, `admin`, `manager`) backed by `bcryptjs` password hashing and stateless JWT tokens.
- **Inventory & Make Management**: Full CRUD for vehicles and vehicle makes, multi-image Cloudinary uploads (up to 20 images per listing), and quick sold/reserved status transitions.
- **Live Logistics Control**: Create shipments, start real-time tracking, pause/resume transit, place holds or seizures with state preservation, release shipments, and apply manual GPS coordinate overrides.
- **Financial & Compliance Workflows**: Approve or reject pending payments and financing requests, toggle or suspend payment methods, verify uploaded documents, and view dealership analytics.
- **Automated Transactional Emails**: Branded HTML email notifications via **Resend** for payment submissions/approvals/rejections, shipment milestones, and customer inquiries (with automatic console simulation mode when no API key is configured).

---

## System Architecture

```mermaid
flowchart TB
    subgraph Clients["Client Layer"]
        Storefront["Customer Storefront<br/>(client/*.html, main.js)"]
        Tracker["Live Tracking Portal<br/>(client/track.html, tracking.js)"]
        AdminUI["Admin Operations Console<br/>(admin/index.html)"]
    end

    subgraph Server["Application Server (Node.js + Express 5)"]
        REST["REST API Endpoints<br/>(/api/*)"]
        Auth["JWT Auth Middleware<br/>(server/middleware/auth.js)"]
        WS["Socket.IO Server<br/>(Real-Time Tracking)"]
        EmailSvc["Email Service<br/>(server/services/email.js)"]
        UploadCfg["Upload Pipeline<br/>(Multer + Cloudinary)"]
    end

    subgraph Data["Data & External Services"]
        Mongo[("MongoDB<br/>(Mongoose 9 Models)")]
        Cloudinary["Cloudinary CDN<br/>(Vehicle & ID Media)"]
        Resend["Resend API<br/>(Transactional Email)"]
    end

    Storefront -->|HTTP/JSON| REST
    AdminUI -->|HTTP/JSON + Bearer JWT| Auth --> REST
    Tracker -->|HTTP + WebSocket| WS
    Tracker -->|Initial State| REST

    REST --> Mongo
    WS --> Mongo
    REST --> EmailSvc --> Resend
    REST --> UploadCfg --> Cloudinary
```

### Real-Time Tracking Flow
1. A client opens `/track` and subscribes to a tracking number via the `track-shipment` Socket.IO event.
2. The server registers the active session and computes live route progress, interpolated coordinates, and remaining ETA from the shipment's start time, route geometry, and status.
3. Admin state changes (pause, resume, hold, seize, release, or manual coordinate override) are persisted using optimistic concurrency retry logic (`safeSaveShipment`) and immediately broadcast to subscribed clients via `tracking-update`.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Runtime & Framework** | Node.js, Express 5 |
| **Database & ODM** | MongoDB, Mongoose 9 |
| **Real-Time Engine** | Socket.IO |
| **Geospatial** | `@turf/turf` |
| **Authentication** | JSON Web Tokens (`jsonwebtoken`), `bcryptjs` |
| **Media & File Uploads** | Multer, Cloudinary (`multer-storage-cloudinary`) |
| **Transactional Email** | Resend |
| **Frontend** | Vanilla HTML5, CSS3, ES6+ JavaScript |

---

## Project Structure

```text
lonestarautos/
├── admin/
│   └── index.html                  # Admin operations dashboard
├── client/
│   ├── assets/                     # Static brand assets and payment QR images
│   ├── css/style.css               # Application stylesheet
│   ├── js/
│   │   ├── main.js                 # Storefront & checkout client logic
│   │   └── tracking.js             # Real-time WebSocket tracking client
│   └── *.html                      # Storefront pages (inventory, checkout, track, etc.)
├── scripts/
│   ├── init-db.js                  # Seeds the initial super_admin account
│   ├── seed-vehicles.js            # Populates sample vehicle inventory
│   ├── reset-admin-password.js     # Resets admin credentials from env
│   └── migrate-images.js           # Migrates local uploads to Cloudinary
├── server/
│   ├── config/
│   │   ├── database.js             # MongoDB connection manager
│   │   └── upload.js               # Multer & Cloudinary storage configuration
│   ├── middleware/
│   │   ├── auth.js                 # JWT admin authentication & role guard
│   │   └── errorHandler.js         # Centralized Express error handler
│   ├── models/                     # Mongoose schemas & barrel export
│   │   ├── Admin.js
│   │   ├── Analytics.js
│   │   ├── CustomerInfo.js
│   │   ├── Document.js
│   │   ├── Financing.js
│   │   ├── Inventory.js
│   │   ├── Payment.js
│   │   ├── PaymentMethod.js
│   │   ├── Reservation.js
│   │   ├── Shipment.js
│   │   ├── VehicleMake.js
│   │   └── index.js
│   ├── services/
│   │   └── email.js                # Resend email client with simulation fallback
│   └── server.js                   # Express app, routes, WebSocket server & lifecycle
├── .env.example                    # Environment variable template
├── .gitignore
└── package.json
```

---

## API Overview

| Domain | Endpoints | Access |
| :--- | :--- | :--- |
| **Health** | `GET /api/health` | Public |
| **Auth** | `POST /api/admin/login` | Public |
| **Inventory** | `GET /api/inventory`, `GET /api/inventory/:id`, `GET /api/vehicle-makes` | Public |
| **Admin Inventory** | `GET/POST/PUT/DELETE /api/admin/inventory`, `PATCH /api/admin/inventory/:id/sold` | Admin JWT |
| **Tracking** | `GET /api/track/:trackingNumber` + Socket.IO `track-shipment` | Public |
| **Admin Shipments** | CRUD + `start-tracking`, `pause`, `resume`, `hold`, `seize`, `release`, `manual-override` | Admin JWT |
| **Payments & Methods** | `POST /api/create-payment`, `GET /api/payment/:paymentId`, `GET /api/payment-methods` | Public |
| **Admin Payments** | `GET /api/admin/payments`, `POST .../approve`, `POST .../reject`, Payment Method CRUD | Admin JWT |
| **Reservations & Financing** | `POST /api/create-reservation`, `POST /api/create-financing`, Admin review routes | Public / Admin JWT |
| **Documents & Customers** | `POST /api/documents/upload`, `POST /api/upload-customer-id`, Admin verification | Public / Admin JWT |
| **Analytics & Contact** | `GET /api/admin/analytics`, `POST /api/contact` | Admin JWT / Public |

---

## Getting Started

### Prerequisites
- **Node.js** v18+
- **MongoDB** (Atlas cluster or local instance)
- **Cloudinary** account (for vehicle image uploads)
- **Resend** API key (optional — emails log to console in simulation mode if omitted)

### 1. Clone & Install
```bash
git clone https://github.com/johnsonray1840-jpg/lonestarautos.git
cd lonestarautos
npm install
```

### 2. Configure Environment Variables
```bash
cp .env.example .env
```
Update `.env` with your `MONGODB_URI`, a strong `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and Cloudinary/Resend credentials.

### 3. Initialize Database (Optional)
```bash
# Seed the initial super_admin account from .env
npm run db:init

# Populate sample vehicle inventory
npm run db:seed
```

### 4. Start the Server
```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

The server exposes:
- **Storefront**: `http://localhost:3000`
- **Live Tracker**: `http://localhost:3000/track`
- **Admin Console**: `http://localhost:3000/admin`
- **Health Check**: `http://localhost:3000/api/health`

---

## Security & Engineering Practices

- **Zero Hardcoded Secrets**: All database URIs, JWT signing keys, admin credentials, and third-party API keys are strictly loaded from environment variables with fail-fast startup validation.
- **Optimistic Concurrency Control**: Shipment updates use version-conflict retry handling (`safeSaveShipment`) to prevent race conditions during concurrent tracking updates.
- **Graceful Shutdown**: Handles `SIGTERM` and `SIGINT` signals to drain HTTP connections and cleanly close MongoDB sockets.
- **Centralized Error Handling**: Unified Express error middleware normalizes Multer, Mongoose validation, and cast errors without leaking internal stack traces in production.
