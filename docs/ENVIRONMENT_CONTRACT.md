# Environment Contract - New Landing

## Scope

Environment variables used by `app/api/waitlist/route.ts`.

## Required Variables

1. `RESEND_API_KEY`
- Purpose: authenticate with Resend API to send confirmation email.
- Required in: development (if testing email send), production.

2. `EMAIL_FROM`
- Purpose: sender address for waitlist confirmation emails.
- Required in: development (if testing email send), production.

3. `AIRTABLE_PAT`
- Purpose: Airtable personal access token for writing records.
- Required in: development, production.

## Optional Variables

1. `AIRTABLE_BASE_ID`
- Purpose: target Airtable base ID.
- Default in code: `app7URrfoQPwiJz4Y`

2. `AIRTABLE_TABLE_NAME`
- Purpose: target Airtable table for waitlist records.
- Default in code: `Users`

3. `NEXT_PUBLIC_APP_URL`
- Purpose: CTA URL injected into confirmation email template.
- Default in code: `https://arcenpay.com`

## Failure Behavior

- Missing required vars -> API returns `500` with configuration error.
- Airtable write failure -> API returns `502` and email send is skipped.
- Resend failure after Airtable success -> API returns `502` with partial-success message.

## Security Notes

- Never expose `RESEND_API_KEY` or `AIRTABLE_PAT` to client-side code.
- Keep all secrets server-only in runtime env.
- Rotate PAT/API keys if leaked.
