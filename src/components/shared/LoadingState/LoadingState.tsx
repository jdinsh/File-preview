import styles from './LoadingState.module.css';

export function LoadingState() {
  return (
    <div className={styles.container} role="status" aria-label="Loading preview">
      <div className={styles.spinner} />
      <span className={styles.label}>Loading preview…</span>
    </div>
  );
}
