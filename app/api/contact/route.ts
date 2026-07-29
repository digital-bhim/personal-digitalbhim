import { NextRequest, NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  budget?: string;
  message?: string;
  website?: string;
};

const submissions = new Map<string, number>();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const requiredFields: Array<keyof ContactPayload> = ["name", "email", "service", "message"];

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
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ message: "Invalid request. Please submit the form again." }, { status: 400 });
  }

  if (sanitize(body.website)) {
    return NextResponse.json({ message: "Thank you. Your message has been received." });
  }

  const key = clientKey(request);
  const now = Date.now();
  const lastSubmission = submissions.get(key) || 0;

  if (now - lastSubmission < 30_000) {
    return NextResponse.json({ message: "Please wait a moment before sending another message." }, { status: 429 });
  }

  const data = {
    name: sanitize(body.name),
    email: sanitize(body.email).toLowerCase(),
    phone: sanitize(body.phone),
    company: sanitize(body.company),
    service: sanitize(body.service),
    budget: sanitize(body.budget),
    message: sanitize(body.message),
  };

  const missingField = requiredFields.find((field) => !data[field]);

  if (missingField) {
    return NextResponse.json({ message: "Please complete all required fields." }, { status: 400 });
  }

  if (!emailPattern.test(data.email)) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  submissions.set(key, now);

  const resendApiKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL || "mail.@digitalbhim.com";
  const contactFromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (resendApiKey) {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: contactFromEmail,
        to: contactToEmail,
        reply_to: data.email,
        subject: `Portfolio inquiry from ${data.name}`,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone || "Not provided"}`,
          `Company: ${data.company || "Not provided"}`,
          `Service: ${data.service}`,
          `Estimated budget: ${data.budget || "Not provided"}`,
          "",
          data.message,
        ].join("\n"),
      }),
    });

    if (!emailResponse.ok) {
      return NextResponse.json(
        { message: "The message could not be sent right now. Please email mail.@digitalbhim.com directly." },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({ message: "Thank you. Your message has been received." });
}
