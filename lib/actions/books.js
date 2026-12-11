'use server';

import { createClient } from '../supabase/server';
import { revalidatePath } from 'next/cache';
import { generateSlug } from '../utils';
import { createNotification, NOTIFICATION_TYPES } from './notifications';

export async function uploadBookCover(file, bookId) {
  const supabase = await createClient();

  if (!file) {
    console.error('No file provided for upload');
    return { success: false, error: 'No file provided' };
  }

  console.log('Uploading file:', file.name, 'Size:', file.size, 'Type:', file.type);

  const fileExt = file.name.split('.').pop();
  // Use crypto.randomUUID instead of Date.now() to avoid prerendering issues
  const randomId = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2);
  const fileName = `${bookId}-${randomId}.${fileExt}`;
  const filePath = `${fileName}`;

  console.log('Uploading to path:', filePath);

  const { data, error } = await supabase.storage
    .from('book-covers')
    .upload(filePath, file, {
      upsert: true,
    });

  if (error) {
    console.error('Error uploading file:', error);
    return { success: false, error: error.message };
  }

  console.log('Upload successful, data:', data);

  const { data: { publicUrl } } = supabase.storage
    .from('book-covers')
    .getPublicUrl(filePath);

  console.log('Public URL:', publicUrl);

  return { success: true, url: publicUrl };
}

export async function createBook(formData) {
  const supabase = await createClient();

  const title = formData.get('title');
  const isbn = formData.get('isbn');
  const coverFile = formData.get('coverFile');

  console.log('createBook - coverFile:', coverFile, 'size:', coverFile?.size);

  // Generate slug from title, use ISBN as fallback if provided
  const slug = isbn && isbn.trim() ? isbn.trim() : generateSlug(title);

  let coverImageUrl = null;

  // First, create the book without the cover to get an ID
  const bookData = {
    title: title,
    subtitle: formData.get('subtitle') || null,
    slug: slug,
    description: formData.get('synopsis') || null,
    purchase_url: formData.get('purchaseUrl') || null,
    cover_image_url: null,
    is_published: formData.get('isPublished') === 'true',
    is_featured: formData.get('isFeatured') === 'true',
  };

  const { data: book, error: createError } = await supabase
    .from('books')
    .insert(bookData)
    .select()
    .single();

  if (createError) {
    console.error('Error creating book:', createError);
    return { success: false, error: createError.message };
  }

  console.log('Book created with ID:', book.id);

  // If there's a cover file, upload it and update the book
  if (coverFile && coverFile.size > 0) {
    console.log('Uploading cover file...');
    const uploadResult = await uploadBookCover(coverFile, book.id);

    if (uploadResult.success) {
      coverImageUrl = uploadResult.url;
      console.log('Cover uploaded successfully, URL:', coverImageUrl);

      // Update the book with the cover image URL
      const { data: updatedBook, error: updateError } = await supabase
        .from('books')
        .update({ cover_image_url: coverImageUrl })
        .eq('id', book.id)
        .select()
        .single();

      if (updateError) {
        console.error('Error updating book with cover URL:', updateError);
        return { success: false, error: updateError.message };
      }

      console.log('Book updated with cover URL in database:', updatedBook.cover_image_url);

      revalidatePath('/admin/books');
      revalidatePath('/');

      // Create notification for new book
      await createNotification({
        title: 'New Book Added',
        message: `Book "${title}" has been added to your catalogue`,
        type: NOTIFICATION_TYPES.BOOK,
        link: '/admin/books',
      });

      return { success: true, data: updatedBook };
    } else {
      console.error('Upload failed:', uploadResult.error);
      // Book was created but upload failed - return success but warn about upload
      return { success: true, data: book, warning: 'Book created but cover upload failed: ' + uploadResult.error };
    }
  }

  revalidatePath('/admin/books');
  revalidatePath('/');

  // Create notification for new book (if no cover was uploaded)
  await createNotification({
    title: 'New Book Added',
    message: `Book "${title}" has been added to your catalogue`,
    type: NOTIFICATION_TYPES.BOOK,
    link: '/admin/books',
  });

  return { success: true, data: book };
}

export async function updateBook(id, formData) {
  const supabase = await createClient();

  const title = formData.get('title');
  const isbn = formData.get('isbn');
  const coverFile = formData.get('coverFile');

  console.log('updateBook - coverFile:', coverFile, 'size:', coverFile?.size);

  // Generate slug from title, use ISBN as fallback if provided
  const slug = isbn && isbn.trim() ? isbn.trim() : generateSlug(title);

  let coverImageUrl = formData.get('coverImage') || null;
  console.log('Existing cover URL:', coverImageUrl);

  // If there's a new cover file, upload it
  if (coverFile && coverFile.size > 0) {
    console.log('Uploading new cover file...');
    const uploadResult = await uploadBookCover(coverFile, id);

    if (uploadResult.success) {
      coverImageUrl = uploadResult.url;
      console.log('New cover uploaded, URL:', coverImageUrl);
    } else {
      console.error('Upload failed:', uploadResult.error);
      return { success: false, error: uploadResult.error };
    }
  }

  const bookData = {
    title: title,
    subtitle: formData.get('subtitle') || null,
    slug: slug,
    description: formData.get('synopsis') || null,
    purchase_url: formData.get('purchaseUrl') || null,
    cover_image_url: coverImageUrl,
    is_published: formData.get('isPublished') === 'true',
    is_featured: formData.get('isFeatured') === 'true',
  };

  console.log('Updating book with cover_image_url:', coverImageUrl);

  const { data, error } = await supabase
    .from('books')
    .update(bookData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating book:', error);
    return { success: false, error: error.message };
  }

  console.log('Book updated successfully, cover_image_url in DB:', data.cover_image_url);

  revalidatePath('/admin/books');
  revalidatePath('/admin/books/[id]/edit');
  revalidatePath('/');

  // Create notification for book update
  await createNotification({
    title: 'Book Updated',
    message: `Book "${title}" has been updated`,
    type: NOTIFICATION_TYPES.BOOK,
    link: `/admin/books/${id}/edit`,
  });

  return { success: true, data };
}

export async function deleteBook(id) {
  const supabase = await createClient();

  const { error } = await supabase
    .from('books')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting book:', error);
    return { success: false, error: error.message };
  }

  revalidatePath('/admin/books');
  revalidatePath('/');

  return { success: true };
}
