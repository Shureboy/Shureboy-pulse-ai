# PULSE — AI Personal Memory Archivist (MVP)

Stack: Next.js + TypeScript + Tailwind CSS + NextAuth + Prisma (SQLite local)  
Deploy target: Vercel

What this scaffold includes
- Next.js app with Tailwind CSS and accessible, responsive layout
- Authentication using NextAuth + Prisma adapter (GitHub provider example). Email/Social providers supported.
- Prisma schema (User, Memory). Local SQLite for dev. Recommend Postgres in production.
- API endpoints:
  - /api/auth/[...nextauth] — NextAuth
  - /api/memories — CRUD for memories (embedding generation on create)
  - /api/memories/[id] — read / update / delete memory
  - /api/search — embedding-based similarity search
  - /api/ai/respond — AI assistant wrapper (OpenAI Chat)
  - /api/contact — contact form endpoint (simple email forwarding / placeholder)
- AI helpers for OpenAI (embeddings + chat). Swap in other providers if needed.
- Simple dashboard UI, Home / About / Features / Blog / Contact / Privacy / Terms pages.
- Sitemap and basic SEO meta tags (see next-sitemap or dynamic route option).
- Google Analytics snippet integration placeholder.

Quick start (local)
1. Clone repo
2. Copy .env.example -> .env and fill values
3. Install:
   - npm install
4. Prepare DB & Prisma:
   - npx prisma generate
   - npx prisma migrate dev --name init
5. Run dev:
   - npm run dev
6. Open http://localhost:3000

Environment variables (.env)
- DATABASE_URL="file:./dev.db" (default SQLite)
- NEXTAUTH_URL=http://localhost:3000
- NEXTAUTH_SECRET=some-long-secret
- GITHUB_ID, GITHUB_SECRET (optional provider)
- SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD (for Email provider / contact emails)
- OPENAI_API_KEY (for AI features)
- GOOGLE_ANALYTICS_ID (optional)

Notes / Next steps
- For production, switch DATABASE_URL to a managed Postgres and set Prisma accordingly.
- Configure NextAuth providers (GitHub/Google/Email) and set NEXTAUTH_SECRET.
- Consider Sanity or MDX for blog content editing (I can scaffold either).
- Set up Vercel project and add environment variables in Vercel dashboard.
- Add rate-limiting/usage caps on AI endpoints for cost control.

If you'd like, I can:
- Push this to a new GitHub repo for you,
- Add Sanity CMS with live preview,
- Replace SQLite with Postgres and configure Vercel deploy settings,
- Build more polished UI screens and dashboard flows.

Ready for the next step — which would you like me to do now?