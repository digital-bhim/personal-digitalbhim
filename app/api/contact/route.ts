import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/data/site";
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

  submissions.set(key, now);

  const resendApiKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email;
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
        { message: `The message could not be sent right now. Please email ${siteConfig.email} directly.` },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({ message: "Thank you. Your message has been received." });
}
