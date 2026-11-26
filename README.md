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

The form validates submissions and sends them through FormSubmit without exposing the recipient in frontend code:

```bash
CONTACT_TO_EMAIL=digitaltamang51@gmail.com
NEXT_PUBLIC_SITE_URL=https://digitalbhim.com
```

FormSubmit sends an activation email to the recipient after the first submission. Confirm that email once to enable delivery.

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
