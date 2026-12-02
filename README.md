# The Ledger — Personal Money Tracker

A personal, private expense/salary/investment tracker built with Next.js and MongoDB.
Log your monthly salary, fixed expenses, variable spends, and investments, and instantly
see what you saved this month, your average monthly savings, a 6/12-month projection,
and how many months until you hit a ₹50,000 or ₹1,00,000 savings goal.

## 1. Get your MongoDB connection string

You already have a MongoDB Atlas cluster running (Cluster0). To get the connection string:

1. In Atlas, go to **Database → Clusters → Connect** on Cluster0.
2. Choose **Drivers**, and copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
3. Add a database name before the `?`, e.g. `.../ledger?retryWrites=true...` — this keeps
   your ledger data in its own database.
4. Under **Database Access**, make sure you have a database user with a username/password
   (not just an OAuth login) — that's what goes in the connection string.
5. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) so Vercel's
   servers can reach your cluster. Since this is a free personal cluster secured by
   username/password, this is fine for a personal project.

## 2. Set up your two environment variables

```bash
npm install
cp .env.local.example .env.local
```

Open `.env.local` and fill in **both** values:

- `MONGODB_URI` — your real connection string from step 1
- `JWT_SECRET` — any long random string, used to sign login sessions. Generate one with:
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```

## 3. Run it locally

```bash
npm run dev
```

Open http://localhost:3000 — you'll be redirected to `/login`. Click **Create an account**
to sign up (this is where the second person also signs up, with their own email). Each
account only ever sees its own salary, expenses and investments — the two of you can use
the same deployed app side by side without seeing each other's numbers.

Once logged in, try adding a salary entry, a fixed expense, and an investment for the
current month.

## 3. Deploy

**Frontend + backend together, on Vercel** (recommended — Next.js API routes act as your backend,
so you don't need Render at all):

1. Push this project to a GitHub repo.
2. Go to [vercel.com](https://akash-sharma-9804.github.io) → **New Project** → import the repo.
3. In the project's **Environment Variables**, add both:
   - `MONGODB_URI` = your connection string from step 1
   - `JWT_SECRET` = the random string you generated in step 2
4. Deploy. Vercel builds and hosts both the UI and the `/api/*` routes.

That's it — one deployment, no separate backend needed. (If you'd still rather split
frontend/backend, you could move the `/app/api` routes into a small Express app and host
that on Render instead, pointing the frontend's fetch calls at the Render URL — but for a
personal project, the single Vercel deployment above is simpler to maintain.)

## How the numbers are calculated

- **Saved this month** = salary − fixed expenses − variable expenses − investments
- **Avg. monthly savings** = average of "saved this month" across your last 6 recorded months
  (or fewer, if you haven't tracked that long yet)
- **6/12-month projection** = avg. monthly savings × 6 or × 12
- **Months to reach a goal** = goal amount ÷ avg. monthly savings, rounded up

## Project structure

```
app/
  api/auth/signup/route.js     POST — create account, hash password, log in
  api/auth/login/route.js      POST — verify credentials, log in
  api/auth/logout/route.js     POST — clear the session cookie
  api/auth/me/route.js         GET — who's currently logged in
  api/salary/route.js          GET + POST (upsert) monthly salary, scoped to the logged-in user
  api/expenses/route.js        GET + POST fixed/variable expenses, scoped to the logged-in user
  api/expenses/[id]/route.js   DELETE an expense (only if it's yours)
  api/investments/route.js     GET + POST investments, scoped to the logged-in user
  api/investments/[id]/route.js  DELETE an investment (only if it's yours)
  api/summary/route.js         Computes totals, savings, history, projections — per user
  login/page.js, signup/page.js
  layout.js, page.js, globals.css
components/                    Dashboard UI (all client components)
models/                        Mongoose schemas: User, Salary, Expense, Investment
lib/mongodb.js                 Cached DB connection
lib/auth.js                    Sign/verify session tokens
lib/getUser.js                 Reads the logged-in user inside API routes
lib/authConstants.js           Shared cookie name (kept separate so Edge middleware stays light)
lib/format.js                  ₹ formatting + month helpers
middleware.js                  Redirects logged-out visitors to /login
```

## Notes

- All amounts are stored in MongoDB per calendar month (`YYYY-MM`), so switching months
  with the arrows at the top shows that month's own entries and totals.
- Salary is one entry per month (adding again for the same month overwrites it); expenses
  and investments can have any number of entries per month.
- **Two people, one deployment, separate data:** each person signs up with their own email
  at `/signup`. Every entry is tagged with the account that created it, and every API route
  only ever reads or writes that account's own data — so you and a second person can both
  use the same live app URL without seeing each other's numbers.
- Passwords are hashed with bcrypt before being stored — the plain password is never saved.
- Sessions are a signed cookie (JWT) valid for 30 days; logging out clears it immediately.
