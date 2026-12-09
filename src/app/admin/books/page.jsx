import AdminButton from '../../components/admin/AdminButton';
import BooksTable from '../../components/admin/BooksTable';
import PageIntro from '../../components/admin/PageIntro';
import { createClient } from '../../../../lib/supabase/server';

async function getBooks() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('books')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching books:', error);
    return [];
  }

  return data || [];
}

export default async function AdminBooksPage() {
  const books = await getBooks();

  const formattedBooks = books.map((book) => ({
    id: String(book.id),
    title: book.title,
    subtitle: book.subtitle || '',
    category: book.category || '',
    isbn: book.slug || '',
    publicationDate: book.created_at ? book.created_at.slice(0, 10) : '',
    coverImage: book.cover_image_url || '',
    featured: book.is_featured,
    published: book.is_published,
  }));

  return (
    <>
      <PageIntro
        description="Every title in your catalogue. Filter by status, search, and edit details or visibility."
        actions={<AdminButton href="/admin/books/new">Add New Book</AdminButton>}
      />
      <BooksTable initialBooks={formattedBooks} />
    </>
  );
}
