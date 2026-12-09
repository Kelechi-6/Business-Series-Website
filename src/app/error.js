"use client";

export default function ErrorPage({ reset }) {
  return (
    <main className="not-found-page">
      <span className="eyebrow">A momentary pause</span>
      <h1>
        Something went
        <br />
        <em>off the page.</em>
      </h1>
      <p>Please try again. Your content is safe.</p>
      <button className="button button-dark" onClick={() => reset()}>
        Try again <span aria-hidden="true">↗</span>
      </button>
    </main>
  );
}
