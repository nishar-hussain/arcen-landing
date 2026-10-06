import { NextResponse } from "next/server";
import { google } from "googleapis";

type SupportPayload = {
  firstName?: string;
  lastName?: string;
  email?: string;
  company?: string;
  message?: string;
  website?: string;
};

const MAX_MESSAGE_LENGTH = 2_000;

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitize(input: string, max = 500): string {
  return input.trim().slice(0, max);
}

export async function POST(request: Request) {
  let body: SupportPayload;
  try {
    body = (await request.json()) as SupportPayload;
  } catch {
    return NextResponse.json({ error: "Please submit a valid support request." }, { status: 400 });
  }

  // This field is invisible to people. Bots that fill it are accepted without
  // writing a row, which keeps the public form from becoming a Sheets spam sink.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const firstName = sanitize(body.firstName || "");
  const lastName = sanitize(body.lastName || "");
  const email = sanitize(body.email || "").toLowerCase();
  const company = sanitize(body.company || "");
  const message = sanitize(body.message || "", MAX_MESSAGE_LENGTH);

  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }
  if (!message) {
    return NextResponse.json({ error: "Please describe how we can help." }, { status: 400 });
  }

  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID;
  if (!serviceAccountEmail || !privateKey || !spreadsheetId) {
    console.error("[support] Google Sheets support form is not configured");
    return NextResponse.json(
      { error: "Support form is temporarily unavailable. Please email support@arcenpay.com." },
      { status: 503 },
    );
  }

  try {
    const auth = new google.auth.GoogleAuth({
      credentials: { client_email: serviceAccountEmail, private_key: privateKey },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    const sheets = google.sheets({ version: "v4", auth });
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "Sheet1!A:F",
      valueInputOption: "USER_ENTERED",
      requestBody: { values: [[new Date().toISOString(), firstName, lastName, email, company, message]] },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    const providerError = error as { code?: number; message?: string };
    console.error("[support] submission failed", { code: providerError.code, message: providerError.message });
    return NextResponse.json(
      { error: "Unable to send your message right now. Please email support@arcenpay.com." },
      { status: 502 },
    );
  }
}
