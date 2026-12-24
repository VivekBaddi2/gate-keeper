# GateKeeper

GateKeeper is an industrial visitor management prototype for a plant gatehouse. It provides a focused workspace for registering visitors, reviewing approvals, issuing digital gate passes, and recording entry and exit activity.

## Features

- Dashboard KPIs for today's visitors, visitors currently inside, pending approvals, and completed visits
- Seven-day visitor activity chart based on persisted visitor records
- Visitor registration with required name, phone, purpose, and host fields
- Search and status filtering in the visitor directory
- Approval and rejection workflow
- UUID-based gate pass QR tokens for approved visitors
- Digital gate pass modal with print support
- Check-in and check-out actions with timestamps
- Visitor details and status badges across the workspace
- Responsive desktop and mobile navigation
- Empty, loading, feedback, and status states

## Tech Stack

- Next.js 16 App Router
- React 19
- JavaScript
- Tailwind CSS 4 and project CSS
- Lucide React icons
- Recharts
- `qrcode.react`
- `uuid`

## Architecture

The app is organized around shared client-side visitor state:

- `src/app/(workspace)/` contains dashboard, visitors, approvals, gate passes, and settings routes.
- `src/components/` contains the application shell and page-specific UI components.
- `src/context/visitor-context.js` owns visitor lifecycle operations: add, approve/reject, check-in, and check-out.
- `src/lib/visitor-storage.js` validates and persists visitor records in browser storage.
- `src/lib/visitor-activity.js` derives the dashboard activity chart from visitor check-in timestamps.
- `src/data/visitor-samples.js` provides seeded sample records and historical activity.

The visitor provider is mounted by the workspace layout. Lifecycle operations update one shared in-memory snapshot and then persist it to `localStorage`.

## Persistence

This is a prototype. Visitor records persist in the browser under:

```text
gatekeeper.visitors.v1
```

Sample records are seeded only when storage is missing or unusable. Clearing browser storage removes the prototype data and restores the sample records on the next initialization.

A production version requires a backend and database, plus authentication and authorization, server-side validation, audit history, encrypted tokens, and cross-device synchronization. The current QR token proves in-browser pass issuance only and is not a secure facility access control system.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm run lint
npm run build
npm run start
```

## Limitations

- No server API or database
- No real authentication or role enforcement
- Browser-only persistence; data does not synchronize across devices or browsers
- No notification delivery or external approval workflow
- QR codes are prototype tokens, not cryptographically verified access credentials
- The print view is browser-generated and not an enterprise pass issuance system
