import { useMemo } from 'react';
import styles from './ImagePreview.module.css';

interface ImagePreviewProps {
  src?: string;
  blob?: ArrayBuffer;
  mimeType?: string;
  alt: string;
}

export default function ImagePreview({ src, blob, mimeType, alt }: ImagePreviewProps) {
  const objectUrl = useMemo(() => {
    if (!blob) return null;
    const url = URL.createObjectURL(new Blob([blob], { type: mimeType }));
    return url;
  }, [blob, mimeType]);

  const imgSrc = src ?? objectUrl ?? '';

  return (
    <div className={styles.wrapper}>
      <img
        src={imgSrc}
        alt={alt}
        className={styles.image}
        onLoad={() => {
          if (objectUrl) URL.revokeObjectURL(objectUrl);
        }}
      />
    </div>
  );
}
