"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { BookCard } from "../components/site-shell";

export default function BookSearch({ books }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All books");
  const categories = useMemo(
    () => [
      "All books",
      ...new Set(books.map((book) => book.category).filter(Boolean)),
    ],
    [books]
  );
  const filtered = useMemo(
    () =>
      books.filter((book) => {
        const searchable = `${book.title} ${book.short_description || ""} ${
          book.category || ""
        }`.toLowerCase();
        return (
          searchable.includes(query.trim().toLowerCase()) &&
          (category === "All books" || book.category === category)
        );
      }),
    [books, query, category]
  );

  return (
    <>
         {" "}
      <div className="book-toolbar">
        <label className="search-field">
          <Search size={18} />
          <span className="sr-only">Search books</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles or topics"
          />
        </label>
             {" "}
        {categories.length > 1 && (
          <label className="filter-field">
            <span className="sr-only">Filter by category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        )}
             {" "}
        <span className="results-count">
          {filtered.length} {filtered.length === 1 ? "book" : "books"}
        </span>
           {" "}
      </div>
         {" "}
      {filtered.length ? (
        <div className="book-grid">
          {filtered.map((book, index) => (
            <BookCard key={book.id} book={book} index={index} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="eyebrow">A quiet shelf</span>
          <h2>
            {books.length
              ? "No books match your search."
              : "The shelves are being arranged."}
          </h2>
          <p>
            {books.length
              ? "Try another title, topic, or category."
              : "New writing will appear here soon. In the meantime, learn more about the author."}
          </p>
          {!books.length && (
            <a className="text-link" href="/about">
              Meet the author <span>↗</span>
            </a>
          )}
        </div>
      )}
       {" "}
    </>
  );
}
