# Bhim Tamang Portfolio

Complete dark-theme portfolio website for Bhim Tamang, an AI Marketing Expert and Consultant.

## Features

- Next.js App Router with TypeScript
- Responsive premium dark UI
- Accessible sticky navigation and mobile menu
- Hero, about, services, skills, tools, projects, process, testimonials, CTA, contact, and footer sections
- Contact form with validation, honeypot spam protection, rate limiting, and optional Resend email delivery
- SEO metadata, Open Graph data, Twitter card data, canonical URL, sitemap, robots file, favicon placeholder, and schema.org structured data
- Honest placeholder projects and testimonial cards without fake clients or fake results

## Installation

```bash
npm install
```

## Environment Variables

Copy `.env.example` to `.env.local` and update values as needed.

```bash
NEXT_PUBLIC_SITE_URL=https://digitalbhim.com
RESEND_API_KEY=
CONTACT_TO_EMAIL=mail.@digitalbhim.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
```

The contact form works without `RESEND_API_KEY` during local testing. Add a Resend API key when you want the API route to send email notifications.

## Run Locally

```bash
npm run dev
```

Open the local URL printed in the terminal.

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Test the Contact Form

1. Start the development server.
2. Open the website locally.
3. Complete all required form fields.
4. Submit the form.
5. With `RESEND_API_KEY` empty, the API confirms the message was received.
6. With `RESEND_API_KEY` configured, check the inbox set in `CONTACT_TO_EMAIL`.

## Connect Resend

1. Create a Resend account.
2. Verify the sending domain or use the Resend test sender while developing.
3. Add the API key to `RESEND_API_KEY`.
4. Set `CONTACT_TO_EMAIL` to Bhim's receiving email.
5. Set `CONTACT_FROM_EMAIL` to a verified sender address.
6. Redeploy the website.

## Deploy to Vercel

1. Push the project to a Git repository.
2. Import the repository in Vercel.
3. Add the environment variables from `.env.example`.
4. Use the default Next.js build settings.
5. Deploy.

## Contact Details

- Name: Bhim Tamang
- Email: mail.@digitalbhim.com
- Phone: 9813815784
- Location: Kispang-2
