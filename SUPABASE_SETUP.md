# Contact message inbox setup

The contact form stores submissions in Supabase. The private dashboard is available at `/admin`.
Until Supabase is configured, submissions cannot be stored and the dashboard will show setup instructions.

## 1. Create the Supabase project

Create a project at [supabase.com](https://supabase.com/). In **Project Settings → API**, copy the
Project URL and the publishable (or anon) key. These are public client-side values; never put a
`service_role` key in this portfolio.

## 2. Create the messages table and access policies

In the Supabase **SQL Editor**, run [`supabase/messages.sql`](supabase/messages.sql). The policy
allows visitors to submit messages, but only the authenticated account with email
`iamak.182007@gmail.com` can read them. You can safely rerun the SQL if you already
created the old email-specific policy; it replaces that policy.

## 3. Create your admin account

In **Authentication → Users**, add an account for `iamak.182007@gmail.com` and set a password.
Use that email and password to sign in at `https://your-site.example/admin`.

## 4. Allow password reset redirects

In **Authentication → URL Configuration → Redirect URLs**, add
`http://localhost:5173/admin` for local development. Add your deployed portfolio's exact
`/admin` URL as well when you publish it. The admin sign-in page includes a **Forgot password?**
flow that uses this redirect.

## 5. Configure the portfolio

Create a `.env` file in the project root using `.env.example` as a template:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

Restart the local development server after changing `.env`. For a deployed site, add the same
environment variables in the hosting provider's project settings and redeploy.

## Security notes

- Keep Row Level Security enabled on `public.messages`.
- Do not add a `service_role` key to `.env` or frontend code.
- The dashboard relies on Supabase Auth and the email-specific read policy; hiding `/admin` is not
  the security boundary.
