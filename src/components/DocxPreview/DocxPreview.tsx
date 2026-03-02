import { useEffect, useRef, useState } from 'react';
import { renderAsync } from 'docx-preview';
import { LoadingState } from '../shared/LoadingState/LoadingState';
import { ErrorState } from '../shared/ErrorState/ErrorState';
import styles from './DocxPreview.module.css';

interface DocxPreviewProps {
  data: ArrayBuffer;
}

export default function DocxPreview({ data }: DocxPreviewProps) {
  const bodyRef  = useRef<HTMLDivElement>(null);
  const styleRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    if (!bodyRef.current || !data) return;
    setLoading(true);
    setError(null);
    renderAsync(data, bodyRef.current, styleRef.current, {
      className: styles.docxContent,
      inWrapper: false,
    })
      .then(() => setLoading(false))
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, [data]);

  if (error) return <ErrorState message={error} />;

  return (
    <div className={styles.wrapper}>
      {loading && <LoadingState />}
      <div ref={styleRef} hidden />
      <div ref={bodyRef} className={styles.body} />
    </div>
  );
}
