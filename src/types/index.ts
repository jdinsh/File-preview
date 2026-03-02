export type FileSource =
  | { type: 'url'; url: string; mimeType?: string }
  | { type: 'file'; file: File }
  | { type: 'blob'; blob: Blob; mimeType: string; fileName?: string };

export type SupportedFileType =
  | 'pdf'
  | 'image'
  | 'docx'
  | 'xlsx'
  | 'pptx'
  | 'code'
  | 'text'
  | 'unsupported';

export interface FilePreviewProps {
  /** The file to preview — URL string, File object, or Blob with metadata */
  source: FileSource | string;
  /** Optional: override auto-detected MIME type */
  mimeType?: string;
  /** Optional: max-height of the preview container in CSS units */
  maxHeight?: string;
  /** Optional: theme for code previews */
  codeTheme?: 'light' | 'dark';
  /** Callback for load errors */
  onError?: (error: Error) => void;
  /** Callback when file type is detected */
  onFileTypeDetected?: (type: SupportedFileType) => void;
  /** Custom CSS class for the container div */
  className?: string;
}
