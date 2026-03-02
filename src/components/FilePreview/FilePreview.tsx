import React, { useEffect } from 'react';
import type { FilePreviewProps } from '../../types';
import { useFileData } from '../../hooks/useFileData';
import { useFileType } from '../../hooks/useFileType';
import { LoadingState } from '../shared/LoadingState/LoadingState';
import { ErrorState } from '../shared/ErrorState/ErrorState';
import { UnsupportedState } from '../shared/UnsupportedState/UnsupportedState';
import styles from './FilePreview.module.css';

const PdfPreview   = React.lazy(() => import('../PdfPreview/PdfPreview'));
const ImagePreview = React.lazy(() => import('../ImagePreview/ImagePreview'));
const DocxPreview  = React.lazy(() => import('../DocxPreview/DocxPreview'));
const XlsxPreview  = React.lazy(() => import('../XlsxPreview/XlsxPreview'));
const PptxPreview  = React.lazy(() => import('../PptxPreview/PptxPreview'));
const CodePreview  = React.lazy(() => import('../CodePreview/CodePreview'));

export function FilePreview({
  source,
  mimeType,
  maxHeight = '80vh',
  codeTheme = 'light',
  onError,
  onFileTypeDetected,
  className,
}: FilePreviewProps) {
  const fileData = useFileData(source);

  const fileName =
    fileData.status === 'url' || fileData.status === 'resolved'
      ? fileData.fileName
      : null;

  const detectedMime =
    fileData.status === 'url' || fileData.status === 'resolved'
      ? fileData.mimeType
      : null;

  const fileType = useFileType(fileName, detectedMime, mimeType);

  useEffect(() => {
    if (fileType !== 'unsupported') {
      onFileTypeDetected?.(fileType);
    }
  }, [fileType, onFileTypeDetected]);

  if (fileData.status === 'idle' || fileData.status === 'loading') {
    return <LoadingState />;
  }

  if (fileData.status === 'error') {
    onError?.(fileData.error);
    return <ErrorState message={fileData.error.message} />;
  }

  const containerStyle: React.CSSProperties = { maxHeight, overflow: 'auto' };

  const renderPreview = () => {
    switch (fileType) {
      case 'pdf':
        return fileData.status === 'url'
          ? <PdfPreview url={fileData.url} />
          : <PdfPreview data={fileData.data} />;

      case 'image':
        return fileData.status === 'url'
          ? <ImagePreview src={fileData.url} alt={fileName ?? 'Image preview'} />
          : <ImagePreview blob={fileData.data} mimeType={detectedMime ?? 'image/png'} alt={fileName ?? 'Image preview'} />;

      case 'docx':
        if (fileData.status !== 'resolved') {
          return <ErrorState message="DOCX preview requires file data, not a URL." />;
        }
        return <DocxPreview data={fileData.data} />;

      case 'xlsx':
        if (fileData.status !== 'resolved') {
          return <ErrorState message="XLSX preview requires file data, not a URL." />;
        }
        return <XlsxPreview data={fileData.data} />;

      case 'pptx':
        return fileData.status === 'url'
          ? <PptxPreview url={fileData.url} fileName={fileName ?? undefined} />
          : <PptxPreview data={fileData.data} fileName={fileName ?? undefined} />;

      case 'code':
      case 'text':
        if (fileData.status !== 'resolved') {
          return <ErrorState message="Code preview requires file data." />;
        }
        return (
          <CodePreview
            data={fileData.data}
            extension={fileName?.split('.').pop() ?? 'txt'}
            theme={codeTheme}
          />
        );

      default:
        return <UnsupportedState fileName={fileName} />;
    }
  };

  return (
    <div
      className={`${styles.container}${className ? ` ${className}` : ''}`}
      style={containerStyle}
      data-testid="file-preview"
    >
      <React.Suspense fallback={<LoadingState />}>
        {renderPreview()}
      </React.Suspense>
    </div>
  );
}
