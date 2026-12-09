import styles from './PageIntro.module.css';

export default function PageIntro({ description, actions }) {
  return (
    <div className={styles.intro}>
      <p className={styles.description}>{description}</p>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
