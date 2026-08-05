# Bhim Tamang Portfolio Website

A premium dark-theme personal portfolio website for Bhim Tamang, an AI Marketing Expert and Consultant.

## Features

- Next.js App Router with TypeScript
- Responsive portfolio pages for Home, About, Services, Projects, Project Details, Contact, Privacy Policy, Terms, and 404
- Editable content in `data/site.ts`
- Contact form with React Hook Form, Zod validation, server-side validation, loading state, spam honeypot, consent checkbox, and error/success messages
- SEO metadata, Open Graph image, Twitter/X card metadata, sitemap, robots file, canonical URL, and structured data
- Accessible labels, keyboard focus states, semantic layout, reduced-motion support, and responsive typography
- Vercel-ready environment variable structure and Sites-compatible build output

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by the dev server.

## Production Build

```bash
npm run build
```

## Contact Form Environment

The form works without exposing private credentials in frontend code. By default it validates and accepts messages, and it can send email through Resend when these server-side variables are configured:

```bash
RESEND_API_KEY=
CONTACT_TO_EMAIL=mail@digitalbhim.com
CONTACT_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"
NEXT_PUBLIC_SITE_URL=https://digitalbhim.com
```

Use your verified sending domain before sending production email.

## Editing Content

Most portfolio content is stored in:

- `data/site.ts`

Update this file to edit personal information, navigation links, services, skills, projects, process steps, reasons to work together, testimonials, and form service options.

## Placeholder Policy

The website intentionally avoids fake claims. Sample projects and testimonials are clearly labeled as placeholders. Replace them with verified client-approved information before publishing them as real achievements.

## Deployment

The app can be deployed to Vercel or through the configured Sites project. For Vercel, connect the repository, set environment variables, and use:

```bash
npm run build
```

The generated production output is handled by the hosting platform.
