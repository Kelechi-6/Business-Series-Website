export default function BookDetailLoading() {
  return (
    <main className="book-detail section-wrap">
      <div className="book-skeleton-cover" aria-hidden="true" />
      <div className="detail-skeleton" aria-label="Loading book details">
        <span />
        <i />
        <i />
        <i />
      </div>
    </main>
  );
}
