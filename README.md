# IMR Movies

A movie management portal for the Internet Movies Rental Company (IMR), built with Next.js and Supabase.
Anyone can browse the movie list. Signed-in **admins** can add, edit and delete movies; **viewers** can only browse.

## Running it locally

1. Install the packages:

   ```bash
   npm install
   ```

2. Copy `.env.example` to a new file called `.env.local` and fill in the two values
   (Supabase → **Project Settings → API Keys**: the Project URL and the Publishable key).
   Never commit `.env.local`.

3. Start the website and open http://localhost:3000:

   ```bash
   npm run dev
   ```

## Setting up the Supabase database

Only one team member needs to do this, once.

1. In the Supabase dashboard, open **SQL Editor**, paste the whole of `supabase/schema.sql` and click **Run**.
   This creates the `movies` and `profiles` tables, the user permissions and five starting movies.
   It is safe to run again.
2. Go to **Authentication → Sign In / Providers → Email** and turn **Confirm email** off,
   so the website's Sign up button logs people in straight away.
3. Create two accounts, either with the website's **Sign up** button or in **Authentication → Users → Add user**
   (tick **Auto Confirm User**): one for an admin and one for a viewer.
4. Back in the SQL Editor, make the first account an admin (change the email to theirs):

   ```sql
   update public.profiles set role = 'admin' where email = 'admin@example.com';
   ```

## How the pieces fit

The browser never talks to the database directly. Pages call the website's own API routes,
and only the API routes talk to Supabase:

| Route | What it does | Who may call it |
| --- | --- | --- |
| `GET /api/movies` | The movie list, sorted by title | Anyone |
| `GET /api/profile` | The logged-in user's role | Logged-in users (sends the access token) |
| `POST /api/movies` | Add a movie (`title`, `actors`, `release_year`); answers 201 | Admins (sends the access token) |
| `PUT /api/movies/[id]` | Replace one movie's details | Admins (sends the access token) |
| `DELETE /api/movies/[id]` | Delete one movie | Admins (sends the access token) |

The add, edit and delete routes answer 401 without a token, 400 if the movie fails the rules in
`schemas/movies.js`, 403 for a viewer and 404 if the movie does not exist.
Admins use them through `components/MovieForm.js` and the Edit and Delete buttons in the movie table.

Logging in and out uses `supabase.auth` in `components/LoginForm.js`.
`components/AuthProvider.js` keeps the session and role in `AuthContext`,
which any client component can read with `useContext(AuthContext)`.

Routes that change movies must read the `Authorization` header (answer 401 without it)
and use `supabaseAs(authHeader)` from `lib/supabase.js`, so the database knows who is asking.

## User roles and permissions

| Who | View movies | Add, edit, delete movies |
| --- | --- | --- |
| Not signed in | Yes | No |
| Viewer | Yes | No |
| Admin | Yes | Yes |

The permissions are enforced by Supabase row level security, not just hidden in the page,
so a viewer cannot change movies even by calling the database directly.
Every new account starts as a viewer, and nobody can make themselves an admin from the website.

## Movie data

| Column | Type | Notes |
| --- | --- | --- |
| `id` | number | Created automatically |
| `title` | text | Required, 1–200 characters |
| `actors` | list of text | For example `["Keanu Reeves", "Laurence Fishburne"]` |
| `release_year` | number | 1888 to 2100 |

## Deploying to Vercel

Add the same two environment variables (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`)
in the Vercel project under **Settings → Environment Variables**, then redeploy.
