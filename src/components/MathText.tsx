import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

function renderKatex(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return tex;
  }
}

function renderInlineSegments(line: string, keyPrefix: string): React.ReactNode[] {
  const tokenRegex = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+\$|`[^`]+`|\*\*[^*]+\*\*)/g;
  const parts = line.split(tokenRegex);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.startsWith('$$') && part.endsWith('$$') && part.length >= 4) {
      const html = renderKatex(part.slice(2, -2), true);
      return (
        <span
          key={key}
          className="block my-2 overflow-x-auto text-slate-900"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    if (part.startsWith('$') && part.endsWith('$') && part.length >= 2) {
      const html = renderKatex(part.slice(1, -1), false);
      return (
        <span
          key={key}
          className="inline-block align-middle text-slate-900"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={key}
          className="rounded bg-indigo-50 px-1.5 py-0.5 font-mono text-[0.85em] text-indigo-800 border border-indigo-200/80"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={key} className="font-semibold text-slate-950">
          {renderInlineSegments(part.slice(2, -2), `${key}-b`)}
        </strong>
      );
    }
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const blocks = useMemo(() => {
    const lines = text.split('\n');
    const result: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Code block ```
      if (line.trim().startsWith('```')) {
        const codeLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        result.push(
          <pre
            key={`code-${i}`}
            className="my-3 overflow-x-auto rounded-lg border border-slate-300 bg-slate-900 p-3 font-mono text-xs sm:text-sm text-emerald-300 leading-relaxed shadow-xs"
          >
            <code>{codeLines.join('\n')}</code>
          </pre>
        );
        continue;
      }

      // Multi-line $$...$$ block (only when no closing $$ exists on the same line)
      if (line.trim().startsWith('$$') && line.trim().indexOf('$$', 2) === -1) {
        const mathLines = [line.trim().slice(2)];
        i++;
        while (i < lines.length && !lines[i].includes('$$')) {
          mathLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) {
          mathLines.push(lines[i].replace(/\$\$/g, ''));
          i++;
        }
        const html = renderKatex(mathLines.join('\n'), true);
        result.push(
          <div
            key={`dmath-${i}`}
            className="my-3 overflow-x-auto text-slate-900"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
        continue;
      }

      // Markdown table
      if (
        line.trim().startsWith('|') &&
        i + 1 < lines.length &&
        /^\|[\s\-:|]+\|/.test(lines[i + 1].trim())
      ) {
        const headerCells = line
          .trim()
          .slice(1, -1)
          .split('|')
          .map((c) => c.trim());
        i += 2;
        const bodyRows: string[][] = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          bodyRows.push(
            lines[i]
              .trim()
              .slice(1, -1)
              .split('|')
              .map((c) => c.trim())
          );
          i++;
        }
        result.push(
          <div key={`tbl-${i}`} className="my-3 overflow-x-auto rounded-lg border border-slate-200 shadow-2xs">
            <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-800">
                <tr>
                  {headerCells.map((cell, cIdx) => (
                    <th key={cIdx} className="px-3 py-2 font-semibold">
                      {renderInlineSegments(cell, `th-${i}-${cIdx}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {bodyRows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-3 py-2 text-slate-700">
                        {renderInlineSegments(cell, `td-${i}-${rIdx}-${cIdx}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }

      // Bullet list
      if (/^\s*[-*]\s+/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
          i++;
        }
        result.push(
          <ul key={`ul-${i}`} className="my-2 ml-4 list-disc space-y-1 text-slate-700">
            {items.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {renderInlineSegments(item, `li-${i}-${idx}`)}
              </li>
            ))}
          </ul>
        );
        continue;
      }

      // Numbered list
      if (/^\s*\d+\.\s+/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
          i++;
        }
        result.push(
          <ol key={`ol-${i}`} className="my-2 ml-5 list-decimal space-y-1 text-slate-700">
            {items.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {renderInlineSegments(item, `oli-${i}-${idx}`)}
              </li>
            ))}
          </ol>
        );
        continue;
      }

      if (line.trim() === '') {
        i++;
        continue;
      }

      // Normal paragraph or single-line $$...$$
      const trimmedLine = line.trim();
      if (
        trimmedLine.startsWith('$$') &&
        trimmedLine.endsWith('$$') &&
        trimmedLine.length > 4 &&
        trimmedLine.indexOf('$$', 2) === trimmedLine.length - 2
      ) {
        const html = renderKatex(trimmedLine.slice(2, -2), true);
        result.push(
          <div
            key={`smath-${i}`}
            className="my-2 overflow-x-auto text-slate-900"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } else if (trimmedLine.includes('$$')) {
        result.push(
          <div key={`p-${i}`} className="my-1.5 leading-relaxed text-slate-700">
            {renderInlineSegments(line, `p-${i}`)}
          </div>
        );
      } else {
        result.push(
          <p key={`p-${i}`} className="my-1.5 leading-relaxed text-slate-700">
            {renderInlineSegments(line, `p-${i}`)}
          </p>
        );
      }
      i++;
    }

    return result;
  }, [text]);

  return <div className={className}>{blocks}</div>;
};

export const KatexBlock: React.FC<{ latex: string; display?: boolean; className?: string }> = ({
  latex,
  display = true,
  className = '',
}) => {
  const html = useMemo(() => renderKatex(latex, display), [latex, display]);
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};
