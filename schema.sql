-- ============================================================================
-- Production-Ready Schema for Personal Book-Selling Website
-- Built with Next.js and Supabase
-- ============================================================================

-- This schema is designed for a single-author website with no public registration.
-- All administrative operations require explicit authorization via the admin_users table.

-- ============================================================================
-- 1. SETUP AND HELPER FUNCTIONS
-- ============================================================================

-- Enable UUID extension (usually enabled by default in Supabase)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Function: Automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function: Check if current user is an authorized admin
-- This function is used in RLS policies to verify admin privileges
-- SECURITY DEFINER ensures it runs with elevated privileges to access admin_users
CREATE OR REPLACE FUNCTION is_admin_user()
RETURNS BOOLEAN AS $$
BEGIN
    -- Only authenticated users can be admins
    IF auth.uid() IS NULL THEN
        RETURN FALSE;
    END IF;

    -- Check if the user exists in admin_users table
    RETURN EXISTS (
        SELECT 1 FROM admin_users
        WHERE user_id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================================
-- 2. ADMIN USERS TABLE
-- ============================================================================

-- This table maps Supabase auth users to admin roles.
-- Admin users must be created manually via Supabase Dashboard or SQL.
-- No self-registration is allowed.

CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'admin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT admin_users_user_id_unique UNIQUE (user_id)
);

-- Index for faster admin lookups
CREATE INDEX IF NOT EXISTS idx_admin_users_user_id ON admin_users(user_id);

-- Trigger: Auto-update updated_at
CREATE TRIGGER update_admin_users_updated_at
    BEFORE UPDATE ON admin_users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- RLS POLICIES: admin_users
-- ============================================================================

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Policy: Authenticated users can read their own admin record
-- This allows the app to display the logged-in admin's info
CREATE POLICY "Users can read own admin record"
    ON admin_users FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

-- IMPORTANT: No INSERT, UPDATE, or DELETE policies for admin_users
-- This ensures admin accounts can only be created/modified via:
-- 1. Supabase Dashboard (Authentication > Users + SQL for admin_users)
-- 2. Direct SQL execution by database administrator
-- This prevents privilege escalation attacks

-- ============================================================================
-- 3. AUTHOR PROFILE TABLE
-- ============================================================================

-- Stores the single author's public-facing information
CREATE TABLE IF NOT EXISTS author_profile (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    tagline VARCHAR(255),
    biography TEXT,
    profile_image_url VARCHAR(500),
    email VARCHAR(255),
    location VARCHAR(255),
    phone_number VARCHAR(50),
    social_links JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Trigger: Auto-update updated_at
CREATE TRIGGER update_author_profile_updated_at
    BEFORE UPDATE ON author_profile
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- RLS POLICIES: author_profile
-- ============================================================================

ALTER TABLE author_profile ENABLE ROW LEVEL SECURITY;

-- Policy: Public can read author profile
-- Visitors should be able to see the author's information
CREATE POLICY "Public can read author profile"
    ON author_profile FOR SELECT
    TO public
    USING (true);

-- Policy: Admins can update author profile
CREATE POLICY "Admins can update author profile"
    ON author_profile FOR UPDATE
    TO authenticated
    USING (is_admin_user())
    WITH CHECK (is_admin_user());

-- Policy: Admins can insert author profile (for initial setup)
CREATE POLICY "Admins can insert author profile"
    ON author_profile FOR INSERT
    TO authenticated
    WITH CHECK (is_admin_user());

-- No DELETE policy - author profile should not be deleted

-- ============================================================================
-- 4. BOOKS TABLE
-- ============================================================================

-- Stores the book catalog with publication and feature flags
CREATE TABLE IF NOT EXISTS books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    subtitle VARCHAR(255),
    description TEXT,
    cover_image_url VARCHAR(500),
    price DECIMAL(10, 2),
    currency VARCHAR(10) DEFAULT 'USD',
    purchase_url VARCHAR(500),
    amazon_url VARCHAR(500),
    is_featured BOOLEAN DEFAULT false,
    is_published BOOLEAN DEFAULT false,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT books_price_nonnegative CHECK (price >= 0 OR price IS NULL)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_books_slug ON books(slug);
CREATE INDEX IF NOT EXISTS idx_books_is_published ON books(is_published);
CREATE INDEX IF NOT EXISTS idx_books_is_featured ON books(is_featured);
CREATE INDEX IF NOT EXISTS idx_books_display_order ON books(display_order);

-- Trigger: Auto-update updated_at
CREATE TRIGGER update_books_updated_at
    BEFORE UPDATE ON books
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- RLS POLICIES: books
-- ============================================================================

ALTER TABLE books ENABLE ROW LEVEL SECURITY;

-- Policy: Public can read published books only
-- Unpublished drafts are not visible to visitors
CREATE POLICY "Public can read published books"
    ON books FOR SELECT
    TO public
    USING (is_published = true);

-- Policy: Admins can read all books (including drafts)
CREATE POLICY "Admins can read all books"
    ON books FOR SELECT
    TO authenticated
    USING (is_admin_user());

-- Policy: Admins can insert books
CREATE POLICY "Admins can insert books"
    ON books FOR INSERT
    TO authenticated
    WITH CHECK (is_admin_user());

-- Policy: Admins can update books
CREATE POLICY "Admins can update books"
    ON books FOR UPDATE
    TO authenticated
    USING (is_admin_user())
    WITH CHECK (is_admin_user());

-- Policy: Admins can delete books
CREATE POLICY "Admins can delete books"
    ON books FOR DELETE
    TO authenticated
    USING (is_admin_user());

-- ============================================================================
-- 5. CONTACT MESSAGES TABLE
-- ============================================================================

-- Stores messages submitted by visitors via the contact form
CREATE TABLE IF NOT EXISTS contact_messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_contact_messages_is_read ON contact_messages(is_read);
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages(created_at DESC);

-- ============================================================================
-- RLS POLICIES: contact_messages
-- ============================================================================

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Policy: Public can insert contact messages
-- Allows visitors to submit the contact form without authentication
CREATE POLICY "Public can insert contact messages"
    ON contact_messages FOR INSERT
    TO public
    WITH CHECK (true);

-- Policy: Admins can read all contact messages
-- Only admins can view visitor messages
CREATE POLICY "Admins can read all contact messages"
    ON contact_messages FOR SELECT
    TO authenticated
    USING (is_admin_user());

-- Policy: Admins can update contact messages (e.g., mark as read)
CREATE POLICY "Admins can update contact messages"
    ON contact_messages FOR UPDATE
    TO authenticated
    USING (is_admin_user())
    WITH CHECK (is_admin_user());

-- Policy: Admins can delete contact messages
CREATE POLICY "Admins can delete contact messages"
    ON contact_messages FOR DELETE
    TO authenticated
    USING (is_admin_user());

-- ============================================================================
-- 6. SITE SETTINGS TABLE
-- ============================================================================

-- Stores global website settings (general, homepage, social, contact, SEO)
-- Uses JSONB for flexible storage of nested settings
CREATE TABLE IF NOT EXISTS site_settings (
    id SERIAL PRIMARY KEY,
    general JSONB DEFAULT '{}'::jsonb,
    homepage JSONB DEFAULT '{}'::jsonb,
    social JSONB DEFAULT '{}'::jsonb,
    contact JSONB DEFAULT '{}'::jsonb,
    seo JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Ensure only one row exists for site settings
CREATE UNIQUE INDEX IF NOT EXISTS idx_site_settings_singleton ON site_settings ((1));

-- Trigger: Auto-update updated_at
CREATE TRIGGER update_site_settings_updated_at
    BEFORE UPDATE ON site_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- RLS POLICIES: site_settings
-- ============================================================================

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Policy: Public can read site settings
-- Visitors need to access site settings for SEO, footer, etc.
CREATE POLICY "Public can read site settings"
    ON site_settings FOR SELECT
    TO public
    USING (true);

-- Policy: Admins can update site settings
CREATE POLICY "Admins can update site settings"
    ON site_settings FOR UPDATE
    TO authenticated
    USING (is_admin_user())
    WITH CHECK (is_admin_user());

-- Policy: Admins can insert site settings (for initial setup)
CREATE POLICY "Admins can insert site settings"
    ON site_settings FOR INSERT
    TO authenticated
    WITH CHECK (is_admin_user());

-- No DELETE policy - site settings should not be deleted

-- ============================================================================
-- 7. STORAGE BUCKET: BOOK COVERS
-- ============================================================================

-- Create public bucket for book cover images
INSERT INTO storage.buckets (id, name, public)
VALUES ('book-covers', 'book-covers', true)
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- STORAGE POLICIES: book-covers
-- ============================================================================

-- Policy: Public can view all book cover images
-- Since the bucket is public, this is mainly for explicit documentation
CREATE POLICY "Public can view book covers"
    ON storage.objects FOR SELECT
    TO public
    USING (bucket_id = 'book-covers');

-- Policy: Admins can upload book covers
CREATE POLICY "Admins can upload book covers"
    ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (
        bucket_id = 'book-covers' AND
        is_admin_user()
    );

-- Policy: Admins can update book covers
CREATE POLICY "Admins can update book covers"
    ON storage.objects FOR UPDATE
    TO authenticated
    USING (
        bucket_id = 'book-covers' AND
        is_admin_user()
    );

-- Policy: Admins can delete book covers
CREATE POLICY "Admins can delete book covers"
    ON storage.objects FOR DELETE
    TO authenticated
    USING (
        bucket_id = 'book-covers' AND
        is_admin_user()
    );

-- ============================================================================
-- 8. STORAGE BUCKET: PROFILE IMAGES
-- ============================================================================

-- Create public bucket for author profile images
INSERT INTO storage.buckets (id, name, public)
VALUES ('profile-img', 'profile-img', true)
ON CONFLICT (id) DO NOTHING;

-- ============================================================================
-- STORAGE POLICIES: profile-img
-- ============================================================================

-- Policy: Public can view all profile images
CREATE POLICY "Public can view profile images"
    ON storage.objects FOR SELECT
    TO public
    USING (bucket_id = 'profile-img');

-- Policy: Admins can upload profile images
CREATE POLICY "Admins can upload profile images"
    ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (
        bucket_id = 'profile-img' AND
        is_admin_user()
    );

-- Policy: Admins can update profile images
CREATE POLICY "Admins can update profile images"
    ON storage.objects FOR UPDATE
    TO authenticated
    USING (
        bucket_id = 'profile-img' AND
        is_admin_user()
    );

-- Policy: Admins can delete profile images
CREATE POLICY "Admins can delete profile images"
    ON storage.objects FOR DELETE
    TO authenticated
    USING (
        bucket_id = 'profile-img' AND
        is_admin_user()
    );

-- ============================================================================
-- 9. MIGRATION: ADD LOCATION AND PHONE NUMBER TO AUTHOR_PROFILE
-- ============================================================================

-- Add location column to author_profile table (if it doesn't exist)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'author_profile' AND column_name = 'location'
    ) THEN
        ALTER TABLE author_profile ADD COLUMN location VARCHAR(255);
    END IF;
END $$;

-- Add phone_number column to author_profile table (if it doesn't exist)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'author_profile' AND column_name = 'phone_number'
    ) THEN
        ALTER TABLE author_profile ADD COLUMN phone_number VARCHAR(50);
    END IF;
END $$;

-- ============================================================================
-- END OF SCHEMA
-- ============================================================================
