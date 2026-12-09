import Link from "next/link";

export default function BookNotFound() {
  return (
    <main className="not-found-page">
      <span className="eyebrow">Not on this shelf</span>
      <h1>
        We couldn’t find
        <br />
        <em>that title.</em>
      </h1>
      <p>The book may have moved or the link may be out of date.</p>
      <Link className="button button-dark" href="/books">
        Back to all books <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
