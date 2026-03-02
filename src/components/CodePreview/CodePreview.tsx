import { useMemo } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import type { Language } from 'prism-react-renderer';
import { LANGUAGE_MAP } from '../../utils/languageMap';
import styles from './CodePreview.module.css';

interface CodePreviewProps {
  data: ArrayBuffer;
  extension: string;
  theme: 'light' | 'dark';
}

export default function CodePreview({ data, extension, theme }: CodePreviewProps) {
  const code = useMemo(() => {
    const decoder = new TextDecoder('utf-8');
    return decoder.decode(data);
  }, [data]);

  const language = (LANGUAGE_MAP[extension.toLowerCase()] ?? 'text') as Language;
  const prismTheme = theme === 'dark' ? themes.oneDark : themes.oneLight;

  return (
    <div className={styles.wrapper}>
      <Highlight code={code} language={language} theme={prismTheme}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre className={`${styles.pre} ${className}`} style={style}>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                <span className={styles.lineNumber}>{i + 1}</span>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
