'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Pencil, Star, Trash2 } from 'lucide-react';
import AdminButton from './AdminButton';
import ConfirmDialog from './ConfirmDialog';
import StatusBadge from './StatusBadge';
import { formatDate } from '@/lib/admin/format';
import { deleteBook } from '@/lib/actions/books';
import styles from './BooksTable.module.css';

const PAGE_SIZE = 5;

const FILTERS = [
  { id: 'all', label: 'All', matches: () => true },
  { id: 'published', label: 'Published', matches: (book) => book.isPublished },
  { id: 'drafts', label: 'Drafts', matches: (book) => !book.isPublished },
  { id: 'featured', label: 'Featured', matches: (book) => book.isFeatured },
];

const matchesQuery = (book, query) => {
  if (!query) return true;
  const haystack = [book.title, book.subtitle, book.author, book.category, book.isbn]
    .join(' ')
    .toLowerCase();
  return haystack.includes(query);
};

export default function BooksTable({ initialBooks }) {
  const [books, setBooks] = useState(initialBooks);
  const [activeFilter, setActiveFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [bookPendingDelete, setBookPendingDelete] = useState(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filter = FILTERS.find((item) => item.id === activeFilter) ?? FILTERS[0];
  const filteredBooks = books.filter((book) => filter.matches(book) && matchesQuery(book, normalizedQuery));

  const pageCount = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const visibleBooks = filteredBooks.slice(pageStart, pageStart + PAGE_SIZE);
  const rangeEnd = pageStart + visibleBooks.length;

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    setPage(1);
  };

  const handleQueryChange = (event) => {
    setQuery(event.target.value);
    setPage(1);
  };

  const confirmDelete = async () => {
    const result = await deleteBook(bookPendingDelete.id);
    if (result.success) {
      setBooks((current) => current.filter((book) => book.id !== bookPendingDelete.id));
      setBookPendingDelete(null);
    } else {
      alert(`Error deleting book: ${result.error}`);
    }
  };

  return (
    <section className={styles.panel} aria-label="Book catalogue">
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label="Filter books by status">
          {FILTERS.map((item) => {
            const count = books.filter(item.matches).length;
            const isActive = item.id === filter.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`${styles.filterButton} ${isActive ? styles.filterActive : ''}`}
                aria-pressed={isActive}
                onClick={() => handleFilterChange(item.id)}
              >
                {item.label}
                <span className={styles.count}>{count}</span>
              </button>
            );
          })}
        </div>

        <input
          type="search"
          className={styles.search}
          placeholder="Search title, author, category or ISBN"
          aria-label="Search books"
          value={query}
          onChange={handleQueryChange}
        />
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table} aria-label="Books">
          <thead>
            <tr>
              <th scope="col">Cover</th>
              <th scope="col">Title</th>
              <th scope="col">Category</th>
              <th scope="col">Status</th>
              <th scope="col">Featured</th>
              <th scope="col">Date added</th>
              <th scope="col" className={styles.actionsHead}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleBooks.length === 0 && (
              <tr>
                <td colSpan={7} className={styles.empty}>
                  No books match these filters.
                </td>
              </tr>
            )}
            {visibleBooks.map((book) => (
              <tr key={book.id}>
                <td>
                  <Image src={book.coverImage} alt="" width={40} height={58} className={styles.cover} />
                </td>
                <td>
                  <p className={styles.bookTitle}>{book.title}</p>
                  <p className={styles.subtitle}>{book.subtitle}</p>
                </td>
                <td>{book.category}</td>
                <td>
                  <StatusBadge
                    label={book.isPublished ? 'Published' : 'Draft'}
                    tone={book.isPublished ? 'ink' : 'muted'}
                  />
                </td>
                <td>
                  {book.isFeatured ? (
                    <span className={styles.featured}>
                      <Star size={15} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
                      Featured
                    </span>
                  ) : (
                    <span className={styles.muted}>Not featured</span>
                  )}
                </td>
                <td className={styles.muted}>{formatDate(book.dateAdded)}</td>
                <td>
                  <div className={styles.rowActions}>
                    <AdminButton
                      variant="ghost"
                      className={styles.iconOnly}
                      href={`/admin/books/${book.id}/edit`}
                      aria-label={`Edit ${book.title}`}
                      title="Edit"
                    >
                      <Pencil size={16} strokeWidth={1.75} aria-hidden="true" />
                    </AdminButton>
                    <AdminButton
                      variant="danger"
                      className={styles.iconOnly}
                      aria-label={`Delete ${book.title}`}
                      title="Delete"
                      onClick={() => setBookPendingDelete(book)}
                    >
                      <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
                    </AdminButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <nav className={styles.pagination} aria-label="Books pagination">
        <p className={styles.muted}>
          {filteredBooks.length === 0
            ? 'Showing 0 books'
            : `Showing ${pageStart + 1}–${rangeEnd} of ${filteredBooks.length}`}
        </p>
        <div className={styles.pageControls}>
          <AdminButton
            variant="secondary"
            className={styles.pageButton}
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
          >
            <ChevronLeft size={16} aria-hidden="true" />
            <span>Previous</span>
          </AdminButton>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              className={`${styles.pageNumber} ${pageNumber === currentPage ? styles.pageNumberActive : ''}`}
              aria-current={pageNumber === currentPage ? 'page' : undefined}
              aria-label={`Page ${pageNumber}`}
              onClick={() => setPage(pageNumber)}
            >
              {pageNumber}
            </button>
          ))}
          <AdminButton
            variant="secondary"
            className={styles.pageButton}
            disabled={currentPage === pageCount}
            onClick={() => setPage(currentPage + 1)}
          >
            <span>Next</span>
            <ChevronRight size={16} aria-hidden="true" />
          </AdminButton>
        </div>
      </nav>

      <ConfirmDialog
        isOpen={Boolean(bookPendingDelete)}
        title="Delete this book?"
        description={
          bookPendingDelete
            ? `"${bookPendingDelete.title}" will be permanently deleted from your catalogue. This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete book"
        onConfirm={confirmDelete}
        onCancel={() => setBookPendingDelete(null)}
      />
    </section>
  );
}
