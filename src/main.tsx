import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { FilePreview } from './components/FilePreview';
import { BillingApp } from './components/Billing/BillingApp';

// ── Dev harness ─────────────────────────────────────────────────────────────
// This file is only used locally. It is NOT part of the MFE bundle.

const SAMPLE_FILES = [
  { label: 'PDF (URL)',   source: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/sample.pdf' },
  { label: 'PNG (URL)',   source: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/PNG_transparency_demonstration_1.png/240px-PNG_transparency_demonstration_1.png' },
  { label: 'Code (TS)',   source: { type: 'url' as const, url: new URL('./main.tsx', import.meta.url).href } },
];

type ActiveTab = 'billing' | 'preview';

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('billing');
  const [selected, setSelected] = useState(0);
  const [fileInput, setFileInput] = useState<File | null>(null);

  const source = fileInput
    ? { type: 'file' as const, file: fileInput }
    : SAMPLE_FILES[selected].source;

  const tabStyle = (tab: ActiveTab): React.CSSProperties => ({
    padding: '8px 20px',
    borderRadius: '6px 6px 0 0',
    border: '1px solid #d1d5db',
    borderBottom: activeTab === tab ? '1px solid #fff' : '1px solid #d1d5db',
    background: activeTab === tab ? '#fff' : '#f3f4f6',
    color: activeTab === tab ? '#b91c1c' : '#374151',
    fontWeight: activeTab === tab ? 700 : 500,
    fontSize: 14,
    cursor: 'pointer',
    marginBottom: activeTab === tab ? -1 : 0,
    position: 'relative',
    zIndex: activeTab === tab ? 1 : 0,
  });

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', minHeight: '100vh', background: '#f9fafb' }}>
      {/* Tab bar */}
      <div style={{
        display: 'flex', gap: 4, padding: '12px 24px 0',
        borderBottom: '1px solid #d1d5db', background: '#f3f4f6',
      }}>
        <button style={tabStyle('billing')} onClick={() => setActiveTab('billing')}>
          🍛 Restaurant Billing
        </button>
        <button style={tabStyle('preview')} onClick={() => setActiveTab('preview')}>
          📄 File Preview
        </button>
      </div>

      {/* Tab content */}
      {activeTab === 'billing' ? (
        <BillingApp />
      ) : (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '1rem' }}>
          <h1 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>File Preview MFE — Dev Harness</h1>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            {SAMPLE_FILES.map((f, i) => (
              <button
                key={i}
                onClick={() => { setSelected(i); setFileInput(null); }}
                style={{
                  padding: '0.375rem 0.75rem', borderRadius: 4,
                  border: '1px solid #ccc',
                  background: selected === i && !fileInput ? '#333' : '#fff',
                  color: selected === i && !fileInput ? '#fff' : '#333',
                  cursor: 'pointer', fontSize: '0.875rem',
                }}
              >
                {f.label}
              </button>
            ))}
            <label style={{ padding: '0.375rem 0.75rem', borderRadius: 4, border: '1px solid #ccc', cursor: 'pointer', fontSize: '0.875rem', background: fileInput ? '#333' : '#fff', color: fileInput ? '#fff' : '#333' }}>
              Upload File
              <input
                type="file"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setFileInput(f);
                }}
              />
            </label>
          </div>
          <FilePreview
            source={source}
            maxHeight="75vh"
            codeTheme="light"
            onError={(err) => console.error('Preview error:', err)}
            onFileTypeDetected={(type) => console.log('Detected file type:', type)}
          />
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
