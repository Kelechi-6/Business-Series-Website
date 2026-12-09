'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, ChevronRight, Menu, Search } from 'lucide-react';
import { ADMIN_ROOT, getAdminRouteInfo } from '@/lib/admin/navigation';
import styles from './AdminHeader.module.css';

export default function AdminHeader({ isNavOpen = false, onMenuToggle, hasUnreadMessages = false, authorProfile = null }) {
  const pathname = usePathname();
  const { title, crumbs } = getAdminRouteInfo(pathname);
  const trail = [ADMIN_ROOT, ...crumbs];

  const authorName = authorProfile?.full_name || 'Author';
  const rawAvatarUrl = authorProfile?.profile_image_url;

  // Validate the URL - use default if invalid or blob URL
  const isValidUrl = rawAvatarUrl &&
    typeof rawAvatarUrl === 'string' &&
    (rawAvatarUrl.startsWith('http://') || rawAvatarUrl.startsWith('https://') || rawAvatarUrl.startsWith('/'));

  const authorAvatar = isValidUrl ? rawAvatarUrl : '/admin/author-portrait.png';

  return (
    <header className={styles.header}>
      <button
        type="button"
        className={styles.menuButton}
        onClick={onMenuToggle}
        aria-controls="admin-sidebar"
        aria-expanded={isNavOpen}
        aria-label={isNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
      >
        <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
      </button>

      <div className={styles.titleGroup}>
        <nav aria-label="Breadcrumb">
          <ol className={styles.breadcrumbs}>
            {trail.map((crumb) => (
              <li key={crumb.href} className={styles.crumb}>
                <Link href={crumb.href}>{crumb.label}</Link>
                <ChevronRight size={14} aria-hidden="true" />
              </li>
            ))}
            <li className={styles.crumb} aria-current="page">
              {title}
            </li>
          </ol>
        </nav>
        <h1 className={styles.title}>{title}</h1>
      </div>

      <div className={styles.actions}>
        <div className={styles.search} role="search">
          <Search size={17} strokeWidth={1.75} aria-hidden="true" />
          <input
            id="admin-search"
            type="search"
            placeholder="Search books, messages..."
            aria-label="Search books and messages"
            className={styles.searchInput}
          />
        </div>

        <button
          type="button"
          className={styles.iconButton}
          aria-label={hasUnreadMessages ? 'Notifications, unread messages' : 'Notifications'}
        >
          <Bell size={19} strokeWidth={1.75} aria-hidden="true" />
          {hasUnreadMessages && <span className={styles.notificationDot} aria-hidden="true" />}
        </button>

        <div className={styles.profile}>
          <Image
            src={authorAvatar}
            alt=""
            width={38}
            height={38}
            className={styles.avatar}
          />
          <div className={styles.profileText}>
            <p className={styles.profileName}>{authorName}</p>
            <p className={styles.profileRole}>Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
