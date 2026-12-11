'use server';

import { createClient } from '../supabase/server';
import { revalidatePath } from 'next/cache';

export async function uploadProfileImage(file, profileId) {
  const supabase = await createClient();

  if (!file) {
    console.error('No file provided for profile image upload');
    return { success: false, error: 'No file provided' };
  }

  console.log('Uploading profile image:', file.name, 'Size:', file.size, 'Type:', file.type);

  const fileExt = file.name.split('.').pop();
  // Use crypto.randomUUID instead of Date.now() to avoid prerendering issues
  const randomId = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2);
  const fileName = `profile-${profileId}-${randomId}.${fileExt}`;
  const filePath = `${fileName}`;

  console.log('Uploading to path:', filePath);

  const { data, error } = await supabase.storage
    .from('profile-img')
    .upload(filePath, file, {
      upsert: true,
    });

  if (error) {
    console.error('Error uploading profile image:', error);
    return { success: false, error: error.message };
  }

  console.log('Profile image upload successful, data:', data);

  const { data: { publicUrl } } = supabase.storage
    .from('profile-img')
    .getPublicUrl(filePath);

  console.log('Public URL:', publicUrl);

  return { success: true, url: publicUrl };
}

export async function updateAuthorProfile(formData) {
  const supabase = await createClient();

  let profileId = formData.get('profileId');
  const portraitFile = formData.get('portraitFile');

  console.log('updateAuthorProfile - portraitFile:', portraitFile, 'size:', portraitFile?.size);

  const profileData = {
    full_name: formData.get('name'),
    tagline: formData.get('tagline'),
    biography: formData.get('bio'),
    email: formData.get('email'),
    location: formData.get('location'),
    phone_number: formData.get('phone'),
    social_links: {
      website: formData.get('website'),
    },
  };

  let profileImageUrl = formData.get('portraitUrl') || null;
  console.log('Existing portrait URL:', profileImageUrl);

  // If there's a new portrait file, upload it
  if (portraitFile && portraitFile.size > 0) {
    console.log('Uploading new portrait file...');

    // If profileId exists, use it; otherwise, we need to create/update first to get ID
    if (!profileId) {
      // Create profile first to get an ID
      const { data: newProfile, error: createError } = await supabase
        .from('author_profile')
        .insert(profileData)
        .select()
        .single();

      if (createError) {
        console.error('Error creating profile:', createError);
        return { success: false, error: createError.message };
      }

      console.log('Profile created with ID:', newProfile.id);
      profileId = newProfile.id;

      // Upload the portrait
      const uploadResult = await uploadProfileImage(portraitFile, profileId);
      if (uploadResult.success) {
        profileImageUrl = uploadResult.url;
        console.log('Portrait uploaded, URL:', profileImageUrl);

        // Update profile with image URL
        const { data: updatedProfile, error: updateError } = await supabase
          .from('author_profile')
          .update({ profile_image_url: profileImageUrl })
          .eq('id', profileId)
          .select()
          .single();

        if (updateError) {
          console.error('Error updating profile with portrait URL:', updateError);
          return { success: false, error: updateError.message };
        }

        console.log('Profile updated with portrait URL:', updatedProfile.profile_image_url);

        revalidatePath('/admin/profile');
        revalidatePath('/');

        return { success: true, data: updatedProfile };
      } else {
        console.error('Upload failed:', uploadResult.error);
        return { success: false, error: uploadResult.error };
      }
    } else {
      // Profile exists, upload new image
      const uploadResult = await uploadProfileImage(portraitFile, profileId);

      if (uploadResult.success) {
        profileImageUrl = uploadResult.url;
        console.log('New portrait uploaded, URL:', profileImageUrl);
      } else {
        console.error('Upload failed:', uploadResult.error);
        return { success: false, error: uploadResult.error };
      }
    }
  }

  // Add the image URL to profile data
  profileData.profile_image_url = profileImageUrl;

  console.log('Updating profile with profile_image_url:', profileImageUrl);

  let result;
  if (profileId) {
    // Update existing profile
    const { data, error } = await supabase
      .from('author_profile')
      .update(profileData)
      .eq('id', profileId)
      .select()
      .single();

    if (error) {
      console.error('Error updating profile:', error);
      return { success: false, error: error.message };
    }

    console.log('Profile updated successfully, profile_image_url in DB:', data.profile_image_url);
    result = { success: true, data };
  } else {
    // Insert new profile
    const { data, error } = await supabase
      .from('author_profile')
      .insert(profileData)
      .select()
      .single();

    if (error) {
      console.error('Error creating profile:', error);
      return { success: false, error: error.message };
    }

    console.log('Profile created successfully, profile_image_url in DB:', data.profile_image_url);
    result = { success: true, data };
  }

  revalidatePath('/admin/profile');
  revalidatePath('/');

  return result;
}
