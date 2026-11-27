# Bright Steps – Front-end

React single-page app for **Bright Steps**, an interactive platform that helps children aged 3–12 practise speech and
communication. It consumes an **ASP.NET Core** API (SQL Server). Graduation project – Web Development track.

## Tech stack
React 18 · Vite 5 · React Router 6 · lucide-react · plain CSS (design tokens + component stylesheets, mobile-first overrides)

## Getting started
Requirements: **Node.js 18+**.
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Environment variables
| Variable | Used by | Meaning |
|---|---|---|
| `VITE_USE_MOCK` | app | `false` = real API, `true` = local fake data (no back-end needed) |
| `BACKEND_URL` | dev proxy | ASP.NET API address (`launchSettings.json` → `applicationUrl`) |
| `VITE_API_URL` | app | API base path, default `/api` |

Machine-specific overrides go in `.env.development.local` (ignored by git).

## Connecting to the .NET API
See **[API_CONTRACT.md](API_CONTRACT.md)** – endpoints, JSON shapes, JWT/roles, CORS, and how to host the build from `wwwroot`.
API paths live in one file: `src/api/config.js`.

### Mock mode (UI work without a back-end)
Create `.env.development.local` with `VITE_USE_MOCK=true`. Demo admin: `admin@brightsteps.com` / `Admin@123`.
Registered users are stored in the browser's localStorage.

## Routes
| Path | Access | Screen |
|---|---|---|
| `/` | public | Landing page (hero, services, stats, contact) |
| `/login` · `/admin/login` · `/register` · `/forgot-password` | public | Authentication |
| `/home` | signed-in user | Parent home |
| `/dashboard/:ageGroup` | **Admin only** | Dashboard (`3-5`, `5-8`, `8-12`, `special-needs`) |

## Project structure
```
src/
├─ api/          client.js (fetch wrapper), config.js (endpoints), *Service.js, mock/
├─ components/   auth/ dashboard/ home/ layout/ user/   (+ one stylesheet per area)
├─ data/         static content (cards, stats, age groups)
├─ hooks/        useSubmit (loading/error handling for forms)
├─ pages/        route-level screens
├─ routes/       ProtectedRoute (auth + role guard)
├─ styles/       variables.css, global.css, responsive.css (phone layouts)
└─ utils/        tokenStorage, jwt, format
public/images/   illustrations (see public/images/README.md)
```

## Security notes
The role guard in the UI only hides pages. Real protection must be enforced by the API (`[Authorize(Roles = "Admin")]`).
The JWT is kept in `localStorage` (acceptable for a graduation project; prefer httpOnly cookies in production).
