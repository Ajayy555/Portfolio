# Supabase URL and Keys Guide

## Where to Find Supabase Values

1. Open Supabase dashboard:

```txt
https://supabase.com/dashboard
```

2. Open your project.

3. Go to:

```txt
Project Settings -> API
```

## Which Values to Copy

### 1. Project URL

Copy this value:

```txt
Project URL
```

It looks like:

```txt
https://your-project-id.supabase.co
```

Use it for both:

```env
SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_URL=https://your-project-id.supabase.co
```

### 2. Anon Key

Copy this value:

```txt
Project API keys -> anon public
```

This is the public browser-safe key.

Use it for both:

```env
SUPABASE_ANON_KEY=your-anon-public-key
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Important: choose `anon public`, not `service_role`, for `VITE_SUPABASE_ANON_KEY`.

### 3. Service Role Key

Copy this value:

```txt
Project API keys -> service_role
```

Use it only for backend:

```env
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Never use service role key in:

```txt
VITE_*
frontend code
public GitHub repo
browser
```

## Final .env Example

Create a local `.env` file in the project root:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-public-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

## Common Mistake

Do not paste the label text.

Wrong:

```env
SUPABASE_URL=Project URL https://abc.supabase.co
SUPABASE_URL=Project URL
SUPABASE_URL=https://abc.supabase.co SUPABASE_ANON_KEY=...
```

Correct:

```env
SUPABASE_URL=https://abc.supabase.co
VITE_SUPABASE_URL=https://abc.supabase.co
```

The URL must:

```txt
start with https://
end with .supabase.co
have no spaces
have no label text
```

## After Adding Keys

Run:

```bash
npm run dev
```

Then test:

```txt
http://localhost:4000/api/portfolio
```

If Supabase is connected correctly, the API will return portfolio data from the database instead of local fallback data.
