## Notes

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

File   Purpose

app/         -        Application routing and pages

app/page.tsx  -       Homepage (/)

app/layout.tsx -      Root layout shared across pages

app/globals.css -     Global CSS

public/        -      Static assets such as images

package.json    -     Dependencies and scripts

tsconfig.json   -     TypeScript configuration

next.config.ts  -     Next.js configuration


## Dashboard Page Flow

DashboardPage()
      |
      v
Returns JSX
      |
      v
<Suspense>
      |
      v
<Dashboard />
      |
      v
Dashboard() starts executing
      |
      v
getTasks()
      |
      v
await fetch()
      |
      v
Component suspends
      |
      +------> Suspense displays fallback
      |
      v
API responds
      |
      v
Dashboard resumes
      |
      v
Returns dashboard JSX
      |
      v
Fallback replaced with dashboard