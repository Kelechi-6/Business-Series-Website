'use server';

import { createClient } from '../supabase/server';
import { revalidatePath } from 'next/cache';

export async function getSettings() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .single();

  if (error) {
    // If no settings exist yet, return default empty structure
    if (error.code === 'PGRST116') {
      return {
        general: {},
        homepage: {},
        social: {},
        contact: {},
        seo: {},
      };
    }
    console.error('Error fetching settings:', error);
    return {
      general: {},
      homepage: {},
      social: {},
      contact: {},
      seo: {},
    };
  }

  return data || {
    general: {},
    homepage: {},
    social: {},
    contact: {},
    seo: {},
  };
}

export async function updateSettings(formData) {
  const supabase = await createClient();

  const settingsData = {
    general: {
      siteName: formData.get('siteName') || '',
      siteUrl: formData.get('siteUrl') || '',
      tagline: formData.get('tagline') || '',
      language: formData.get('language') || '',
    },
    homepage: {
      heroHeading: formData.get('heroHeading') || '',
      heroSubheading: formData.get('heroSubheading') || '',
      featuredQuote: formData.get('featuredQuote') || '',
      ctaLabel: formData.get('ctaLabel') || '',
      ctaLink: formData.get('ctaLink') || '',
    },
    social: {
      instagram: formData.get('instagram') || '',
      goodreads: formData.get('goodreads') || '',
      x: formData.get('x') || '',
      linkedin: formData.get('linkedin') || '',
    },
    contact: {
      contactEmail: formData.get('contactEmail') || '',
      contactPhone: formData.get('contactPhone') || '',
      mailingAddress: formData.get('mailingAddress') || '',
    },
    seo: {
      metaTitle: formData.get('metaTitle') || '',
      metaDescription: formData.get('metaDescription') || '',
      keywords: formData.get('keywords') || '',
    },
  };

  // Check if settings already exist
  const { data: existing } = await supabase
    .from('site_settings')
    .select('id')
    .single();

  let result;
  if (existing) {
    // Update existing settings
    result = await supabase
      .from('site_settings')
      .update(settingsData)
      .eq('id', existing.id)
      .select()
      .single();
  } else {
    // Insert new settings
    result = await supabase
      .from('site_settings')
      .insert(settingsData)
      .select()
      .single();
  }

  if (result.error) {
    console.error('Error updating settings:', result.error);
    return { success: false, error: result.error.message };
  }

  revalidatePath('/admin/settings');
  revalidatePath('/');

  return { success: true, data: result.data };
}
