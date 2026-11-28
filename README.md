# NEXORA Logistics — React shipment tracking demo

A responsive dark-theme shipment tracking and proof-of-delivery front end for a fictional Mumbai freight operator.

## Stack
- React 18 + Vite
- React Router with lazy-loaded page routes
- Context API for session and shipment state
- JSON Server as a mock REST API
- Vitest + React Testing Library
- Basic PWA manifest and service worker

## Requirements
Node.js 18+ and npm.

## Run locally
Open two terminals in this project folder:

```bash
npm install
npm run api
```

In the second terminal:

```bash
npm run dev
```

Open the Vite URL shown in the terminal (normally http://localhost:5173).

The mock REST API runs at `http://localhost:4000/shipments`.

## Demo owner login
- Email: `admin@nexora.in`
- Password: `Nexora@123`

Any valid email and password of at least six characters can be used for a demo customer login or signup. Customer profile/session data is stored in browser localStorage. Shipment data is stored by JSON Server in `db.json`.

## Screens / routes
1. `/` — Overview / home
2. `/shipments` — Shipment list with search, status filter, sorting and pagination
3. `/shipments/:id` — Tracking detail, progress and proof-of-delivery state
4. `/create` — Two-step shipment creation with validation and accessible errors
5. `/login` — Sign in and customer signup
6. `/profile` — Customer profile and created-shipment history
7. `/admin` — Owner dashboard, shipment status/driver editing and deletion
8. `/contact` — Contact form demo

React is intentionally implemented as a single-page application: one `index.html` entry point and multiple client-side routes, rather than separate HTML files per screen.

## Customization guide
- Brand name and logo: `src/components/Layout.jsx` (`Logo`)
- Main theme colours, typography, responsive layout: `src/styles.css` (`:root` variables and media queries)
- Seed shipments and edge cases: `db.json`
- Home hero copy and 3D truck illustration: `src/pages/Home.jsx` and `.hero-art` CSS
- Shipment form fields: `src/pages/CreateShipment.jsx`
- Demo admin login: `src/pages/Auth.jsx` (replace with real authentication)
- API endpoint: set `VITE_API_URL` in a `.env` file if needed.

## API endpoints
JSON Server provides:
- `GET /shipments`
- `POST /shipments`
- `PATCH /shipments/:id`
- `DELETE /shipments/:id`

## Tests and production build
```bash
npm test
npm run build
```

## Deployment
### Netlify
Build command: `npm run build`  
Publish directory: `dist`

### Vercel
Framework preset: Vite  
Build command: `npm run build`  
Output directory: `dist`

Set `VITE_API_URL` to the URL of a deployed API. JSON Server is for development/demo only; do not expose it as a production database.

## Wireframes
Low-fidelity screen layouts are included in `wireframes/`. The production UI is implemented with responsive CSS.

## Important production security note
This is a front-end coursework/demo starter, not a production-ready secure logistics system. The admin route is hidden from customer navigation and guarded in the client, but client-side checks can be bypassed. For real use:
- implement server-side authentication and role-based authorization for every admin API endpoint;
- hash passwords and use secure sessions / httpOnly cookies;
- validate and sanitize all API inputs on the server;
- persist customer profiles in a real database;
- protect proof-of-delivery uploads and store signed delivery evidence;
- add audit logs, rate limiting, backups and monitoring.

## Lighthouse target
The project uses lazy route imports, responsive layouts, semantic labels, keyboard focus styles and reduced-motion support. Run Lighthouse on the deployed build and optimize based on actual measurements. A score of 90+ is a target, not a guaranteed result; external font loading, API latency and hosting conditions affect results.
