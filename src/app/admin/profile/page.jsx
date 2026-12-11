import AuthorProfileForm from '../../components/admin/AuthorProfileForm';
import PageIntro from '../../components/admin/PageIntro';
import { createClient } from '../../../../lib/supabase/server';

async function getAuthorProfile() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('author_profile')
    .select('*')
    .single();

  if (error) {
    console.error('Error fetching author profile:', error);
    return null;
  }

  return data;
}

export default async function AdminProfilePage() {
  const profileData = await getAuthorProfile();

  const profile = profileData ? {
    id: profileData.id,
    name: profileData.full_name || '',
    tagline: profileData.tagline || '',
    bio: profileData.biography || '',
    location: profileData.location || '',
    phone: profileData.phone_number || '',
    email: profileData.email || '',
    website: profileData.social_links?.website || '',
    portraitUrl: profileData.profile_image_url || '',
  } : {
    id: null,
    name: '',
    tagline: '',
    bio: '',
    location: '',
    phone: '',
    email: '',
    website: '',
    portraitUrl: '',
  };

  return (
    <>
      <PageIntro description="The author card, biography and contact details that appear across your website." />
      <AuthorProfileForm profile={profile} />
    </>
  );
}
