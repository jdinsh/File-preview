import { useState, useEffect } from 'react';
import type { FileSource } from '../types';

type FileDataState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'resolved'; data: ArrayBuffer; fileName: string | null; mimeType: string | null }
  | { status: 'url'; url: string; fileName: string | null; mimeType: string | null }
  | { status: 'error'; error: Error };

export function useFileData(source: FileSource | string): FileDataState {
  const [state, setState] = useState<FileDataState>({ status: 'idle' });

  useEffect(() => {
    if (!source) return;
    setState({ status: 'loading' });

    const normalized: FileSource =
      typeof source === 'string'
        ? { type: 'url', url: source }
        : source;

    if (normalized.type === 'url') {
      const fileName = normalized.url.split('/').pop()?.split('?')[0] ?? null;
      setState({
        status: 'url',
        url: normalized.url,
        fileName,
        mimeType: normalized.mimeType ?? null,
      });
      return;
    }

    const fileOrBlob = normalized.type === 'file' ? normalized.file : normalized.blob;
    const fileName =
      normalized.type === 'file' ? normalized.file.name : (normalized.fileName ?? null);
    const mimeType =
      normalized.type === 'file'
        ? normalized.file.type || null
        : normalized.mimeType;

    const reader = new FileReader();
    reader.onload = (e) => {
      setState({
        status: 'resolved',
        data: e.target!.result as ArrayBuffer,
        fileName,
        mimeType,
      });
    };
    reader.onerror = () =>
      setState({ status: 'error', error: new Error('FileReader failed to read the file') });
    reader.readAsArrayBuffer(fileOrBlob);
  }, [source]);

  return state;
}
