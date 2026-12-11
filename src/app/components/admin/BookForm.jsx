'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminButton from './AdminButton';
import FormField from './FormField';
import ImageUploadField from './ImageUploadField';
import Panel from './Panel';
import { createBook, updateBook } from '@/lib/actions/books';
import styles from './forms.module.css';

const EMPTY_BOOK = {
  title: '',
  subtitle: '',
  isbn: '',
  publishedYear: '',
  synopsis: '',
  purchaseUrl: '',
  coverImage: null,
  coverFile: null,
  isPublished: false,
  isFeatured: false,
};

export default function BookForm({ book }) {
  const router = useRouter();
  const initial = book
    ? { ...EMPTY_BOOK, ...book, coverImage: book.coverImage || book.cover_image_url || null }
    : EMPTY_BOOK;
  const [values, setValues] = useState(initial);
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (name) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setValues((current) => ({ ...current, [name]: value }));
    setStatusMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');

    console.log('Submitting form with coverFile:', values.coverFile);
    console.log('coverFile size:', values.coverFile?.size);
    console.log('coverFile name:', values.coverFile?.name);

    const formData = new FormData();
    formData.append('title', values.title);
    formData.append('subtitle', values.subtitle);
    formData.append('isbn', values.isbn);
    formData.append('synopsis', values.synopsis);
    formData.append('purchaseUrl', values.purchaseUrl || '');
    formData.append('coverImage', values.coverImage || '');
    if (values.coverFile) {
      formData.append('coverFile', values.coverFile);
    }
    formData.append('isPublished', values.isPublished.toString());
    formData.append('isFeatured', values.isFeatured.toString());

    let result;
    if (book) {
      result = await updateBook(book.id, formData);
    } else {
      result = await createBook(formData);
    }

    setIsSubmitting(false);

    if (result.success) {
      setStatusMessage(book ? 'Book updated successfully!' : 'Book created successfully!');
      setTimeout(() => {
        router.push('/admin/books');
      }, 1000);
    } else {
      setStatusMessage(`Error: ${result.error}`);
    }
  };

  const isEditing = Boolean(book);

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className={styles.grid}>
        <div className={styles.twoColumn}>
          <Panel title="Book details" description="Shown on the book page and in your catalogue.">
            <div className={styles.grid}>
              <FormField
                id="book-title"
                label="Title"
                required
                value={values.title}
                onChange={updateField('title')}
                autoComplete="off"
              />
              <FormField
                id="book-subtitle"
                label="Subtitle"
                value={values.subtitle}
                onChange={updateField('subtitle')}
              />
              <FormField
                id="book-year"
                label="Publication year"
                inputMode="numeric"
                maxLength={4}
                value={values.publishedYear}
                onChange={updateField('publishedYear')}
              />
              <FormField
                id="book-isbn"
                label="ISBN"
                hint="Thirteen digits, hyphens optional."
                value={values.isbn}
                onChange={updateField('isbn')}
              />
              <FormField
                id="book-synopsis"
                as="textarea"
                label="Synopsis"
                rows={6}
                value={values.synopsis}
                onChange={updateField('synopsis')}
              />
              <FormField
                id="book-purchase-url"
                type="url"
                label="Purchase URL"
                placeholder="https://"
                value={values.purchaseUrl}
                onChange={updateField('purchaseUrl')}
              />
            </div>
          </Panel>

          <Panel title="Cover and visibility" description="Choose how this book appears on your website.">
            <div className={styles.grid}>
              <ImageUploadField
                id="book-cover"
                label="Cover image"
                hint="JPG or PNG, at least 800 px tall. A 2:3 ratio works best."
                alt={values.title ? `Cover of ${values.title}` : 'Book cover preview'}
                initialUrl={values.coverImage}
                shape="cover"
                onImageChange={({ url, file }) => setValues((current) => ({ ...current, coverImage: url, coverFile: file }))}
              />

              <div>
                <div className={styles.toggleRow}>
                  <div className={styles.toggleText}>
                    <label htmlFor="book-published" className={styles.toggleTitle}>
                      Published
                    </label>
                    <span className={styles.hint}>Visible to readers on your website.</span>
                  </div>
                  <input
                    id="book-published"
                    type="checkbox"
                    role="switch"
                    className={styles.toggle}
                    checked={values.isPublished}
                    onChange={updateField('isPublished')}
                  />
                </div>
                <div className={styles.toggleRow}>
                  <div className={styles.toggleText}>
                    <label htmlFor="book-featured" className={styles.toggleTitle}>
                      Featured
                    </label>
                    <span className={styles.hint}>Highlight on the homepage.</span>
                  </div>
                  <input
                    id="book-featured"
                    type="checkbox"
                    role="switch"
                    className={styles.toggle}
                    checked={values.isFeatured}
                    onChange={updateField('isFeatured')}
                  />
                </div>
              </div>
            </div>
          </Panel>
        </div>

        <div className={styles.formFooter}>
          <p className={styles.status} role="status" aria-live="polite">
            {statusMessage}
          </p>
          <div className={styles.buttonRow}>
            <AdminButton variant="secondary" href="/admin/books" disabled={isSubmitting}>
              Cancel
            </AdminButton>
            <AdminButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : isEditing ? 'Save Changes' : 'Create Book'}
            </AdminButton>
          </div>
        </div>
      </div>
    </form>
  );
}
