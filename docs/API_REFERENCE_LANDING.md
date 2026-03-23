# API Reference - New Landing

## POST `/api/waitlist`

Create a waitlist entry and send a confirmation email.

## Request Body

```json
{
  "email": "user@example.com",
  "name": "Optional Name",
  "source": "waitlist-page"
}
```

## Validation Rules

- `email` is required and must be valid format.
- `name` is optional, max length 120.
- `source` is optional; defaults to `waitlist-page`.

## Success Response

- Status: `200`

```json
{ "ok": true }
```

## Error Responses

- Status: `400`
  - Invalid email
  - Name too long

- Status: `500`
  - Missing required server env variables
  - Unexpected server error

- Status: `502`
  - Airtable write failure
  - Resend send failure after Airtable success

## Side Effects

1. Creates Airtable record with fields:
- `Email`
- `Created At`
- `Name (Optional)` (if provided)
- `Source (optional)` (if provided)

2. Sends confirmation email using Resend.
