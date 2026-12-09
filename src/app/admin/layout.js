import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Inter, Newsreader } from "next/font/google";
import AdminShell from "../components/admin/AdminShell";
import { createClient } from "../../../lib/supabase/server";
import styles from "../admin/admin.module.css";

const headingFont = Newsreader({
  subsets: ["latin"],
  variable: "--font-admin-heading",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-admin-body",
  display: "swap",
});

export const metadata = {
  title: "Author Dashboard",
  description: "Manage books, author profile, messages and website settings.",
  robots: { index: false, follow: false },
};

function isUnread(message) {
  return !message.is_read;
}

async function checkAuth() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

  // Check if user is in admin_users table
  const { data: adminUser, error: adminError } = await supabase
    .from('admin_users')
    .select('*')
    .eq('user_id', user.id)
    .single();

  if (adminError || !adminUser) {
    return null;
  }

  return { user, adminUser };
}

async function Shell({ children }) {
  const authData = await checkAuth();

  if (!authData) {
    redirect('/login');
  }

  const supabase = await createClient();
  const [messagesResult, profileResult] = await Promise.all([
    supabase.from("contact_messages").select("*").limit(500),
    supabase.from("author_profile").select("*").single(),
  ]);

  const hasUnreadMessages = (messagesResult.data || []).some(isUnread);
  const authorProfile = profileResult.data || null;

  return (
    <AdminShell
      hasUnreadMessages={hasUnreadMessages}
      authorProfile={authorProfile}
    >
      {children}
    </AdminShell>
  );
}

export default function AdminLayout({ children }) {
  return (
    <div className={`${styles.admin} ${headingFont.variable} ${bodyFont.variable}`}>
      <Suspense fallback={<AdminShell>{children}</AdminShell>}>
        <Shell>{children}</Shell>
      </Suspense>
    </div>
  );
}
