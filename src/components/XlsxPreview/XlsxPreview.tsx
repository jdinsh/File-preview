import { useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import styles from './XlsxPreview.module.css';
import { ErrorState } from '../shared/ErrorState/ErrorState';

interface XlsxPreviewProps {
  data: ArrayBuffer;
}

export default function XlsxPreview({ data }: XlsxPreviewProps) {
  const [activeSheet, setActiveSheet] = useState(0);

  const { workbook, error } = useMemo(() => {
    try {
      const wb = XLSX.read(data, { type: 'array' });
      return { workbook: wb, error: null };
    } catch (e) {
      return { workbook: null, error: (e as Error).message };
    }
  }, [data]);

  if (error || !workbook) return <ErrorState message={error ?? 'Failed to parse XLSX'} />;

  const sheetName = workbook.SheetNames[activeSheet];
  const sheet     = workbook.Sheets[sheetName];
  const rows: string[][] = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });

  const headers = rows[0] ?? [];
  const body    = rows.slice(1);

  return (
    <div className={styles.wrapper}>
      {workbook.SheetNames.length > 1 && (
        <div className={styles.tabs}>
          {workbook.SheetNames.map((name, i) => (
            <button
              key={name}
              className={`${styles.tab} ${i === activeSheet ? styles.activeTab : ''}`}
              onClick={() => setActiveSheet(i)}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              {headers.map((h, i) => <th key={i}>{String(h)}</th>)}
            </tr>
          </thead>
          <tbody>
            {body.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => <td key={ci}>{String(cell)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
