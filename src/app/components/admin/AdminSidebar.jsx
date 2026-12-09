'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import { Globe, LogOut } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { ADMIN_NAV_ITEMS } from '@/lib/admin/navigation';
import styles from './AdminSidebar.module.css';

export default function AdminSidebar({ isOpen = false, onNavigate }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [adminUser, setAdminUser] = useState(null);

  useEffect(() => {
    const fetchAdminUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('admin_users')
          .select('*')
          .eq('user_id', user.id)
          .single();
        setAdminUser(data);
      }
    };

    fetchAdminUser();
  }, [supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  const displayName = adminUser?.full_name || adminUser?.email || 'Admin';
  const initials = displayName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <aside
      id="admin-sidebar"
      className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}
      aria-label="Admin navigation"
    >
      <div className={styles.brand}>
        <span className={styles.monogram} aria-hidden="true">
          {initials}
        </span>
        <div>
          <p className={styles.brandName}>Author Dashboard</p>
          <p className={styles.brandMeta}>{displayName}</p>
        </div>
      </div>

      <nav aria-label="Primary">
        <ul className={styles.navList}>
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.isActive(pathname);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={onNavigate}
                >
                  <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.footer}>
        <Link href="/" className={styles.footerLink} onClick={onNavigate}>
          <Globe size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>View Website</span>
        </Link>
        <button type="button" className={styles.footerLink} onClick={handleLogout}>
          <LogOut size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
