# Database Schema Documentation

## Overview

This is a production-ready database schema for a personal book-selling website built with Next.js and Supabase. The schema is designed for a single-author website with strict security controls.

**Key Security Features:**
- No public registration system
- Row Level Security (RLS) enabled on all tables
- Admin-only access to sensitive operations
- Public visitors can only read published content
- Contact messages are private to admins only

---

## Table Descriptions

### 1. `admin_users`

Maps Supabase auth users to administrative roles. This table is the authorization gatekeeper for all admin operations.

**Columns:**
- `id` (UUID, Primary Key) - Unique identifier for the admin record
- `user_id` (UUID, Foreign Key) - References `auth.users.id`
- `email` (VARCHAR) - Admin's email address
- `role` (VARCHAR) - Role designation (default: 'admin')
- `created_at` (TIMESTAMP) - Record creation time
- `updated_at` (TIMESTAMP) - Last update time

**Security Notes:**
- No INSERT, UPDATE, or DELETE policies exist for this table
- Admin accounts must be created manually via Supabase Dashboard or SQL
- This prevents unauthorized privilege escalation

---

### 2. `author_profile`

Stores the single author's public-facing information displayed on the website.

**Columns:**
- `id` (SERIAL, Primary Key) - Unique identifier
- `full_name` (VARCHAR) - Author's full name
- `tagline` (VARCHAR) - Short author tagline or motto
- `biography` (TEXT) - Detailed author biography
- `profile_image_url` (VARCHAR) - URL to author's profile photo
- `email` (VARCHAR) - Contact email (publicly visible)
- `social_links` (JSONB) - Social media links in JSON format
- `created_at` (TIMESTAMP) - Record creation time
- `updated_at` (TIMESTAMP) - Last update time

**Access Rules:**
- Public: READ
- Admin: READ, UPDATE, INSERT

---

### 3. `books`

Stores the book catalog with publication status and feature flags.

**Columns:**
- `id` (SERIAL, Primary Key) - Unique identifier
- `title` (VARCHAR) - Book title (required)
- `slug` (VARCHAR) - URL-friendly identifier (unique, required)
- `subtitle` (VARCHAR) - Book subtitle
- `description` (TEXT) - Full book description
- `cover_image_url` (VARCHAR) - URL to book cover image
- `price` (DECIMAL) - Book price (nullable)
- `currency` (VARCHAR) - Currency code (default: 'USD')
- `purchase_url` (VARCHAR) - URL to purchase the book
- `amazon_url` (VARCHAR) - Amazon product URL (if applicable)
- `is_featured` (BOOLEAN) - Whether book is featured on homepage
- `is_published` (BOOLEAN) - Whether book is publicly visible
- `display_order` (INTEGER) - Sort order for display
- `created_at` (TIMESTAMP) - Record creation time
- `updated_at` (TIMESTAMP) - Last update time

**Access Rules:**
- Public: READ (only `is_published = true`)
- Admin: READ, INSERT, UPDATE, DELETE (all records)

---

### 4. `contact_messages`

Stores messages submitted by visitors via the contact form.

**Columns:**
- `id` (SERIAL, Primary Key) - Unique identifier
- `name` (VARCHAR) - Sender's name
- `email` (VARCHAR) - Sender's email
- `subject` (VARCHAR) - Message subject
- `message` (TEXT) - Message content
- `is_read` (BOOLEAN) - Whether admin has read the message
- `created_at` (TIMESTAMP) - Message submission time

**Access Rules:**
- Public: INSERT (submit messages only)
- Admin: READ, UPDATE, DELETE (all messages)

---

## Storage Bucket: `book-covers`

A public Supabase Storage bucket for storing book cover images.

**Access Rules:**
- Public: READ (view images)
- Admin: INSERT, UPDATE, DELETE (manage images)

---

## Creating the First Admin Account

Since there is no public registration, you must create the admin account manually.

### Step 1: Create Auth User via Supabase Dashboard

1. Go to your Supabase project dashboard
2. Navigate to **Authentication** → **Users**
3. Click **"Add user"** → **"Create new user"**
4. Enter:
   - Email: `your-email@example.com`
   - Password: `your-secure-password`
5. Click **"Create user"**
6. Note the user's UUID from the user list (click on the user to see details)

### Step 2: Add User to `admin_users` Table

1. Go to **SQL Editor** in Supabase dashboard
2. Run the following SQL (replace with your actual values):

```sql
INSERT INTO admin_users (user_id, email, role)
VALUES (
  'your-user-uuid-from-step-1',
  'your-email@example.com',
  'admin'
);
```

### Step 3: Verify the Setup

Run this query to confirm the admin user was created:

```sql
SELECT au.*, a.email as auth_email
FROM admin_users au
JOIN auth.users a ON au.user_id = a.id;
```

---

## Testing RLS Policies

You can test the Row Level Security policies using Supabase's SQL Editor.

### Test 1: Public Access to Published Books

Simulate an unauthenticated user:

```sql
-- Set anonymous context
SET ROLE anon;

-- Should succeed (public can read published books)
SELECT title, slug FROM books WHERE is_published = true;

-- Should fail (public cannot read unpublished books)
SELECT title, slug FROM books WHERE is_published = false;
```

### Test 2: Public Access to Contact Messages

```sql
SET ROLE anon;

-- Should fail (public cannot read messages)
SELECT * FROM contact_messages;

-- Should succeed (public can insert messages)
INSERT INTO contact_messages (name, email, subject, message)
VALUES ('Test User', 'test@example.com', 'Test', 'Test message');
```

### Test 3: Admin Access to All Data

First, get a valid JWT token for your admin user via the Supabase Auth API, then:

```sql
-- Replace with your actual JWT token
SET REQUEST_HEADER jwt 'your-jwt-token';

-- Should succeed (admin can read all books)
SELECT * FROM books;

-- Should succeed (admin can read all messages)
SELECT * FROM contact_messages;

-- Should succeed (admin can update books)
UPDATE books SET title = 'Updated Title' WHERE id = 1;
```

---

## Additional Supabase Dashboard Configuration

### 1. Authentication Settings

Go to **Authentication** → **URL Configuration**:

- **Site URL**: Your production URL (e.g., `https://yourdomain.com`)
- **Redirect URLs**: Add:
  - `http://localhost:3000/auth/callback` (development)
  - `https://yourdomain.com/auth/callback` (production)

### 2. Email Templates (Optional)

Customize the email templates in **Authentication** → **Email Templates** if you want to customize the look of password reset emails.

### 3. Storage Configuration

The `book-covers` bucket is created automatically by the schema. Verify:

1. Go to **Storage** → **Buckets**
2. Confirm `book-covers` bucket exists and is public
3. Test uploading an image (requires admin authentication)

---

## Security Best Practices

### 1. Environment Variables

Never commit secrets to git. Use environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-anon-key
# NEVER include service_role_key in frontend code
```

### 2. Service Role Key

The `service_role_key` bypasses RLS. Store it securely and only use it:
- In server-side code (API routes, server components)
- For administrative scripts
- Never in client-side code

### 3. Password Management

- Passwords are stored in `auth.users` by Supabase
- Never store passwords in custom tables
- Use strong passwords for admin accounts
- Enable 2FA if available in your Supabase plan

### 4. Regular Audits

Periodically review:
- Admin users in `admin_users` table
- Auth users with no corresponding `admin_users` record
- Failed login attempts (available in Supabase logs)

---

## Common Tasks

### Add a New Admin User

```sql
-- 1. Create via Supabase Dashboard (Authentication > Users)
-- 2. Then run:
INSERT INTO admin_users (user_id, email, role)
VALUES (
  'new-user-uuid',
  'new-admin@example.com',
  'admin'
);
```

### Remove Admin Access

```sql
DELETE FROM admin_users WHERE user_id = 'user-uuid-to-remove';
-- This does not delete the auth user, just removes admin privileges
```

### Publish a Book

```sql
UPDATE books
SET is_published = true
WHERE id = 1;
```

### Mark Contact Message as Read

```sql
UPDATE contact_messages
SET is_read = true
WHERE id = 1;
```

---

## Troubleshooting

### "You are not authorized to access the admin panel"

This error means:
1. The user is authenticated in Supabase Auth
2. But they don't have a record in `admin_users`

**Solution:** Ensure the user exists in both `auth.users` and `admin_users` tables.

### RLS Policy Conflicts

If you see policy conflict errors:
1. Check that you're not creating duplicate policies
2. Ensure policies don't have overlapping conditions
3. Use `DROP POLICY IF EXISTS` before recreating policies

### Storage Upload Fails

If image uploads fail:
1. Verify the bucket exists and is public
2. Check that the user is in `admin_users`
3. Ensure the JWT token is valid and not expired

---

## Schema Changes

When modifying the schema:
1. Always test in a development environment first
2. Backup production data before running destructive operations
3. Use idempotent SQL (IF NOT EXISTS, ON CONFLICT DO NOTHING)
4. Update this documentation with any changes

---

## Support

For issues with:
- **Supabase**: https://supabase.com/docs
- **SQL errors**: Check Supabase SQL Editor error logs
- **Authentication**: Review Supabase Auth logs in dashboard
