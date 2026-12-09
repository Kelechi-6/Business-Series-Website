import styles from './StatCard.module.css';

export default function StatCard({ label, value, description, icon: Icon, indicatorPercent }) {
  const hasIndicator = typeof indicatorPercent === 'number';

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span className={styles.icon}>
          <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <h2 className={styles.label}>{label}</h2>
      </div>
      <p className={styles.value}>{value}</p>
      <p className={styles.description}>{description}</p>
      {hasIndicator && (
        <div className={styles.track} aria-hidden="true">
          <span className={styles.fill} style={{ width: `${indicatorPercent}%` }} />
        </div>
      )}
    </article>
  );
}
