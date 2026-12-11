import { notFound } from 'next/navigation';
import BookForm from '../../../../components/admin/BookForm';
import PageIntro from '../../../../components/admin/PageIntro';
import { createClient } from '../../../../../../lib/supabase/server';

async function getBook(id) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('books')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching book:', error);
    return null;
  }

  return data;
}

export default async function AdminEditBookPage({ params }) {
  const { id } = await params;
  const book = await getBook(id);

  if (!book) notFound();

  const formBook = {
    id: String(book.id),
    title: book.title,
    subtitle: book.subtitle || '',
    isbn: book.slug || '',
    publishedYear: book.created_at ? book.created_at.slice(0, 4) : '',
    synopsis: book.description || '',
    purchaseUrl: book.purchase_url || '',
    coverImage: book.cover_image_url || '',
    isPublished: book.is_published,
    isFeatured: book.is_featured,
  };

  return (
    <>
      <PageIntro description={`Update the details, cover and visibility of ${book.title}.`} />
      <BookForm book={formBook} />
    </>
  );
}
