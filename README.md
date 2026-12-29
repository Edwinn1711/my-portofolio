# DEVIN.SIAHAAN

Personal portfolio of Devin Edwin Frederico Siahaan, a Diploma III Computer Technology student at Del Institute of Technology. Full stack development with a cybersecurity focus.

**Live site:** [devin-siahaan-portofolio.vercel.app](https://devin-siahaan-portofolio.vercel.app)

## What is in it

- **Home page:** a hero with a turning ring of project screens, about, five projects in their own colours, a failover model, skills, achievements, journey, philosophy, and contact.
- **Failover model:** visitors switch servers off and watch traffic move. It is a simplified model of the HAProxy and MongoDB Replica Set lab project, not a live system.
- **Skills:** pills with real physics. Drag or throw them, or choose one to see the projects that used it.
- **Projects:** `/projects` lists all of them, and each one has its own page.
- **Contact form:** delivers email through Resend.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Motion, GSAP, Lenis, Three.js with React Three Fiber, Matter.js, Resend.

## Running locally

Requires Node.js 20.9 or newer and pnpm.

```bash
pnpm install
cp .env.example .env.local   # then fill in RESEND_API_KEY
pnpm dev
```

The site runs at http://localhost:3000.

## Editing content

The base is black, white, and grey. Colour always belongs to a project, except green and red for status and bronze for the Huawei award. With reduced motion switched on, the ring stands still and the skills are a plain list.

| What | Where |
|---|---|
| Site title, links, availability line | `src/data/config.ts` |
| Projects and their colours | `src/data/projects.ts` |
| Skills, courses, journey, about | `src/data/profile.ts` |
| Base colours and type sizes | `tailwind.config.ts` |
| Failover rules | `src/lib/topology.ts` |
| Images | `public/images` |
| Resume | `public/devinsiahaancv.pdf` |

The published resume leaves out the phone number on purpose. Remove it again when you replace the file.

## Deployment

Deployed on Vercel. Every push to `main` triggers a production deploy. Set `RESEND_API_KEY` in the Vercel project settings for the contact form to work.

## Credits

The first version of this site was built on [3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio) by Naresh Khatri (MIT License). The contact API route still derives from it.
