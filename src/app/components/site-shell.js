'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Instagram, Menu, MoveUpRight, X } from 'lucide-react'

export function SiteHeader({ author }) {
  const name = author?.full_name || 'The author'
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label={`${name} home`}>
        <span className="wordmark-mark">A.</span><span>{name}</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/books">Books</Link><Link href="/resources">Resources</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
      </nav>
      <Link className="header-cta" href="/books">Explore the collection <ArrowUpRight size={15} /></Link>
      <div className="mobile-nav">
        <button
          className="mobile-menu-button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isMobileMenuOpen}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
        <nav className={`mobile-nav-panel ${isMobileMenuOpen ? 'open' : ''}`} aria-label="Mobile navigation">
          <Link href="/books" onClick={() => setIsMobileMenuOpen(false)}>Books</Link>
          <Link href="/resources" onClick={() => setIsMobileMenuOpen(false)}>Resources</Link>
          <Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
        </nav>
        <div
          className={`mobile-nav-overlay ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      </div>
    </header>
  )
}

export function SiteFooter({ author }) {
  const name = author?.full_name || 'Timothy Madu'
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase()
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            <span className="logo-mark">{initials}</span>
          </Link>
          <h2 className="footer-name">{name}</h2>
          <p className="footer-tagline">THE BUSINESS PLAYBOOK SERIES</p>
          <p className="footer-tagline-desc">Practical Thinking. Better Decisions. Stronger Businesses.</p>
        </div>
        <div className="footer-section">
          <h3 className="footer-heading">EXPLORE</h3>
          <ul className="footer-links">
            <li><Link href="/books">All playbooks</Link></li>
            <li><Link href="/books">Playbook series</Link></li>
            <li><Link href="/resources">Resources & insights</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3 className="footer-heading">CONNECT</h3>
          <ul className="footer-links">
            <li><Link href="/about">About Timothy</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/books">Search the website</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copyright">© {new Date().getFullYear()} {name}. All rights reserved.</span>
        <div className="footer-legal">
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Website terms</Link>
          <Link href="/login" className="author-access">Author access</Link>
        </div>
      </div>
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
