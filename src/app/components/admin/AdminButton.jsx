import Link from 'next/link';
import styles from './AdminButton.module.css';

export default function AdminButton({ variant = 'primary', href, className = '', children, ...props }) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ');

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
