# Propel Frontend
Production-ready Project & Task Collaboration System (Propel). This repository provides a seamless role-based dashboard experience for Admins, Project Managers, and Team Members in one interface.

## Links
- **Live Frontend URL**: [https://propel-frontend-phi.vercel.app/](https://propel-frontend-phi.vercel.app/)
- **Connected Backend Health Check**: [https://propel-backend-1psh.onrender.com/health](https://propel-backend-1psh.onrender.com/health)
- **Frontend Repository**: [https://github.com/MDRUHULAMIN7/Propel-Frontend](https://github.com/MDRUHULAMIN7/Propel-Frontend)
- **Backend Repository**: [https://github.com/MDRUHULAMIN7/Propel-Backend](https://github.com/MDRUHULAMIN7/Propel-Backend)

## Opening: Why this project exists
Propel began as an investigation into how modern teams collaborate on projects. During research, it became clear that workflows were often split across disconnected tools: chat apps for communication, spreadsheets for tracking, and emails for notifications. Propel centralizes this into a unified platform emphasizing a reliable, maintainable system that balances engineering discipline with real-world collaboration needs.

This README documents the architecture and engineering trade-offs that guide the frontend implementation.

## Application Architecture
The frontend follows a Feature-Based and Component-Driven architecture built on **Next.js App Router**.

- **Feature-Based Frontend Architecture:** UI and data logic are organized by domain (auth, projects, tasks, dashboard) so teams can reason about features independently.
- **Component-Driven UI:** Small, reusable components (buttons, selects, inputs via Shadcn) and larger composable patterns.
- **Hybrid Rendering Architecture:** Uses Next.js App Router to combine server-side rendering for speed and client components for interactive widgets.
- **Partial Event-Driven UI:** Integrates Socket.IO for realtime updates (notifications).

### Core Structure
- `src/app/` — Next.js App Router routes separating auth and dashboard regions.
- `src/components/` — Reusable UI primitives, shadcn components, and feature-specific modules.
- `src/lib/` — API clients, query definitions, typed domain models, and socket adapters.
- `src/hooks/` — Reusable client hooks for state and interactions.
- `src/constants/` — Application-wide constants and route configurations.
- `src/types/` — Shared TypeScript definitions.

## Problem Breakdown & Features
| Problem | Feature Added | Solution Outcome |
|---|---|---|
| Hard to track project deadlines and overall progress. | Dedicated Project dashboards with chart metrics and progress indicators. | Teams can quickly understand what is happening now and what is pending. |
| Task updates were lost in chat threads. | Task board with drag-and-drop / status updates. | Workload becomes easier to track visually. |
| Important updates needed to appear without manual refresh. | Socket.IO-powered realtime notifications with bell dropdown and unread tracking. | Users receive timely updates in a manageable and visible way. |
| Users expected a modern interface across different devices and themes. | Responsive layouts, Light/Dark theme persistence, and shared UI patterns. | The product feels polished and usable on both desktop and mobile. |
| Task discussions were scattered across external tools. | In-app task comments with create, edit, and delete support. | Team members can discuss tasks directly where the work happens. |
| Sharing task-related files required separate upload tools. | Task file attachments with multi-file upload (up to 5 files) via Cloudinary. | Files stay attached to the relevant task for easy access. |
| Admin had no centralized way to manage users. | User management page with role updates and user deletion (Admin only). | Admins can control team composition and permissions from one screen. |

## Features by User Type
**Admin**
- Use a control dashboard with KPIs, charts, and overall platform monitoring.
- Manage all users — view, update roles (Admin / PM / Team Member), and delete users.
- Full access to all projects, tasks, comments, and attachments.

**Project Manager (PM)**
- Create and edit projects.
- Invite members to projects and assign specific tasks.
- Track overall completion and workload balance among team members.
- Upload file attachments to tasks and post comments.

**Team Member**
- Access a dashboard with current assigned tasks and pending work.
- Update task statuses (To Do -> In Progress -> Done).
- Post comments on tasks and upload file attachments.
- Receive realtime notifications for new assignments.

## Tech Stack
- **Next.js 16** (App Router)
- **React 19 & TypeScript**
- **Tailwind CSS v4**
- **TanStack Query** (React Query)
- **Recharts** (Data Visualization)
- **React Hook Form & Zod**
- **Socket.IO Client**
- **Lucide Icons & Shadcn UI**

## Environment Variables
Create a `.env` file based on your environment:
```env
NEXT_PUBLIC_API_URL=https://propel-backend-1psh.onrender.com/api/v1
NEXT_PUBLIC_SOCKET_URL=https://propel-backend-1psh.onrender.com
```

## Local Development
```bash
npm install
npm run dev
```

## Quality and Maintenance
This frontend is structured for ongoing growth:
- Route-level data assembly for dashboard experiences.
- Reusable domain types across modules.
- Responsive, theme-safe UI patterns.
- Dedicated providers for query state and realtime communication.
