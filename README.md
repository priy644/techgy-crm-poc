# CRM Dashboard — Full Stack Next.js App

A production-ready CRM (Customer Relationship Management) dashboard built with **Next.js 15**, **Prisma + SQLite**, and **shadcn/ui**.

---

## 🗂️ Project Structure

```
crm-dashboard/
├── app/
│   ├── api/
│   │   └── leads/
│   │       ├── route.ts          # GET all + POST
│   │       └── [id]/route.ts     # GET one + PUT + DELETE
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                       # shadcn components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── dialog.tsx
│   │   ├── checkbox.tsx
│   │   ├── badge.tsx
│   │   ├── popover.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── separator.tsx
│   │   ├── scroll-area.tsx
│   │   ├── toast.tsx
│   │   └── toaster.tsx
│   └── crm/
│       ├── crm-dashboard.tsx     # Main dashboard client component
│       ├── leads-table.tsx       # Table with sort, pagination, actions
│       ├── lead-form-dialog.tsx  # Create / Edit lead form
│       ├── delete-lead-dialog.tsx
│       ├── multi-select-filter.tsx
│       ├── column-toggle.tsx
│       └── stats-cards.tsx
├── hooks/
│   └── use-toast.ts
├── lib/
│   ├── prisma.ts                 # Prisma singleton
│   ├── types.ts                  # Types, constants (sources, statuses, owners)
│   └── utils.ts                  # cn() helper
├── prisma/
│   ├── schema.prisma             # SQLite schema
│   └── seed.ts                   # 12 sample leads
├── .env                          # DATABASE_URL=file:./dev.db
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
cd crm-dashboard
npm install
```

### 2. Set up the database

```bash
# Push schema to SQLite (creates dev.db)
npm run db:push

# Seed 12 sample leads
npm run db:seed
```

### 3. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📡 API Reference

All endpoints are under `/api/leads`.

### `GET /api/leads`
Fetch paginated, filtered, sorted leads.

**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `search` | string | Searches name, email, company, owner |
| `leadSource` | string[] | Filter by source(s) (repeatable) |
| `leadStatus` | string[] | Filter by status(es) (repeatable) |
| `leadOwner` | string[] | Filter by owner(s) (repeatable) |
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 10) |
| `sortBy` | string | Column to sort by (default: updatedAt) |
| `sortOrder` | `asc` \| `desc` | Sort direction (default: desc) |

**Response:**
```json
{
  "data": [...],
  "meta": { "total": 12, "page": 1, "limit": 10, "totalPages": 2 }
}
```

### `POST /api/leads`
Create a new lead.

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 99999 00000",
  "company": "Acme Corp",
  "leadSource": "WEBSITE",
  "leadStatus": "NEW",
  "leadOwner": "Priya Mehta",
  "notes": "Optional notes"
}
```

### `GET /api/leads/:id`
Fetch a single lead by ID.

### `PUT /api/leads/:id`
Update a lead (all fields optional).

### `DELETE /api/leads/:id`
Delete a lead.

---

## 🏷️ Lead Sources
`WEBSITE` · `REFERRAL` · `SOCIAL_MEDIA` · `EMAIL_CAMPAIGN` · `COLD_CALL` · `TRADE_SHOW` · `OTHER`

## 📊 Lead Statuses
`NEW` · `CONTACTED` · `QUALIFIED` · `PROPOSAL` · `NEGOTIATION` · `INTERESTED` · `NOT_INTERESTED` · `CLOSED_WON` · `CLOSED_LOST`

---

## ✨ Features

- **Full CRUD** — Create, Read, Update, Delete leads via REST API
- **Multi-select filters** — Filter by Lead Source, Status, and Owner simultaneously
- **Column visibility toggle** — Show/hide any column (Name is always visible)
- **Sortable columns** — Click any column header to sort asc/desc
- **Search** — Debounced full-text search across name, email, company, owner
- **Pagination** — Page through results with prev/next controls
- **Stats cards** — Live counts for Total, Interested, Qualified, Closed Won
- **Toast notifications** — Success/error feedback on every action
- **Local SQLite DB** — Zero cloud setup, runs fully local with Prisma

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 15 (App Router) |
| Database | SQLite (local file) |
| ORM | Prisma 5 |
| UI Components | shadcn/ui |
| Styling | Tailwind CSS |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |
