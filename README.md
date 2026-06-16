# Field Reporting Assessment

Full Stack Developer technical assessment using:

- Backend: Node.js, Express, TypeScript, MongoDB, Mongoose
- Frontend: React, TypeScript, React Query, Vite

## Database Used

MongoDB with Mongoose.

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### Backend Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/field_reporting
FRONTEND_ORIGIN=http://localhost:5173
```

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

In `frontend/src/main.tsx`, replace `REPLACE_WITH_REPORT_ID` with an actual report ID created from the API.

## API Endpoints

### Create Report

```http
POST /reports
Content-Type: application/json

{
  "agentName": "Supraja",
  "location": "Hyderabad"
}
```

### Add Attachments

```http
POST /reports/:id/attachments
Content-Type: application/json

{
  "urls": [
    "https://example.com/photo1.jpg",
    "https://example.com/file1.pdf"
  ]
}
```

`receivedAt` is generated on the server for each attachment. It is never read from the request body.

### Submit Report

```http
PATCH /reports/:id/submit
```

### Get Report By ID

```http
GET /reports/:id
```

## Error Response Shape

All errors use the same response format:

```json
{
  "success": false,
  "error": {
    "message": "agentName is required"
  }
}
```

## Notes

- `startedAt`, `submittedAt`, and attachment `receivedAt` are created server-side.
- Route files only define routes.
- Business logic is handled in controllers.
- Validation errors return `400` with clear messages.
- Missing reports return `404`.

## If I Had More Time

I would add automated tests, stricter URL validation, request logging, and a simple report list page for easier manual testing.
