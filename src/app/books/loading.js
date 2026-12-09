export default function BooksLoading() {
  return (
    <main className="page-main">
      <section className="page-hero section-wrap">
        <span className="eyebrow">The bookshop</span>
        <h1>Gathering the<br /><em>collection…</em></h1>
        <p>Loading books from the author’s library.</p>
      </section>
      <section className="catalog section-wrap">
        <div className="book-grid">
          {[1, 2, 3].map((item) => (
            <div className="book-skeleton" key={item} aria-hidden="true">
              <div />
              <span />
              <i />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
