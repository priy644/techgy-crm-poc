# CRM Dashboard API Documentation

This document lists the available API endpoints and provides instructions on how to use them with Postman.

## Base URL
All requests are made to: `http://localhost:3000/api` (or 3001 depending on your local config).

---

## 1. Leads Management

### GET `/api/leads`
Fetch paginated, filtered, and sorted leads.

**Query Parameters:**
- `search` (string): Search by name, email, company, or owner.
- `leadSource` (string[]): Filter by source (WEBSITE, REFERRAL, etc.).
- `leadStatus` (string[]): Filter by status (e.g., NEW_LEAD, FOLLOW_UP, etc. See `lib/types.ts` for the full list of 50+ statuses).
- `leadOwner` (string[]): Filter by owner name.
- `page` (number): Page number (default: 1).
- `limit` (number): Items per page (default: 10).
- `sortBy` (string): Field to sort by (default: updatedAt).
- `sortOrder` (string): `asc` or `desc` (default: desc).

### POST `/api/leads`
Create a new lead.

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+1 234 567 890",
  "company": "Tech Corp",
  "leadSource": "WEBSITE",
  "leadStatus": "NEW_LEAD",
  "leadOwner": "Priya Mehta",
  "notes": "Interested in premium plan"
}
```

### PATCH `/api/leads/bulk`
Update multiple leads at once.

**Request Body:**
```json
{
  "ids": ["cuid1", "cuid2"],
  "updates": {
    "leadStatus": "QUALIFIED",
    "leadOwner": "Rahul Verma"
  }
}
```

### PUT `/api/leads/:id`
Update a single lead by ID.

**Request Body:** Same fields as POST, but all are optional.

### DELETE `/api/leads/:id`
Delete a single lead by ID.

---

## 2. Using Postman

1. **Importing Requests**:
   - Open Postman and click **New** -> **HTTP Request**.
   - Select the method (GET, POST, PATCH, etc.).
   - Enter the URL (e.g., `http://localhost:3001/api/leads`).

2. **Setting Headers**:
   - For POST and PATCH requests, go to the **Headers** tab.
   - Add a header `Content-Type: application/json`.

3. **Sending Body**:
   - Go to the **Body** tab.
   - Select **raw** and then **JSON** from the dropdown.
   - Enter the JSON payload.

4. **Click Send**: View the response in the bottom panel.

---

## 3. Viewing Database (Prisma Studio)

To view the database in a user-friendly editor:
1. Open your terminal in the project directory.
2. Run:
   ```bash
   npm run db:studio
   ```
3. Open `http://localhost:5555` in your browser.
