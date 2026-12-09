import Image from "next/image";
import styles from "./page.module.css";
import { getAuthor,getBooks } from '../../lib/data';
import { Suspense } from 'react';
import { SiteHeader, SiteFooter } from './components/site-shell';
import Link from "next/link";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

// import { getBooks } from '@/lib/books';

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DataFetchingComponent />
    </Suspense>
  );
}

async function DataFetchingComponent() {
  const [author, books] = await Promise.all([
    getAuthor(),
    getBooks({ featured: true, limit: 4 }),
  ]);

  console.log("Fetched author data:", author);
  console.log("Fetched books:", books);
  console.log("Featured book:", books[0]);
  console.log("Featured book cover_image_url:", books[0]?.cover_image_url);

const name = author ? author.full_name : "Words for a life well lived";
const tagline = author ? author.tagline : "Default tagline";
  const featured = books[0];

  return (
    <>
      <SiteHeader author={author} />
      <main>
        <section className="hero section-wrap">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" /> Independent author · Books & ideas
            </span>
            <h1>
              {tagline || (  // Use the fallback variable

                <>
                  Stories that stay
                  <br />
                  with <em>you.</em>
                </>
              )}
            </h1>
            <p className="hero-intro">
  {author?.biography
    ? author.biography.slice(0, 190) +
      (author.biography.length > 190 ? "…" : "")
    : "A space for thoughtful writing, meaningful stories, and ideas that invite a closer look at the world around us."}
</p>
            <div className="hero-actions">
              <Link className="button button-dark" href="/books">
                Explore the books <ArrowUpRight size={16} />
              </Link>
              <Link className="button button-light" href="/about">
                About the author <ArrowDownRight size={16} />
              </Link>
            </div>
            <div className="hero-footnote">
              <span className="hero-rule" />A considered collection of words & wisdom
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src={featured?.cover_image_url || "/images/editorial-still-life.png"}
                alt={
                  featured?.cover_image_url
                    ? `Cover of ${featured.title}`
                    : "A clothbound book in afternoon light"
                }
              />
            </div>
            {featured && (
              <Link href={`/books/${featured.slug}`} className="featured-caption">
                <span className="caption-label">Featured title</span>
                <span className="caption-title">{featured.title}</span>
                <ArrowUpRight size={16} />
              </Link>
            )}
            <div className="hero-image-note">
              {featured ? (
                <>
                  {featured.title} <span>—</span> Featured title
                </>
              ) : (
                <>
                  A quiet place for good ideas <span>—</span> the reading room
                </>
              )}
            </div>
            {books.length > 0 && (
              <div className="hero-image-index">
                01 / {String(books.length).padStart(2, "0")}
              </div>
            )}
          </div>
          <span className="hero-side-note">Read slowly. Live fully.</span>
        </section>
        {/* Additional sections... */}
      </main>
      <SiteFooter author={author} />
    </>
  );
}