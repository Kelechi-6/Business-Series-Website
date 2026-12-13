import { getAuthor, getBooks } from '../../lib/data';
import { Suspense } from 'react';
import { SiteHeader, SiteFooter } from './components/site-shell';
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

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

  const categories = [
    { name: 'CUSTOMER EXPERIENCE', slug: 'customer-experience' },
    { name: 'REVENUE OPPORTUNITIES', slug: 'revenue-opportunities' },
    { name: 'SALES PERFORMANCE', slug: 'sales-performance' },
    { name: 'BUSINESS OPERATIONS', slug: 'business-operations' },
  ];

  const homepageResources = [
    {
      type: 'INSIGHT',
      title: 'Four questions before you change a business process',
      description: 'A short reflection for turning a business observation into an investigation.',
      linkText: 'Read the insight',
      linkHref: '/insights/four-questions-business-process'
    },
    {
      type: 'FREE RESOURCE',
      title: 'The business reflection worksheet',
      description: 'A free, simple worksheet to record one observation, the evidence you have and what you still need to check.',
      linkText: 'Get the resource',
      linkHref: '/resources/business-reflection-worksheet'
    }
  ];

  return (
    <>
      <SiteHeader author={author} />
      <main>
        <section className="hero-new">
          <div className="hero-new-content section-wrap">
            <div className="hero-new-text">
              <h1>Better questions.<br /><em>Stronger businesses.</em></h1>
              <p className="hero-new-description">Practical playbooks for understanding your customers, evaluating revenue opportunities and deciding what to improve next.</p>
              <div className="hero-new-buttons">
                <Link className="hero-button-primary" href="/books">
                  Find your next playbook <ArrowUpRight size={16} />
                </Link>
                <Link className="hero-button-secondary" href="/about">
                  Meet the author <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
            <div className="hero-new-books">
              {books.length > 0 ? (
                books.slice(0, 2).map((book, index) => (
                  <div key={book.id} className="hero-book-card" style={{ '--index': index }}>
                    <Link href={`/books/${book.slug}`}>
                      <img
                        src={book.cover_image_url || "/images/editorial-still-life.png"}
                        alt={`Cover of ${book.title}`}
                      />
                      <div className="hero-book-title">{book.title.toUpperCase()}</div>
                    </Link>
                  </div>
                ))
              ) : (
                <div className="hero-book-placeholder">
                  <img src="/images/editorial-still-life.png" alt="Placeholder book" />
                  <div className="hero-book-title">THE BUSINESS PLAYBOOK SERIES</div>
                </div>
              )}
            </div>
          </div>
        </section>
        <section className="hero-categories section-wrap">
          {categories.map((category) => (
            <span key={category.slug} className="category-item">
              {category.name}
            </span>
          ))}
        </section>
        <section className="featured-collection section-wrap">
          <div className="featured-header">
            <div>
              <span className="featured-subtitle">THE FEATURED COLLECTION</span>
              <h2>Knowledge you can put to work.</h2>              
            </div>
            <div className="featured-header-right">
              <p>Focused books for real business questions. Choose the challenge you want to understand more clearly.</p>
              <Link href="/books" className="view-all-link">View all playbooks <ArrowUpRight size={14} /></Link>
            </div>
          </div>
          <div className="featured-books-grid">
            {books.length > 0 ? (
              books.map((book, index) => (
                <article key={book.id} className="featured-book-card" style={{ '--index': index }}>
                  <Link href={`/books/${book.slug}`} className="featured-book-link">
                    <div className="featured-book-image">
                      <img
                        src={book.cover_image_url || "/images/editorial-still-life.png"}
                        alt={`Cover of ${book.title}`}
                      />
                    </div>
                    <div className="featured-book-content">
                      <h3>{book.title}</h3>
                      <p className="featured-book-author">By {author?.full_name || 'Timothy Madu'}</p>
                      <p className="featured-book-description">{book.short_description || book.description?.slice(0, 150) + '...'}</p>
                      <span className="featured-book-explore">Explore <ArrowUpRight size={14} /></span>
                    </div>
                  </Link>
                </article>
              ))
            ) : (
              <p className="no-books">No books available yet.</p>
            )}
          </div>
        </section>
        <section className="focus-section section-wrap">
          <div className="focus-header">
            <span className="focus-label">CHOOSE YOUR FOCUS</span>
            <h2>Start with the question in front of you.</h2>
          </div>
          <div className="focus-items">
            <Link href="/books?category=customer-experience" className="focus-item">
              <span className="focus-number">01</span>
              <span className="focus-name">Customer experience</span>
              <ArrowUpRight size={16} />
            </Link>
            <Link href="/books?category=revenue-opportunities" className="focus-item">
              <span className="focus-number">02</span>
              <span className="focus-name">Revenue opportunities</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
        <section className="author-showcase section-wrap">
          <div className="author-showcase-grid">
            <div className="author-visual">
              <img src="/author-banner.png" alt="Author banner with books" />
            </div>
            <div className="author-info">
              <span className="author-section-label">THE AUTHOR BEHIND THE PLAYBOOKS</span>
              <h2>{author?.full_name || 'Timothy Madu'}</h2>
              <p className="author-bio">
                {author?.biography || 'Timothy Madu is a business owner, entrepreneur and author based in Yenagoa, Bayelsa State, Nigeria. He owns KC TIMO AUTOMOBILES. His Business Playbook Series focuses on practical questions about customer experience, revenue opportunities and business improvement.'}
              </p>
              <Link href="/about" className="author-story-link">
                Read the story & philosophy <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </section>
        <section className="approach-section">
          <div className="approach-content section-wrap">
            <div className="approach-header">
              <h1>Clarity before action.<br /><em>Evidence before claims.</em></h1>
              <span className="approach-subtitle">A CONSIDERED APPROACH</span>
            </div>
            <div className="approach-description">
              <p>These playbooks are designed for business leaders who want to move beyond intuition and build their decisions on observation, evidence and structured thinking. Each playbook provides a framework for asking better questions and arriving at clearer conclusions.</p>
            </div>
          </div>
          <div className="approach-steps section-wrap">
            <div className="approach-step">
              <div className="approach-line"></div>
              <span className="approach-number">01 /</span>
              <h3>UNDERSTAND</h3>
              <p>Map the current state before you propose changes. Start with observation, not assumption.</p>
            </div>
            <div className="approach-step">
              <div className="approach-line"></div>
              <span className="approach-number">02 /</span>
              <h3>DECIDE</h3>
              <p>Evaluate your options against evidence. Prioritize what matters most to your business goals.</p>
            </div>
            <div className="approach-step">
              <div className="approach-line"></div>
              <span className="approach-number">03 /</span>
              <h3>LEARN</h3>
              <p>Measure the impact of your decisions. Use what you learn to inform your next cycle of improvement.</p>
            </div>
          </div>
        </section>
        <section className="resources-showcase section-wrap">
          <div className="resources-showcase-header">
            <div>
              <span className="resources-showcase-label">RESOURCES & INSIGHTS</span>
              <h2>Keep the thinking moving.</h2>
            </div>
            <Link href="/resources" className="resources-showcase-link">
              Explore resources <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="resources-showcase-grid">
            {homepageResources.map((resource, index) => (
              <article key={index} className="resource-card">
                <span className="resource-type">{resource.type}</span>
                <h2>{resource.title}</h2>
                <p>{resource.description}</p>
                <a href={resource.linkHref} className="resource-link">
                  {resource.linkText} <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter author={author} />
    </>
  );
}