import { useMemo } from 'react';
import { detectFileType } from '../utils/detectFileType';
import type { SupportedFileType } from '../types';

export function useFileType(
  fileName: string | null,
  mimeType: string | null,
  overrideMimeType?: string
): SupportedFileType {
  return useMemo(
    () => detectFileType(fileName, overrideMimeType ?? mimeType),
    [fileName, mimeType, overrideMimeType]
  );
}
