import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

const submissions = new Map<string, number>();

function sanitize(value: unknown) {
  return String(value ?? "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1200);
}

function clientKey(request: NextRequest) {
  return request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "local";
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request. Please submit the form again." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message || "Please complete the form correctly." }, { status: 400 });
  }

  if (sanitize(parsed.data.website)) {
    return NextResponse.json({ message: "Thank you. Your message has been received." });
  }

  const key = clientKey(request);
  const now = Date.now();
  const lastSubmission = submissions.get(key) || 0;

  if (now - lastSubmission < 30_000) {
    return NextResponse.json({ message: "Please wait a moment before sending another message." }, { status: 429 });
  }

  const data = {
    name: sanitize(parsed.data.fullName),
    email: sanitize(parsed.data.email).toLowerCase(),
    phone: sanitize(parsed.data.phone),
    company: sanitize(parsed.data.company),
    service: sanitize(parsed.data.service),
    budget: sanitize(parsed.data.budget),
    message: sanitize(parsed.data.message),
  };

  const contactToEmail = process.env.CONTACT_TO_EMAIL || "digitaltamang51@gmail.com";

  try {
    const emailResponse = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(contactToEmail)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: `Portfolio inquiry from ${data.name}`,
        _template: "table",
        _captcha: "false",
        name: data.name,
        email: data.email,
        phone: data.phone || "Not provided",
        company: data.company || "Not provided",
        service: data.service,
        budget: data.budget || "Not provided",
        message: data.message,
      }),
    });

    if (!emailResponse.ok) {
      const providerError = await emailResponse.text();
      console.error("FormSubmit rejected the contact email:", providerError);
      return NextResponse.json(
        { message: `The message could not be sent right now. Please email ${contactToEmail} directly.` },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return NextResponse.json(
      { message: `The message could not be sent right now. Please email ${contactToEmail} directly.` },
      { status: 502 },
    );
  }

  submissions.set(key, now);
  return NextResponse.json({ message: "Thank you. Your message has been received." });
}
