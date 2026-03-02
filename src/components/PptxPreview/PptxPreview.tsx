import { useMemo } from 'react';
import styles from './PptxPreview.module.css';
import { UnsupportedState } from '../shared/UnsupportedState/UnsupportedState';

interface PptxPreviewProps {
  url?: string;
  data?: ArrayBuffer;
  fileName?: string;
}

export default function PptxPreview({ url, fileName }: PptxPreviewProps) {
  const googleViewerUrl = useMemo(() => {
    if (!url) return null;
    return `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`;
  }, [url]);

  if (googleViewerUrl) {
    return (
      <div className={styles.wrapper}>
        <iframe
          src={googleViewerUrl}
          className={styles.iframe}
          title={`PPTX Preview: ${fileName ?? 'Presentation'}`}
          allow="fullscreen"
          sandbox="allow-scripts allow-same-origin allow-popups"
        />
      </div>
    );
  }

  return (
    <UnsupportedState
      fileName={fileName}
      message="PPTX preview requires a publicly accessible URL. Download the file to view it locally."
    />
  );
}
