import styles from './UnsupportedState.module.css';

interface UnsupportedStateProps {
  fileName?: string | null;
  message?: string;
}

export function UnsupportedState({ fileName, message }: UnsupportedStateProps) {
  return (
    <div className={styles.container}>
      <span className={styles.icon}>📄</span>
      <p className={styles.message}>
        {message ?? `Preview not available for "${fileName ?? 'this file type'}".`}
      </p>
    </div>
  );
}
