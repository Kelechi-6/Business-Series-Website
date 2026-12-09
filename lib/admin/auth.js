import { createClient } from '@/lib/supabase/server';

/**
 * Check if the current user is authenticated and is an admin
 */
export async function getAdminUser() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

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
