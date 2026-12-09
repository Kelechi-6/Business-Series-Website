import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <span className="eyebrow">Page not found</span>
      <h1>
        This page isn’t
        <br />
        <em>in the book.</em>
      </h1>
      <p>Let’s find another way to the story.</p>
      <Link className="button button-dark" href="/">
        Return home <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
