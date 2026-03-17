import { NextResponse } from "next/server";

type WaitlistPayload = {
  email?: string;
  name?: string;
  source?: string;
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function buildWaitlistEmailHtml(name: string, appUrl: string): string {
  return `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>ArcenPay Waitlist</title>
  </head>
  <body style="margin:0;padding:0;background:#ffffff;color:#111111;font-family:Inter,Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#ffffff;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;border:1px solid #e5e5e5;background:#ffffff;">
            <tr>
              <td style="padding:14px 20px;border-bottom:1px solid #efefef;">
                <span style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#666;">ArcenPay</span>
              </td>
            </tr>
            <tr>
              <td style="padding:0;">
                <div style="height:6px;background:rgb(0,0,255);"></div>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 24px 8px 24px;">
                <p style="margin:0 0 14px 0;font-size:14px;color:#444;">Hi ${name},</p>
                <h1 style="margin:0 0 14px 0;font-size:30px;line-height:1.1;color:#111;font-weight:700;">
                  You are on the waitlist.
                </h1>
                <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#333;">
                  Thanks for joining ArcenPay. Your request is confirmed and our team will contact you with onboarding details.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 24px 8px 24px;">
                <table role="presentation" cellspacing="0" cellpadding="0" style="border-collapse:separate;">
                  <tr>
                    <td style="background:rgb(0,0,255);border-radius:999px;">
                      <a
                        href="${appUrl}"
                        style="display:inline-block;padding:12px 20px;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;"
                      >
                        View platform
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 24px 24px 24px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #efefef;background:#fafafa;">
                  <tr>
                    <td style="padding:14px 14px 4px 14px;font-size:13px;color:#111;font-weight:600;">What happens next</td>
                  </tr>
                  <tr>
                    <td style="padding:0 14px 14px 14px;font-size:13px;line-height:1.7;color:#555;">
                      1. We review your signup.<br />
                      2. We share access details and next steps.<br />
                      3. You start integrating with the ArcenPay platform.
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 24px;border-top:1px solid #efefef;font-size:12px;color:#777;">
                Sent by ArcenPay
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as WaitlistPayload;

    const email = (body.email || "").trim().toLowerCase();
    const name = (body.name || "").trim();
    const source = (body.source || "waitlist-page").trim();

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
    }

    if (name.length > 120) {
      return NextResponse.json({ error: "Name is too long." }, { status: 400 });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const emailFrom = process.env.EMAIL_FROM;
    const airtablePat = process.env.AIRTABLE_PAT;
    const airtableBaseId = process.env.AIRTABLE_BASE_ID || "app7URrfoQPwiJz4Y";
    const airtableTableName = process.env.AIRTABLE_TABLE_NAME || "Users";

    if (!resendApiKey || !emailFrom || !airtablePat) {
      return NextResponse.json(
        { error: "Server is missing required waitlist environment variables." },
        { status: 500 }
      );
    }

    const fields: Record<string, string> = {
      Email: email,
      "Created At": new Date().toISOString().split("T")[0],
    };

    if (name) fields["Name (Optional)"] = name;
    if (source) fields["Source (optional)"] = source;

    const airtableResponse = await fetch(
      `https://api.airtable.com/v0/${airtableBaseId}/${encodeURIComponent(airtableTableName)}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${airtablePat}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          records: [{ fields }],
          typecast: true,
        }),
      }
    );

    if (!airtableResponse.ok) {
      const airtableError = await airtableResponse.text();
      return NextResponse.json(
        { error: "Failed to save waitlist entry.", details: airtableError },
        { status: 502 }
      );
    }

    const safeName = name ? escapeHtml(name) : "there";
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://arcenpay.com";
    const html = buildWaitlistEmailHtml(safeName, appUrl);
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: emailFrom,
        to: [email],
        subject: "You are on the ArcenPay waitlist",
        html,
        text: `Hi ${name || "there"}, you are on the ArcenPay waitlist. We will contact you soon with onboarding details.`,
      }),
    });

    if (!emailResponse.ok) {
      const resendError = await emailResponse.text();
      return NextResponse.json(
        { error: "Waitlist saved, but confirmation email failed.", details: resendError },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
