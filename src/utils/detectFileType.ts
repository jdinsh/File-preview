import type { SupportedFileType } from '../types';

const EXTENSION_MAP: Record<string, SupportedFileType> = {
  pdf:  'pdf',
  png:  'image', jpg:  'image', jpeg: 'image',
  gif:  'image', svg:  'image', webp: 'image',
  bmp:  'image',
  docx: 'docx',
  xlsx: 'xlsx', xls: 'xlsx',
  pptx: 'pptx', ppt: 'pptx',
  ts: 'code', tsx: 'code', js: 'code', jsx: 'code',
  py: 'code', rs: 'code', go: 'code', java: 'code',
  cs: 'code', cpp: 'code', c: 'code', php: 'code',
  rb: 'code', sh: 'code', yaml: 'code', yml: 'code',
  json: 'code', xml: 'code', html: 'code', css: 'code',
  md: 'code', mdx: 'code', sql: 'code', kt: 'code',
  txt: 'text', log: 'text', csv: 'text',
};

const MIME_MAP: Record<string, SupportedFileType> = {
  'application/pdf': 'pdf',
  'image/png':     'image', 'image/jpeg':     'image',
  'image/gif':     'image', 'image/svg+xml':  'image',
  'image/webp':    'image', 'image/bmp':      'image',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':       'xlsx',
  'application/vnd.ms-excel': 'xlsx',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
  'text/plain':       'text',
  'text/html':        'code',
  'text/css':         'code',
  'application/javascript':  'code',
  'application/typescript':  'code',
  'application/json':        'code',
  'application/xml':         'code',
  'text/xml':         'code',
  'text/markdown':    'code',
};

export function detectFileType(
  fileName?: string | null,
  mimeType?: string | null
): SupportedFileType {
  if (mimeType) {
    const byMime = MIME_MAP[mimeType.split(';')[0].trim().toLowerCase()];
    if (byMime) return byMime;
  }
  if (fileName) {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (ext && EXTENSION_MAP[ext]) return EXTENSION_MAP[ext];
  }
  return 'unsupported';
}
