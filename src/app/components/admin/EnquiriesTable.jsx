'use client';

import { useState } from 'react';
import { Mail, Trash2 } from 'lucide-react';
import Panel from './Panel';
import StatusBadge from './StatusBadge';
import ConfirmDialog from './ConfirmDialog';
import { formatDateTime, getInitials } from '@/lib/admin/format';
import { markAsRead, deleteEnquiry } from '@/lib/actions/enquiries';
import styles from './EnquiriesTable.module.css';

export default function EnquiriesTable({ initialEnquiries }) {
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [selectedId, setSelectedId] = useState(initialEnquiries[0]?.id ?? null);
  const [enquiryPendingDelete, setEnquiryPendingDelete] = useState(null);

  const selected = enquiries.find((enquiry) => enquiry.id === selectedId) ?? null;

  const selectEnquiry = async (id) => {
    setSelectedId(id);
    const enquiry = enquiries.find((e) => e.id === id);
    if (enquiry && !enquiry.isRead) {
      await markAsRead(id);
      setEnquiries((current) =>
        current.map((enquiry) => (enquiry.id === id ? { ...enquiry, isRead: true } : enquiry)),
      );
    }
  };

  const confirmDelete = async () => {
    const result = await deleteEnquiry(enquiryPendingDelete.id);
    if (result.success) {
      setEnquiries((current) => current.filter((enquiry) => enquiry.id !== enquiryPendingDelete.id));
      setSelectedId(enquiries.find((e) => e.id !== enquiryPendingDelete.id)?.id ?? null);
      setEnquiryPendingDelete(null);
    } else {
      alert(`Error deleting enquiry: ${result.error}`);
    }
  };

  return (
    <div className={styles.layout}>
      <Panel title="Inbox" description={`${enquiries.filter((e) => !e.isRead).length} unread`}>
        <ul className={styles.list} aria-label="Enquiries">
          {enquiries.map((enquiry) => {
            const isSelected = enquiry.id === selectedId;
            return (
              <li key={enquiry.id}>
                <button
                  type="button"
                  className={`${styles.item} ${isSelected ? styles.itemActive : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => selectEnquiry(enquiry.id)}
                >
                  <span className={styles.avatar} aria-hidden="true">
                    {getInitials(enquiry.name)}
                  </span>
                  <span className={styles.itemText}>
                    <span className={styles.itemTop}>
                      <span className={enquiry.isRead ? styles.name : styles.nameUnread}>{enquiry.name}</span>
                      <time className={styles.muted} dateTime={enquiry.receivedAt}>
                        {formatDateTime(enquiry.receivedAt)}
                      </time>
                    </span>
                    <span className={styles.subject}>{enquiry.subject}</span>
                  </span>
                  {!enquiry.isRead && <span className={styles.unreadDot} aria-label="Unread" />}
                </button>
              </li>
            );
          })}
        </ul>
      </Panel>

      <Panel
        title={selected ? selected.subject : 'No message selected'}
        description={selected ? (
          <button
            type="button"
            className={styles.deleteButton}
            onClick={() => setEnquiryPendingDelete(selected)}
            aria-label="Delete this enquiry"
          >
            <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
            Delete
          </button>
        ) : undefined}
      >
        {selected ? (
          <article className={styles.message}>
            <header className={styles.messageHeader}>
              <div>
                <p className={styles.name}>{selected.name}</p>
                <a className={styles.email} href={`mailto:${selected.email}`}>
                  <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                  {selected.email}
                </a>
              </div>
              <StatusBadge label={selected.isRead ? 'Read' : 'Unread'} tone={selected.isRead ? 'muted' : 'ink'} />
            </header>
            <p className={styles.body}>{selected.message}</p>
          </article>
        ) : (
          <p className={styles.muted}>Select an enquiry to read it here.</p>
        )}
      </Panel>

      <ConfirmDialog
        isOpen={Boolean(enquiryPendingDelete)}
        title="Delete this enquiry?"
        description={
          enquiryPendingDelete
            ? `"${enquiryPendingDelete.subject}" from ${enquiryPendingDelete.name} will be permanently deleted. This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete enquiry"
        onConfirm={confirmDelete}
        onCancel={() => setEnquiryPendingDelete(null)}
      />
    </div>
  );
}
