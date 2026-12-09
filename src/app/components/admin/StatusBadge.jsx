import styles from './StatusBadge.module.css';

const TONE_CLASSES = {
  ink: styles.ink,
  accent: styles.accent,
  muted: styles.muted,
};

export default function StatusBadge({ label, tone = 'muted' }) {
  return (
    <span className={`${styles.badge} ${TONE_CLASSES[tone]}`}>
      <span className={styles.dot} aria-hidden="true" />
      {label}
    </span>
  );
}
