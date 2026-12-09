'use client';

import { useState } from 'react';
import AdminButton from './AdminButton';
import FormField from './FormField';
import Panel from './Panel';
import { updateSettings } from '@/lib/actions/settings';
import styles from './forms.module.css';

const SECTIONS = [
  {
    key: 'general',
    title: 'General',
    description: 'Site identity used in the header, footer and browser tab.',
    fields: [
      { name: 'siteName', label: 'Site name' },
      { name: 'siteUrl', label: 'Site URL', type: 'url' },
      { name: 'tagline', label: 'Tagline' },
      { name: 'language', label: 'Language' },
    ],
  },
  {
    key: 'homepage',
    title: 'Homepage',
    description: 'The first thing readers see.',
    fields: [
      { name: 'heroHeading', label: 'Hero heading' },
      { name: 'heroSubheading', label: 'Hero subheading', textarea: true },
      { name: 'featuredQuote', label: 'Featured quote', textarea: true },
      { name: 'ctaLabel', label: 'Button label' },
      { name: 'ctaLink', label: 'Button link' },
    ],
  },
  {
    key: 'social',
    title: 'Social links',
    description: 'Profiles linked from your website footer.',
    fields: [
      { name: 'instagram', label: 'Instagram', type: 'url' },
      { name: 'goodreads', label: 'Goodreads', type: 'url' },
      { name: 'x', label: 'X', type: 'url' },
      { name: 'linkedin', label: 'LinkedIn', type: 'url' },
    ],
  },
  {
    key: 'contact',
    title: 'Contact',
    description: 'Shown on your contact page.',
    fields: [
      { name: 'contactEmail', label: 'Contact email', type: 'email' },
      { name: 'contactPhone', label: 'Contact phone', type: 'tel' },
      { name: 'mailingAddress', label: 'Mailing address', textarea: true },
    ],
  },
  {
    key: 'seo',
    title: 'Search and sharing',
    description: 'How your site appears in search results and link previews.',
    fields: [
      { name: 'metaTitle', label: 'Meta title' },
      { name: 'metaDescription', label: 'Meta description', textarea: true, hint: 'Aim for about 150 characters.' },
      { name: 'keywords', label: 'Keywords', hint: 'Comma-separated.' },
    ],
  },
];

export default function WebsiteSettingsForm({ settings }) {
  const [values, setValues] = useState(settings);
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (sectionKey, fieldName) => (event) => {
    const { value } = event.target;
    setValues((current) => ({
      ...current,
      [sectionKey]: { ...current[sectionKey], [fieldName]: value },
    }));
    setStatusMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');

    const formData = new FormData();

    // Flatten the nested settings structure into form data
    Object.keys(values).forEach((sectionKey) => {
      const section = values[sectionKey] || {};
      Object.keys(section).forEach((fieldName) => {
        formData.append(fieldName, section[fieldName] || '');
      });
    });

    const result = await updateSettings(formData);
    setIsSubmitting(false);

    if (result.success) {
      setStatusMessage('Settings saved successfully!');
    } else {
      setStatusMessage(`Error: ${result.error}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className={styles.grid}>
        {SECTIONS.map((section) => (
          <Panel key={section.key} title={section.title} description={section.description}>
            <div className={`${styles.grid} ${styles.twoColumn}`}>
              {section.fields.map((field) => {
                const id = `settings-${section.key}-${field.name}`;
                return (
                  <FormField
                    key={id}
                    id={id}
                    as={field.textarea ? 'textarea' : 'input'}
                    type={field.type}
                    label={field.label}
                    hint={field.hint}
                    rows={field.textarea ? 4 : undefined}
                    fullWidth={field.textarea}
                    value={values[section.key][field.name]}
                    onChange={updateField(section.key, field.name)}
                  />
                );
              })}
            </div>
          </Panel>
        ))}

        <div className={styles.formFooter}>
          <p className={styles.status} role="status" aria-live="polite">
            {statusMessage}
          </p>
          <div className={styles.buttonRow}>
            <AdminButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Settings'}
            </AdminButton>
          </div>
        </div>
      </div>
    </form>
  );
}
