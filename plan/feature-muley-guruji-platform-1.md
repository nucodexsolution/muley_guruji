---
goal: Build the Muley Guruji (Purohit Mukund Muley, Nashik) Full-Stack Platform with React Frontend, Node.js & Python Backends, and Role-Based Admin Panel
version: 1.0
date_created: 2026-12-31
last_updated: 2026-12-31
owner: Muley Guruji Web Team
status: 'In progress'
tags: [feature, architecture, ui-ux, react, nodejs, python, cms, admin]
---

# Introduction

![Status: In progress](https://img.shields.io/badge/status-In%20progress-yellow)

This implementation plan defines the end-to-end architecture, visual design system, data models, API contracts, and deliverables for the **Muley Guruji (Purohit Mukund Muley | Nashik, Maharashtra)** digital platform, faithfully translating the 18-page Website Blueprint & UI/UX Design Guide and the visual reference image into production code.

## 1. Requirements & Constraints

- **REQ-001**: Build a responsive React frontend matching the exact visual hierarchy, color palette, typography, and layout of the reference image and PDF Design Guide.
- **REQ-002**: Implement a Node.js (Express + SQLite) backend (`backend-node/`) with full CRUD, auth, RBAC, audit logging, and CSV export.
- **REQ-003**: Implement a Python (FastAPI + SQLite/SQLAlchemy) backend (`backend-python/`) with matching endpoints, data models, and seed data.
- **REQ-004**: Implement 12 Puja & Vidhi pages and 9 Yadnya & Havan pages using a single reusable database-driven detail template (`/puja-vidhi/:slug`, `/yadnya-havan/:slug`).
- **REQ-005**: Implement Jyotish & Rashibhavishya 2027 with 12 annual Rashi pages and 144 monthly prediction records via dynamic routing (`/jyotish/rashibhavishya/:year/:rashi/:month?`).
- **REQ-006**: Implement an interactive Hindu Calendar 2027 with Panchang, Muhurta, location metadata (Nashik default), filters, and date detail panel (`/hindu-calendar/:year/:month?`).
- **REQ-007**: Implement Vastu (`/vastu/:topic?`), About (`/about-guruji`), Contact (`/contact`), Knowledge Centre (`/knowledge-centre/:slug?`), Search (`/search`), Privacy Policy (`/privacy-policy`), and Terms (`/terms`).
- **REQ-008**: Implement an integrated Admin Panel (`/admin/*`) with role-based access (Super Admin, Content Editor, Reviewer/Publisher, Enquiry Manager), draft/review/publish workflows, and enquiry CSV export.
- **CON-001**: Commercial rule — NEVER display prices, fees, or online payment/checkout flows anywhere on the website. Primary conversions are personal enquiries via WhatsApp, click-to-call, or contextual enquiry forms.
- **CON-002**: Visual rule — Use Sandalwood Cream (`#FBF6EE`), Temple Ivory (`#FFFDF9`), Kumkum Maroon (`#6E1414`), Marigold Saffron (`#D96B1B`), Temple Brass Gold (`#C59B27`), and Deep Text (`#35231D`) with `Cormorant Garamond` headings and `Inter` + Devanagari body typography.
- **SEC-001**: Protect all admin APIs server-side with JWT authentication, bcrypt password hashing, role-based middleware, input validation, and audit logging.

## 2. Visual Design System (UI/UX Pro Max + PDF Guide)

| Token | Hex | Usage |
|---|---|---|
| Sandalwood Cream | `#FBF6EE` | Main page background and soft section backgrounds |
| Temple Ivory | `#FFFDF9` | Cards, forms, modals, and clean content surfaces |
| Kumkum Maroon | `#6E1414` | Headings, primary buttons, top/footer accents, active nav pill |
| Marigold Saffron | `#D96B1B` | Small highlights, labels, badges, and icon accents |
| Temple Brass Gold | `#C59B27` | Dividers, temple arch borders, icons, and subtle ornament |
| Deep Text | `#35231D` | Body text for comfortable reading (contrast > 4.5:1) |

- **Typography**: `Cormorant Garamond` (Display/Headings), `Inter` (Body/UI), `Noto Sans Devanagari` (Sanskrit/Marathi shlokas & subtitles).
- **Accessibility**: Minimum 44x44px tap targets, keyboard-accessible dropdowns/modals/accordions, visible focus rings, descriptive `alt` text, and non-color-only calendar status indicators.

## 3. Implementation Phases

### Phase 1: Design System & Plan
| ID | Task | Target | Status |
|---|---|---|---|
| TASK-001 | Create `plan/feature-muley-guruji-platform-1.md` | `plan/feature-muley-guruji-platform-1.md` | Done |

### Phase 2: Node.js Backend (`backend-node/`)
| ID | Task | Target | Status |
|---|---|---|---|
| TASK-002 | Initialize Express + `node:sqlite` / `better-sqlite3` schema & seed | `backend-node/src/db.js`, `backend-node/src/seed.js` | Pending |
| TASK-003 | Implement JWT auth, RBAC middleware, and audit logger | `backend-node/src/middleware/auth.js` | Pending |
| TASK-004 | Implement public & admin REST routes (services, rashibhavishya, calendar, articles, enquiries, settings, users) | `backend-node/src/routes/*.js` | Pending |

### Phase 3: Python Backend (`backend-python/`)
| ID | Task | Target | Status |
|---|---|---|---|
| TASK-005 | Create FastAPI app, SQLite schema, Pydantic models, JWT RBAC, and all matching REST endpoints | `backend-python/app/*.py` | Pending |

### Phase 4: React Frontend (`frontend/`)
| ID | Task | Target | Status |
|---|---|---|---|
| TASK-006 | Initialize Vite + React + React Router + Lucide Icons + CSS design tokens | `frontend/src/index.css`, `frontend/index.html` | Pending |
| TASK-007 | Build Header (Om emblem, dropdown nav, Book Guruji CTA), Footer, and Floating Mobile WhatsApp CTA | `frontend/src/components/Layout.jsx` | Pending |
| TASK-008 | Build Homepage matching exact reference image (Hero with Guruji havan visual, 4 pillar icons, Our Sacred Services 6-card grid, About Muley Guruji with temple arch & Dharma scroll, 4 trust pillars, Book Guruji diya/lotus banner) | `frontend/src/pages/HomePage.jsx` | Pending |
| TASK-009 | Build Service Directories & Reusable Ritual Detail Template (Overview, Why, When, Vidhi steps, Samagri checklist, Mantras, Guidance, FAQs, Related, Contextual Enquiry) | `frontend/src/pages/ServicesPage.jsx`, `frontend/src/pages/RitualDetailPage.jsx` | Pending |
| TASK-010 | Build Jyotish & Rashibhavishya 2027 (12 Rashi cards + Annual/Monthly dynamic template) | `frontend/src/pages/RashibhavishyaPage.jsx`, `frontend/src/pages/RashiDetailPage.jsx` | Pending |
| TASK-011 | Build Interactive Hindu Calendar 2027 with Panchang, Muhurta, filters, and date detail panel | `frontend/src/pages/CalendarPage.jsx` | Pending |
| TASK-012 | Build Vastu, About, Contact, Knowledge Centre, Search, and Legal pages | `frontend/src/pages/*.jsx` | Pending |

### Phase 5: Admin Panel (`frontend/src/pages/admin/`)
| ID | Task | Target | Status |
|---|---|---|---|
| TASK-013 | Build Admin Login, Sidebar Layout, Dashboard Overview, and Role-based views | `frontend/src/pages/admin/AdminLayout.jsx`, `AdminDashboard.jsx` | Pending |
| TASK-014 | Build Puja/Yadnya Editor, Calendar/Panchang Editor, Rashibhavishya Editor, Knowledge Centre Editor, Enquiries Manager (with CSV export), Website Settings, and Users/Audit Log | `frontend/src/pages/admin/*.jsx` | Pending |

### Phase 6: Verification
| ID | Task | Target | Status |
|---|---|---|---|
| TASK-015 | Install npm packages, seed DB, build frontend, start Node.js server, and verify API + UI endpoints | Workspace | Pending |
