'use server';

import { createClient } from '../supabase/server';
import { revalidatePath } from 'next/cache';

export async function getEnquiries() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching enquiries:', error);
    return [];
  }

  return data || [];
}

export async function markAsRead(id) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('contact_messages')
    .update({ is_read: true })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error marking enquiry as read:', error);
    return { success: false, error: error.message };
  }

  revalidatePath('/admin/enquiries');

  return { success: true, data };
}

export async function deleteEnquiry(id) {
  const supabase = await createClient();

  const { error } = await supabase
    .from('contact_messages')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting enquiry:', error);
    return { success: false, error: error.message };
  }

  revalidatePath('/admin/enquiries');

  return { success: true };
}
