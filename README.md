# Devin Siahaan — Portfolio

Personal portfolio of **Devin Edwin Frederico Siahaan**, a Diploma III Computer Technology student at Institut Teknologi Del, focused on cybersecurity and full-stack development.

**Live site:** [v0-devinsiahaan.vercel.app](https://v0-devinsiahaan.vercel.app)

## Sections

- **Home** — introduction and CV download
- **Skills** — interactive 3D keyboard, one keycap per technology
- **Experience** — academic, competition, and technical projects
- **Organizations** — student organizations and mentoring
- **Projects** — project cards with details
- **Contact** — contact form (email delivery via Resend)

## Tech stack

| Layer | Technologies |
|---|---|
| Framework | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| Animation | GSAP, Motion |
| 3D | @chibi3d/runtime |
| Email | Resend |

## Running locally

Requires Node.js 20.9+ and pnpm.

```bash
pnpm install
cp .env.example .env.local   # then fill in RESEND_API_KEY
pnpm dev
```

The site runs at http://localhost:3000.

## Editing content

- Site title, description, social links: `src/data/config.ts`
- Skills (keyboard keycaps): `src/data/constants.ts`
- Projects: `src/data/projects.tsx`
- Experience: `src/components/sections/experience.tsx`
- CV PDF: `public/devinsiahaancv.pdf`

## Deployment

Deployed on Vercel. Every push to `main` triggers a production deploy. Set `RESEND_API_KEY` in the Vercel project's environment variables for the contact form to work.

## Credits

Built on the open-source [3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio) template by Naresh Khatri, released under the MIT License.
