'use client'

import Link from 'next/link'
import { ArrowUpRight, Instagram, Menu, MoveUpRight } from 'lucide-react'

export function SiteHeader({ author }) {
  const name = author?.full_name || 'The author'
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label={`${name} home`}>
        <span className="wordmark-mark">A.</span><span>{name}</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/books">Books</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
      </nav>
      <Link className="header-cta" href="/books">Explore the collection <ArrowUpRight size={15} /></Link>
      <details className="mobile-nav"><summary aria-label="Open navigation"><Menu size={22} /></summary><nav aria-label="Mobile navigation"><Link href="/books">Books</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav></details>
    </header>
  )
}

export function SiteFooter({ author }) {
  const name = author?.full_name || 'The author'
  return (
    <footer className="site-footer">
      <div className="footer-main"><div><Link href="/" className="footer-wordmark">{name}<span>.</span></Link><p>Thoughtful words for a more considered life.</p></div><div className="footer-links"><Link href="/books">Books</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div><a href={author?.email ? `mailto:${author.email}` : '/contact'} className="footer-note">For notes & enquiries <MoveUpRight size={14} /></a></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {name}. All rights reserved.</span><Link href="/login" className="admin-link">Author access</Link></div>
    </footer>
  )
}

export function BookCard({ book, index = 0 }) {
  const cover = book.cover_image_url || '/images/editorial-still-life.png'
  const price = Number(book.price || 0).toLocaleString(undefined, { style: 'currency', currency: book.currency || 'USD' })
  const hasCustomCover = !!book.cover_image_url

  return (
    <article className="book-card" style={{ '--card-index': index }}>
      <Link className="book-card-image" href={`/books/${book.slug}`}>
        <img
          src={cover}
          alt={hasCustomCover ? `Cover of ${book.title}` : `Editorial still life for ${book.title}`}
          onError={(e) => {
            console.error('Failed to load book cover:', cover);
            console.error('Book data:', book);
            if (hasCustomCover) {
              e.target.src = '/images/editorial-still-life.png';
            }
          }}
        />
        {book.category && <span className="book-category">{book.category}</span>}
      </Link>
      <div className="book-card-copy"><div><h3><Link href={`/books/${book.slug}`}>{book.title}</Link></h3>{book.short_description && <p>{book.short_description}</p>}</div><div className="book-card-meta"><span>{price}</span><Link href={`/books/${book.slug}`} aria-label={`View ${book.title}`}><ArrowUpRight size={17} /></Link></div></div>
    </article>
  )
}
