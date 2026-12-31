# Purohit Mukund Muley (Muley Guruji) — Full-Stack Vedic Platform

Built from the **Muley Guruji Website Blueprint & UI/UX Design Guide** and visual reference board.

## Project Structure
- `frontend/` — React 19 + Vite SPA matching the Sandalwood Cream (`#FBF6EE`), Temple Ivory (`#FFFDF9`), Kumkum Maroon (`#6E1414`), and Temple Brass Gold (`#C59B27`) design system, plus integrated `/admin` CMS.
- `backend-node/` — Node.js + Express + built-in `node:sqlite` REST API (JWT RBAC, audit logging, CSV export, seeded with 12 Puja/Vidhis, 9 Yadnya/Havans, 3 Vastu services, 12 Rashis + 144 monthly 2027 predictions, and 2027 Hindu Calendar Panchang).
- `backend-python/` — Python FastAPI + SQLite REST API mirroring the same schema and endpoints.
- `plan/` — Machine-readable implementation plan (`plan/feature-muley-guruji-platform-1.md`).

## Quick Start (Node.js API + React)
```powershell
# 1. Install & seed Node.js backend
cd backend-node
npm.cmd install
npm.cmd run seed
npm.cmd start

# 2. Install & build/run React frontend (in another terminal)
cd frontend
npm.cmd install
npm.cmd run dev
```
Open `http://localhost:5173` (or `http://localhost:4000` when `frontend/dist` is built).

## Quick Start (Python FastAPI Backend)
```powershell
cd backend-python
pip install -r requirements.txt
uvicorn app.main:app --reload --port 4000
```

## Hostinger Deployment
1. **Hostinger Node.js Web App** (Recommended — runs API + Admin + Frontend):
   - Build command: `npm run build`
   - Start command: `npm start`
   - Environment variables (optional): `JWT_SECRET=<your-strong-secret>`
2. **Hostinger Static Hosting** (Frontend only):
   - Run `npm --prefix frontend run build` and deploy the generated `frontend/dist/` folder.

## Admin Panel (`/admin`)
Default seeded demo accounts (password: `GurujiAdmin@2027`):
- `admin@muleyguruji.com` (`super_admin`)
- `editor@muleyguruji.com` (`content_editor`)
- `reviewer@muleyguruji.com` (`reviewer_publisher`)
- `enquiries@muleyguruji.com` (`enquiry_manager`)
