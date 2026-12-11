'use client';

import { useState } from 'react';
import { updateAuthorProfile } from '@/lib/actions/profile';
import AdminButton from './AdminButton';
import AuthorProfilePreview from './AuthorProfilePreview';
import FormField from './FormField';
import ImageUploadField from './ImageUploadField';
import Panel from './Panel';
import styles from './forms.module.css';

const EMPTY_PROFILE = {
  id: null,
  name: '',
  tagline: '',
  bio: '',
  location: '',
  phone: '',
  email: '',
  website: '',
  portraitUrl: '',
  portraitFile: null,
};

export default function AuthorProfileForm({ profile }) {
  const [values, setValues] = useState(profile || EMPTY_PROFILE);
  const [statusMessage, setStatusMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const updateField = (name) => (event) => {
    setValues((current) => ({ ...current, [name]: event.target.value }));
    setStatusMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setStatusMessage('');

    console.log('Submitting profile form with portraitFile:', values.portraitFile);
    console.log('portraitFile size:', values.portraitFile?.size);
    console.log('portraitFile name:', values.portraitFile?.name);

    const formData = new FormData();
    formData.append('profileId', values.id || '');
    formData.append('name', values.name);
    formData.append('tagline', values.tagline);
    formData.append('bio', values.bio);
    formData.append('location', values.location);
    formData.append('phone', values.phone);
    formData.append('email', values.email);
    formData.append('website', values.website);
    formData.append('portraitUrl', values.portraitUrl || '');
    if (values.portraitFile) {
      formData.append('portraitFile', values.portraitFile);
    }

    const result = await updateAuthorProfile(formData);

    setIsSaving(false);

    if (result.success) {
      setStatusMessage('Profile saved successfully!');
      setTimeout(() => setStatusMessage(''), 3000);
    } else {
      setStatusMessage(`Error: ${result.error}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className={styles.grid}>
        <div className={styles.twoColumn}>
          <Panel title="Author details" description="Used on your about page and in book listings.">
            <div className={styles.grid}>
              <FormField
                id="author-name"
                label="Display name"
                required
                value={values.name}
                onChange={updateField('name')}
              />
              <FormField
                id="author-tagline"
                label="Tagline"
                hint="One line that appears under your name."
                value={values.tagline}
                onChange={updateField('tagline')}
              />
              <FormField
                id="author-bio"
                as="textarea"
                label="Biography"
                rows={7}
                value={values.bio}
                onChange={updateField('bio')}
              />
              <FormField
                id="author-location"
                label="Location"
                value={values.location}
                onChange={updateField('location')}
              />
            </div>
          </Panel>

          <Panel title="Portrait and contact" description="How readers and press can reach you.">
            <div className={styles.grid}>
              <ImageUploadField
                id="author-portrait"
                label="Portrait"
                hint="A square crop works best. At least 600 px on each side."
                alt="Author portrait preview"
                initialUrl={values.portraitUrl}
                shape="portrait"
                onImageChange={({ url, file }) => setValues((current) => ({ ...current, portraitUrl: url, portraitFile: file }))}
              />
              <FormField
                id="author-email"
                type="email"
                label="Contact email"
                autoComplete="email"
                value={values.email}
                onChange={updateField('email')}
              />
              <FormField
                id="author-phone"
                type="tel"
                label="WhatsApp number"
                hint="Enter phone number for WhatsApp contact (e.g., +234 123 456 7890)"
                placeholder="+234 123 456 7890"
                value={values.phone}
                onChange={updateField('phone')}
              />
              <FormField
                id="author-website"
                type="url"
                label="Website"
                placeholder="https://"
                value={values.website}
                onChange={updateField('website')}
              />
            </div>
          </Panel>
        </div>

        <AuthorProfilePreview profile={values} />

        <div className={styles.formFooter}>
          <p className={styles.status} role="status" aria-live="polite">
            {statusMessage}
          </p>
          <div className={styles.buttonRow}>
            <AdminButton type="submit" disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Profile'}
            </AdminButton>
          </div>
        </div>
      </div>
    </form>
  );
}
