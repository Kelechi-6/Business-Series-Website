import { getAuthor, getBooks } from '../../../lib/data';
import BookSearch from '../components/book-search';
import { SiteFooter, SiteHeader } from '../components/site-shell';


export const metadata = { title: 'Books', description: 'Browse the books and writing of our author.' };


export default async function BooksPage() {
  const [author, books] = await Promise.all([getAuthor(), getBooks()]);
  return (
    <>
      <SiteHeader author={author} />
      <main className="page-main">
        <section className="page-hero section-wrap">
          <span className="eyebrow">The bookshop</span>
          <h1>A shelf of<br /><em>good company.</em></h1>
          <p>Books for curious minds and considered lives. Find the one that speaks to you.</p>
          <div className="page-hero-count"><span>{String(books.length).padStart(2, '0')}</span> titles in the collection</div>
        </section>
        <section className="catalog section-wrap">
          <BookSearch books={books} />
        </section>
      </main>
      <SiteFooter author={author} />
    </>
  );
}
