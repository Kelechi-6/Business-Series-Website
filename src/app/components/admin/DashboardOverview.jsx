'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, CircleCheck, FileText, Mail, Settings, Star, UserRound } from 'lucide-react';
import AdminButton from './AdminButton';
import PageIntro from './PageIntro';
import Panel from './Panel';
import StatCard from './StatCard';
import StatusBadge from './StatusBadge';
import { formatDate } from '@/lib/admin/format';
import styles from '../../components/admin/DashboardOverview.module.css';

function timeAgo(iso) {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";

  const minutes = Math.max(0, Math.floor((Date.now() - then) / 60000));
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;

  return new Date(iso).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const ACTIVITY_ICONS = {
  book: BookOpen,
  enquiry: Mail,
  profile: UserRound,
  settings: Settings,
};

export default function DashboardOverview({ stats, activity, recentBooks }) {
  const statCards = [
    {
      label: 'Total Books',
      value: stats.totalBooks,
      description: 'Across published titles and drafts',
      icon: BookOpen,
    },
    {
      label: 'Published',
      value: stats.publishedBooks,
      description: 'Live on your website',
      icon: CircleCheck,
      indicatorPercent: stats.publishedPercent,
    },
    {
      label: 'Drafts',
      value: stats.draftBooks,
      description: 'Not yet visible to readers',
      icon: FileText,
      indicatorPercent: stats.draftPercent,
    },
    {
      label: 'Featured',
      value: stats.featuredBooks,
      description: 'Highlighted on the homepage',
      icon: Star,
      indicatorPercent: stats.featuredPercent,
    },
    {
      label: 'Messages',
      value: stats.totalMessages,
      description: `${stats.unreadMessages} unread ${stats.unreadMessages === 1 ? 'message' : 'messages'}`,
      icon: Mail,
      indicatorPercent: stats.unreadPercent,
    },
  ];

  return (
    <>
      <PageIntro
        description="A snapshot of your catalogue, incoming enquiries and recent publishing activity."
        actions={<AdminButton href="/admin/books/new">Add New Book</AdminButton>}
      />

      <section className={styles.statGrid} aria-label="Summary">
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </section>

      <div className={styles.columns}>
        <Panel title="Recent activity" description="The latest changes across your dashboard.">
          <ul className={styles.list}>
            {activity.map((item) => {
              const Icon = ACTIVITY_ICONS[item.type];
              return (
                <li key={item.id} className={styles.activityItem}>
                  <span className={styles.activityIcon}>
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className={styles.activityText}>
                    <p>{item.message}</p>
                    <p className={styles.muted}>{timeAgo(item.timestamp)}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel
          title="Recently added books"
          description="Newest titles in your catalogue."
          action={<AdminButton variant="ghost" href="/admin/books">View all</AdminButton>}
        >
          <ul className={styles.list}>
            {recentBooks.map((book) => (
              <li key={book.id}>
                <Link href={`/admin/books/${book.id}/edit`} className={styles.bookLink}>
                  <Image
                    src={book.coverImage}
                    alt=""
                    width={44}
                    height={64}
                    className={styles.cover}
                  />
                  <div className={styles.bookText}>
                    <p className={styles.bookTitle}>{book.title}</p>
                    <p className={styles.muted}>
                      {book.category} · Added {formatDate(book.dateAdded)}
                    </p>
                  </div>
                  <StatusBadge
                    label={book.isPublished ? 'Published' : 'Draft'}
                    tone={book.isPublished ? 'ink' : 'muted'}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
