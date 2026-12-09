'use client';

import { useEffect, useState } from 'react';
import AdminHeader from './AdminHeader';
import AdminSidebar from './AdminSidebar';
import styles from './AdminShell.module.css';

export default function AdminShell({ children, hasUnreadMessages = false, authorProfile = null }) {
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    if (!isNavOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsNavOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isNavOpen]);

  const closeNav = () => setIsNavOpen(false);

  return (
    <div className={styles.shell}>
      <a href="#admin-main" className={styles.skipLink}>
        Skip to content
      </a>

      <AdminSidebar isOpen={isNavOpen} onNavigate={closeNav} />

      {isNavOpen && (
        <button type="button" className={styles.overlay} aria-label="Close navigation menu" onClick={closeNav} />
      )}

      <div className={styles.workspace}>
        <AdminHeader
          isNavOpen={isNavOpen}
          onMenuToggle={() => setIsNavOpen((open) => !open)}
          hasUnreadMessages={hasUnreadMessages}
          authorProfile={authorProfile}
        />
        <main id="admin-main" className={styles.main} tabIndex={-1}>
          <div className={styles.content}>{children}</div>
        </main>
      </div>
    </div>
  );
}
