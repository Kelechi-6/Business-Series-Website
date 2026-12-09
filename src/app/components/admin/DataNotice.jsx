import { Info } from 'lucide-react';
import styles from './DataNotice.module.css';

export default function DataNotice({ children }) {
  return (
    <div className={styles.notice} role="note">
      <Info size={18} strokeWidth={1.75} aria-hidden="true" className={styles.icon} />
      <p>{children}</p>
    </div>
  );
}
