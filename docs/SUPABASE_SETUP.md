# Supabase Setup (CareerSync)

This project can use Supabase (Postgres + Auth + RLS) for database-backed challenges and submissions. Local `localStorage` remains as a fallback when Supabase isn’t configured.

## 1) Create a Supabase project
- Go to https://supabase.com/ and create a new project.
- Choose the free plan for demos.

## 2) Apply the schema
- In the Supabase dashboard, open SQL Editor.
- Paste and run the contents of `supabase/schema.sql` from this repo.
  - This creates `public.challenges` and `public.submissions` tables.
  - Demo policies allow open access for fast prototyping (no Auth required).
  - For production, switch to the secure policy section inside the SQL file.

## 3) Get your project keys
- Go to Project Settings → API.
- Copy `Project URL` and `anon` public key.

## 4) Configure env variables
- Create a `.env.local` file at the project root (same level as `package.json`).
- Add:
  
  ```
  VITE_SUPABASE_URL=your-project-url
  VITE_SUPABASE_ANON_KEY=your-anon-key
  ```

> When both variables are present, the app automatically uses Supabase; otherwise, it falls back to localStorage.

## 5) Install the SDK and run the app
- The SDK is already installed (`@supabase/supabase-js`). If not, run:
  
  ```
  npm install @supabase/supabase-js
  ```
  
- Start the dev server:
  
  ```
  npm run dev
  ```

## 6) Verify integration
- Admin → “Manage Challenges”: create/update/delete challenges. With Supabase configured, changes persist to the database.
- Student → “Challenges”: submit a solution. Submissions are written to `public.submissions` and appear in Admin → “Submissions”.

## 7) Optional: seed example data
Paste into SQL Editor:

```sql
insert into public.challenges (title, description, difficulty, skill_id, skill_name, domain, xp_reward, time_estimate, author_email, author_name)
values
('Build a RESTful API', 'Create CRUD endpoints with validation', 'medium', 'se-api', 'REST APIs', 'SE', 150, '2-3h', 'admin@careersync.com', 'Admin User');
```

## 8) Secure policies (recommended for production)
- The demo policies allow public writes. For a secure setup:
  - Create a `public.profiles` table and mark admins.
  - Replace the demo policies with the commented “Secure policies” section inside `supabase/schema.sql`.
  - Wire Supabase Auth (email/password) and use `auth.uid()` for access rules.

## 9) Auth integration (later)
- Current app uses a mock `AuthContext` with local demo accounts.
- To switch to Supabase Auth:
  - Update `AuthContext` to call `supabase.auth.signInWithPassword()` / `signUp()`.
  - Store `user` from Supabase in context; map `is_admin` via `profiles`.
  - Update RLS to enforce `students see their own submissions`, `admins manage challenges`.

## 10) Troubleshooting
- If the app still shows local data, check that `.env.local` is present and the values are correct.
- Policies: Open demo policies allow anonymous writes; secure policies require authentication.
- Use the Supabase Table Editor to confirm rows are inserted/updated.