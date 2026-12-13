import { ArrowUpRight } from 'lucide-react';
import { getAuthor, getBookBySlug } from '../../../../lib/data';
import { SiteFooter, SiteHeader } from '../../components/site-shell';
import Link from 'next/link';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);

  if (!book) {
    return {
      title: 'Book Not Found',
    };
  }

  return {
    title: book.title,
    description: book.description || book.short_description,
  };
}

export default async function BookDetailPage({ params }) {
  const { slug } = await params;
  const [author, book] = await Promise.all([
    getAuthor(),
    getBookBySlug(slug),
  ]);

  if (!book) {
    return (
      <>
        <SiteHeader author={author} />
        <main className="page-main">
          <section className="section-wrap" style={{ padding: '100px 0', textAlign: 'center' }}>
            <h1>Book not found</h1>
            <p>The book you're looking for doesn't exist.</p>
            <Link href="/books" className="text-link">Return to books</Link>
          </section>
        </main>
        <SiteFooter author={author} />
      </>
    );
  }

  return (
    <>
      <SiteHeader author={author} />
      <main className="page-main">
        <section className="book-detail-new section-wrap">
          <div className="book-detail-new-cover">
            <img
              src={book.cover_image_url || "/images/editorial-still-life.png"}
              alt={`Cover of ${book.title}`}
            />
          </div>
          <div className="book-detail-new-content">
            <span className="book-series">THE BUSINESS PLAYBOOK SERIES / 01</span>
            <h1>{book.title}</h1>
            {book.subtitle && <p className="book-subtitle">{book.subtitle}</p>}
            <p className="book-author">By {author?.full_name || 'Timothy Madu'}</p>
            {book.category && <span className="book-category-tag">{book.category}</span>}
            <div className="book-description">
              <p>{book.description}</p>
            </div>
            <div className="book-meta">
              <div>
                <span>Edition</span>
                <strong>First edition</strong>
              </div>
            </div>
            <div className="book-purchase">
              {book.purchase_url ? (
                <a href={book.purchase_url} target="_blank" rel="noopener noreferrer" className="purchase-button">
                  Purchase Now <ArrowUpRight size={14} />
                </a>
              ) : (
                <p>Purchase links will be added when confirmed.</p>
              )}
            </div>
            <Link href="/books" className="book-series-link">
              See the full series & reading order <ArrowUpRight size={14} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter author={author} />
    </>
  );
}
