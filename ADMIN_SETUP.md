# Admin Authentication Setup

This project uses Supabase for authentication. Follow these steps to set up the admin panel.

## 1. Database Setup

Run the SQL in `schema.sql` in your Supabase SQL editor to create the required tables:

```sql
-- Run the entire schema.sql file in Supabase SQL Editor
```

This will create:
- `author_profile` table
- `books` table
- `enquiries` table
- `admin_users` table (with RLS policies)

## 2. Environment Variables

Make sure your `.env.local` file has the following Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

You can find these in your Supabase project settings under **API**.

## 3. Create Admin User

Since this is a personal book site, the admin user must be created manually through Supabase. There is no self-registration option.

### Create Admin User via Supabase Dashboard

1. Go to your Supabase project dashboard
2. Navigate to **Authentication** → **Users**
3. Click **"Add user"** → **"Create new user"**
4. Enter email and password
5. After creating the user, note the user's UUID

### Add User to admin_users Table

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Run the following SQL (replace with your actual values):

```sql
INSERT INTO admin_users (user_id, email, full_name, role)
VALUES (
  'your-user-uuid-from-authentication',
  'admin@example.com',
  'Your Name',
  'admin'
);
```

You can find the user's UUID in the Authentication → Users section of your Supabase dashboard.

## 4. Login

1. Go to `http://localhost:3000/login`
2. Enter your email and password
3. You'll be redirected to the admin dashboard

## How It Works

### Authentication Flow

1. **Protected Routes**: All `/admin/*` routes are protected
2. **Layout Check**: The admin layout checks if the user is authenticated and in the `admin_users` table
3. **Redirect**: If not authenticated, redirects to `/login`
4. **Session**: Uses Supabase's SSR session management with cookies

### Authorization

- Users must be authenticated via Supabase Auth
- Users must have a corresponding record in the `admin_users` table
- Only users in `admin_users` can access the admin panel

### Row Level Security (RLS)

The `admin_users` table has RLS policies:
- Authenticated users can read all admin_users records
- Users can only read their own admin_users record
- Inserts/Updates are restricted (manage via Supabase dashboard or SQL)

## Security Notes

- No self-registration: Admin users can only be created via Supabase dashboard or SQL
- Consider adding additional security measures like:
  - Rate limiting on login attempts
  - Email verification
  - Two-factor authentication
  - IP whitelisting

## Troubleshooting

### "You are not authorized to access the admin panel"

This means the user is authenticated but not in the `admin_users` table. Check:
1. The user exists in Supabase Auth
2. The user has a record in `admin_users` with matching `user_id`

### Database errors

Make sure you've run the `schema.sql` file in your Supabase SQL editor.

### Build errors

Ensure your environment variables are set correctly and the Supabase packages are installed:

```bash
npm install @supabase/ssr @supabase/supabase-js
```
