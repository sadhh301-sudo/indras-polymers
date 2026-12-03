import { Resend } from "resend";
import { NextResponse } from "next/server";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanText(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot spam trap
    if (cleanText(body?.website, 200)) {
      return NextResponse.json({ success: true });
    }

    const name = cleanText(body?.name, 120);
    const email = cleanText(body?.email, 160);
    const phone = cleanText(body?.phone, 40);
    const company = cleanText(body?.company, 160);
    const location = cleanText(body?.location, 160);
    const quantity = cleanText(body?.quantity, 120);
    const product = cleanText(body?.product, 1000);
    const message = cleanText(body?.message, 4000);
    const enquiryType = cleanText(body?.enquiryType, 40) || (product ? "Quote Request" : "Contact Enquiry");

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill all required fields (Name, Email, Message)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: "Resend API key is missing." },
        { status: 500 }
      );
    }

    const fromAddress =
      process.env.RESEND_FROM_EMAIL || "Indras Polymers <onboarding@resend.dev>";
    const toAddresses = (process.env.ENQUIRY_TO_EMAIL || "sadhh301@gmail.com")
      .split(",")
      .map((addr) => addr.trim())
      .filter(Boolean);

    const resend = new Resend(process.env.RESEND_API_KEY);

    const subject = product
      ? `New Quote Request from ${name}`
      : `New Website Enquiry from ${name}`;

    const rows: Array<[string, string]> = [
      ["Enquiry Type", enquiryType],
      ["Name", name],
      ["Email", email],
      ["Phone", phone || "Not provided"],
    ];

    if (company) rows.push(["Company", company]);
    if (location) rows.push(["Delivery Location", location]);
    if (quantity) rows.push(["Estimated Quantity", quantity]);
    rows.push(["Product / Grades", product || "Not specified"]);

    const rowsHtml = rows
      .map(
        ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-weight:700;color:#12100f;width:180px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#374151;">${escapeHtml(val)}</td>
        </tr>`
      )
      .join("");

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: toAddresses,
      replyTo: email,
      subject,
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e5e7eb;background:#ffffff;">
          <div style="background:#12100f;padding:20px 24px;border-bottom:4px solid #00adee;">
            <h2 style="margin:0;color:#ffffff;font-size:20px;letter-spacing:0.5px;">INDRAS POLYMERS — ${escapeHtml(enquiryType.toUpperCase())}</h2>
          </div>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            ${rowsHtml}
          </table>
          <div style="padding:18px 24px;background:#f8fafc;">
            <p style="margin:0 0 8px 0;font-size:12px;font-weight:700;text-transform:uppercase;color:#008fc7;">Message / Notes</p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#12100f;white-space:pre-wrap;">${escapeHtml(message)}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Email API Error:", error);

    return NextResponse.json(
      { error: "Email could not be sent." },
      { status: 500 }
    );
  }
}
