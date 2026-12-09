import styles from './forms.module.css';

const CONTROL_MODIFIERS = {
  textarea: styles.textarea,
};

export default function FormField({ id, label, hint, as = 'input', fullWidth = false, children, ...controlProps }) {
  const Control = as;
  const hintId = hint ? `${id}-hint` : undefined;
  const controlClass = `${styles.control} ${CONTROL_MODIFIERS[as] ?? ''}`.trim();

  return (
    <div className={`${styles.field} ${fullWidth ? styles.fullWidth : ''}`}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <Control id={id} className={controlClass} aria-describedby={hintId} {...controlProps}>
        {children}
      </Control>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  );
}
