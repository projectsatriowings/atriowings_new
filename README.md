# Atriowings Technologies — Corporate Website & Super Admin Management System

Production-ready Next.js App Router platform for **Atriowings Technologies** powered by Neon PostgreSQL, Prisma ORM, Tailwind CSS v4, Framer Motion, and Zod.

## Architecture Overview

- **Public Website (`src/app/(public)/*`)**: Database-driven corporate website with Home, About Us, Services (+ `/services/[slug]`), Portfolio (`/portfolio`), Blogs (+ `/blogs/[slug]`), Careers (+ `/careers/[slug]`), Let's Talk / Quote Requests (`/contact`), Privacy Policy (`/privacy`), Terms & Conditions (`/terms`), dynamic `sitemap.xml`, `robots.txt`, and custom `404` page.
- **Super Admin Management System (`src/app/admin/*`)**: Server-side authenticated CMS & operations console (`/admin/login`, `/admin/*`) with database-backed sessions (`AdminSession`), `bcryptjs` password hashing, rate limiting, and audit logging (`AuditLog`).
- **Private Storage (`src/lib/storage.ts`)**: Career resumes (`.pdf`, `.doc`, `.docx`) are validated by extension, MIME type, size (max 5 MB), and file magic bytes, and stored outside `public/` (`./storage/resumes`). Resumes are only downloadable via authenticated `/api/admin/resumes/[id]`.

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string |
| `AUTH_SECRET` | Yes | Random secret (minimum 32 characters) for session token HMAC |
| `ADMIN_INITIAL_EMAIL` | Provisioning | Initial Super Admin email |
| `ADMIN_INITIAL_PASSWORD` | Provisioning | Initial Super Admin password (min 10 chars) |
| `ADMIN_INITIAL_NAME` | Provisioning | Display name for initial Super Admin |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical public URL (e.g. `https://atriowings.in`) |
| `FILE_STORAGE_DRIVER` | Yes | `local-private` (or object storage in production) |
| `STORAGE_LOCAL_DIR` | Yes | Local directory for private resumes and uploaded media (`./storage`) |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASSWORD`, `EMAIL_FROM`, `ADMIN_NOTIFICATION_EMAIL` | Optional | SMTP configuration for enquiry/application notifications |

## Setup & Database Commands

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run db:seed
```

### Provisioning the Initial Super Admin

```bash
# Set ADMIN_INITIAL_EMAIL and ADMIN_INITIAL_PASSWORD in your environment, then run:
npm run admin:provision
```

## Verification & Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```
