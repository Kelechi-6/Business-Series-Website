'use server';

import { createClient } from '../supabase/server';
import { revalidatePath } from 'next/cache';

// Notification types
export const NOTIFICATION_TYPES = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
  MESSAGE: 'message',
  BOOK: 'book',
};

// Create a notification for all admin users
export async function createNotification({ title, message, type = 'info', link = null }) {
  const supabase = await createClient();

  try {
    // Get all admin users
    const { data: adminUsers, error: adminError } = await supabase
      .from('admin_users')
      .select('user_id');

    if (adminError) {
      console.error('Error fetching admin users:', adminError);
      return { success: false, error: adminError.message };
    }

    if (!adminUsers || adminUsers.length === 0) {
      console.warn('No admin users found');
      return { success: true, message: 'No admin users to notify' };
    }

    // Create notification for each admin user
    const notifications = adminUsers.map((admin) => ({
      user_id: admin.user_id,
      title,
      message,
      type,
      link,
    }));

    const { error: insertError } = await supabase
      .from('notifications')
      .insert(notifications);

    if (insertError) {
      console.error('Error creating notifications:', insertError);
      return { success: false, error: insertError.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Error in createNotification:', error);
    return { success: false, error: error.message };
  }
}

// Get notifications for the current user
export async function getNotifications() {
  const supabase = await createClient();

  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { success: false, error: 'Not authenticated' };
    }

    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      console.error('Error fetching notifications:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data: data || [] };
  } catch (error) {
    console.error('Error in getNotifications:', error);
    return { success: false, error: error.message };
  }
}

// Get unread count for the current user
export async function getUnreadCount() {
  const supabase = await createClient();

  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { success: false, error: 'Not authenticated', count: 0 };
    }

    const { count, error } = await supabase
      .from('notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('is_read', false);

    if (error) {
      console.error('Error fetching unread count:', error);
      return { success: false, error: error.message, count: 0 };
    }

    return { success: true, count: count || 0 };
  } catch (error) {
    console.error('Error in getUnreadCount:', error);
    return { success: false, error: error.message, count: 0 };
  }
}

// Mark a notification as read
export async function markAsRead(notificationId) {
  const supabase = await createClient();

  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { success: false, error: 'Not authenticated' };
    }

    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId)
      .eq('user_id', user.id);

    if (error) {
      console.error('Error marking notification as read:', error);
      return { success: false, error: error.message };
    }

    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    console.error('Error in markAsRead:', error);
    return { success: false, error: error.message };
  }
}

// Mark all notifications as read
export async function markAllAsRead() {
  const supabase = await createClient();

  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { success: false, error: 'Not authenticated' };
    }

    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('user_id', user.id)
      .eq('is_read', false);

    if (error) {
      console.error('Error marking all notifications as read:', error);
      return { success: false, error: error.message };
    }

    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    console.error('Error in markAllAsRead:', error);
    return { success: false, error: error.message };
  }
}

// Delete a notification
export async function deleteNotification(notificationId) {
  const supabase = await createClient();

  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { success: false, error: 'Not authenticated' };
    }

    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('id', notificationId)
      .eq('user_id', user.id);

    if (error) {
      console.error('Error deleting notification:', error);
      return { success: false, error: error.message };
    }

    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    console.error('Error in deleteNotification:', error);
    return { success: false, error: error.message };
  }
}

// Clear all notifications for the current user
export async function clearAllNotifications() {
  const supabase = await createClient();

  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { success: false, error: 'Not authenticated' };
    }

    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('user_id', user.id);

    if (error) {
      console.error('Error clearing notifications:', error);
      return { success: false, error: error.message };
    }

    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    console.error('Error in clearAllNotifications:', error);
    return { success: false, error: error.message };
  }
}
