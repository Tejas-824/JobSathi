# JobSathi

Your free job search companion for freshers. Check job messages for scams, understand offer letters, fix your resume and track your applications, all in one place.

## For Users

### What can you do?

| Tool | What it does |
|------|--------------|
| **Job Scam Checker** | Paste a WhatsApp, Telegram or email job message and see the red flags. |
| **Offer Letter Explainer** | Understand salary, notice period and bond in simple words. |
| **GitHub Profile Reviewer** | See your GitHub like a recruiter does, with a score and tips. |
| **Resume Builder** | Fill a form and download a clean PDF resume. |
| **Cover Letter Writer** | Paste a job description and get a ready letter. |
| **Application Tracker** | Keep track of Applied, Interview, Offer and Rejected jobs. |

### How to use it
1. Sign in for free.
2. Tell us about your field, skills and experience.
3. Pick a tool and get results right away.

### Please remember
- AI can make mistakes. Always double-check important things before you sign anything.
- Never pay money to get a job.
- Remove your phone number, Aadhaar, PAN and address before pasting any text.

### Tech stack
- **Framework:** Next.js (App Router), React
- **Styling:** Tailwind CSS, shadcn/ui
- **Auth:** Clerk
- **Database:** PostgreSQL (Neon) with Prisma
- **AI:** Google Gemini (free tier)
- **Rate limiting:** Upstash Redis
- **Validation:** Zod
- **Tests and CI:** Vitest, GitHub Actions

### Highlights
- Server Actions with auth checks on every call.
- Zod validation on every input, with length limits.
- Per-user rate limiting to protect the free AI quota.
- Prompt-injection protection: user text is wrapped and treated as data.
- AI output is parsed and checked before it is shown.
- GitHub reviewer uses fixed scoring rules (no AI), so results are consistent.
- Users can only read or change their own data.

### Run it locally

```bash
git clone <your-repo-url>
cd my-app
npm install
```

Create a `.env` file:

```env
DATABASE_URL=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
GITHUB_TOKEN=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

`GITHUB_TOKEN` and the two Upstash values are optional for local use.

Then:

```bash
npx prisma db push
npx prisma generate
npm run dev
```

Open http://localhost:3000

### Scripts
- `npm run dev` starts the dev server
- `npm run build` creates a production build
- `npm test` runs tests

### Free services used
Vercel, Neon, Clerk, Google AI Studio, Upstash and GitHub API. No paid plan is needed.
