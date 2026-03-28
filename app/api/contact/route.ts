import { NextResponse } from "next/server";
import { google } from "googleapis";

/**
 * Google Sheets API — Service Account setup
 *
 * 1. Go to console.cloud.google.com → Your project → APIs & Services → Credentials
 * 2. Create credentials → Service account → give it any name → Done
 * 3. Click the service account → Keys tab → Add key → JSON → download the file
 * 4. Open the JSON. Copy:
 *      "client_email"  → GOOGLE_SERVICE_ACCOUNT_EMAIL
 *      "private_key"   → GOOGLE_PRIVATE_KEY  (the full -----BEGIN PRIVATE KEY----- block)
 * 5. Enable the Google Sheets API:
 *    APIs & Services → Enable APIs → search "Google Sheets API" → Enable
 * 6. Create a Google Sheet and copy its ID from the URL:
 *    https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
 *    → GOOGLE_SPREADSHEET_ID
 * 7. Share the sheet with the service account email (Editor access).
 *
 * .env.local:
 *   GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service@your-project.iam.gserviceaccount.com
 *   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
 *   GOOGLE_SPREADSHEET_ID=your_spreadsheet_id
 */

type ContactPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  company?: string;
  message?: string;
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitize(input: string, max = 500): string {
  return input.trim().slice(0, max);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const firstName = sanitize(body.firstName || "");
    const lastName  = sanitize(body.lastName  || "");
    const email     = sanitize(body.email     || "").toLowerCase();
    const company   = sanitize(body.company   || "");
    const message   = sanitize(body.message   || "", 2000);

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
    }
    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey          = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
    const spreadsheetId       = process.env.GOOGLE_SPREADSHEET_ID;

    if (!serviceAccountEmail || !privateKey || !spreadsheetId) {
      return NextResponse.json(
        { error: "Contact form is not configured. Please email us directly." },
        { status: 500 }
      );
    }

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: serviceAccountEmail,
        private_key: privateKey,
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "Sheet1!A:F",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [
            new Date().toISOString(),
            firstName,
            lastName,
            email,
            company,
            message,
          ],
        ],
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    // Parse Google API errors which have a `code` and `errors` array
    const gErr = error as { code?: number; message?: string; errors?: { message: string }[] };
    const code = gErr.code;
    const detail = gErr.errors?.[0]?.message ?? gErr.message ?? String(error);

    console.error(`Contact form error [${code}]:`, detail);

    let userMessage = "Failed to submit. Please try again or email us directly.";
    if (code === 403) {
      userMessage = `Permission denied. Share the Google Sheet with: ${process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL}`;
    } else if (code === 404) {
      userMessage = "Google Sheet not found. Check the GOOGLE_SPREADSHEET_ID in .env.local.";
    } else if (code === 400) {
      userMessage = "Bad request. The private key or credentials may be malformed.";
    }

    return NextResponse.json({ error: userMessage, detail }, { status: 500 });
  }
}
