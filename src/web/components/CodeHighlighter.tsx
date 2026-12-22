import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { WebCodeLanguage } from '../types';

interface CodeHighlighterProps {
  code: string;
  language: WebCodeLanguage;
  label?: string;
}

interface Token {
  text: string;
  className: string;
}

const JS_KEYWORDS = new Set([
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'for',
  'while',
  'of',
  'in',
  'async',
  'await',
  'try',
  'catch',
  'finally',
  'throw',
  'new',
  'true',
  'false',
  'null',
  'undefined',
  'switch',
  'case',
  'break',
  'default',
  'import',
  'export',
  'from',
]);

const JS_BUILTINS = new Set([
  'document',
  'window',
  'console',
  'localStorage',
  'JSON',
  'fetch',
  'Response',
  'Promise',
  'Array',
  'Object',
  'Math',
  'Number',
  'String',
  'Boolean',
  'Error',
  'URLSearchParams',
]);

function tokenizeLine(line: string, language: WebCodeLanguage): Token[] {
  if (language === 'text' || language === 'bash') {
    if (line.trim().startsWith('#')) {
      return [{ text: line, className: 'text-slate-400 italic' }];
    }
    return [{ text: line, className: 'text-slate-100' }];
  }

  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    // Comments
    if (
      (language === 'javascript' && line.slice(i, i + 2) === '//') ||
      (language === 'css' && line.slice(i, i + 2) === '/*')
    ) {
      if (language === 'javascript') {
        tokens.push({ text: line.slice(i), className: 'text-slate-400 italic' });
        break;
      }
      const end = line.indexOf('*/', i + 2);
      const sliceEnd = end === -1 ? line.length : end + 2;
      tokens.push({ text: line.slice(i, sliceEnd), className: 'text-slate-400 italic' });
      i = sliceEnd;
      continue;
    }

    if (language === 'html' && line.slice(i, i + 4) === '<!--') {
      const end = line.indexOf('-->', i + 4);
      const sliceEnd = end === -1 ? line.length : end + 3;
      tokens.push({ text: line.slice(i, sliceEnd), className: 'text-slate-400 italic' });
      i = sliceEnd;
      continue;
    }

    // Quoted strings (", ', `)
    const ch = line[i];
    if (ch === '"' || ch === "'" || ch === '`') {
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (line[j] === ch) {
          j++;
          break;
        }
        j++;
      }
      const text = line.slice(i, j);
      const isJsonKey = language === 'json' && /^\s*:/.test(line.slice(j));
      tokens.push({
        text,
        className: isJsonKey ? 'text-sky-300' : 'text-emerald-300',
      });
      i = j;
      continue;
    }

    // HTML tag opening/closing markers & tag names
    if (language === 'html' && (ch === '<' || ch === '>')) {
      if (ch === '<') {
        const tagMatch = line.slice(i).match(/^<\/?[a-zA-Z0-9!-]+/);
        if (tagMatch) {
          const raw = tagMatch[0];
          const bracket = raw.startsWith('</') ? '</' : '<';
          const name = raw.slice(bracket.length);
          tokens.push({ text: bracket, className: 'text-slate-400' });
          if (name) tokens.push({ text: name, className: 'text-sky-300 font-semibold' });
          i += raw.length;
          continue;
        }
      }
      tokens.push({ text: ch, className: 'text-slate-400' });
      i++;
      continue;
    }

    // CSS property names before ':'
    if (language === 'css') {
      const propMatch = line.slice(i).match(/^([a-zA-Z-]+)(\s*:)/);
      if (propMatch && !line.slice(0, i).includes('{') === false) {
        tokens.push({ text: propMatch[1], className: 'text-sky-300' });
        tokens.push({ text: propMatch[2], className: 'text-slate-300' });
        i += propMatch[0].length;
        continue;
      }
      const selMatch = line.slice(i).match(/^(#[a-zA-Z_-][a-zA-Z0-9_-]*|\.[a-zA-Z_-][a-zA-Z0-9_-]*|@[a-zA-Z-]+|:[a-zA-Z-]+)/);
      if (selMatch) {
        tokens.push({ text: selMatch[0], className: 'text-amber-300' });
        i += selMatch[0].length;
        continue;
      }
    }

    // HTML attributes inside tags
    if (language === 'html') {
      const attrMatch = line.slice(i).match(/^([a-zA-Z_:][a-zA-Z0-9_.:-]*)(\s*=)/);
      if (attrMatch) {
        tokens.push({ text: attrMatch[1], className: 'text-amber-300' });
        tokens.push({ text: attrMatch[2], className: 'text-slate-400' });
        i += attrMatch[0].length;
        continue;
      }
    }

    // Numbers
    const numMatch = line.slice(i).match(/^\b\d+(\.\d+)?(px|rem|em|%|vh|vw|fr|s|ms)?\b/);
    if (numMatch) {
      tokens.push({ text: numMatch[0], className: 'text-amber-300' });
      i += numMatch[0].length;
      continue;
    }

    // Identifiers / JS keywords
    const wordMatch = line.slice(i).match(/^[a-zA-Z_$][a-zA-Z0-9_$]*/);
    if (wordMatch) {
      const w = wordMatch[0];
      let cls = 'text-slate-100';
      if (language === 'javascript') {
        if (JS_KEYWORDS.has(w)) cls = 'text-purple-300 font-medium';
        else if (JS_BUILTINS.has(w)) cls = 'text-sky-300';
      } else if (language === 'json' && (w === 'true' || w === 'false' || w === 'null')) {
        cls = 'text-purple-300 font-medium';
      }
      tokens.push({ text: w, className: cls });
      i += w.length;
      continue;
    }

    // Single fallback character
    tokens.push({ text: ch, className: 'text-slate-200' });
    i++;
  }

  return tokens;
}

const LANG_LABEL: Record<WebCodeLanguage, string> = {
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
  json: 'JSON',
  bash: 'Terminal',
  text: 'Snippet',
};

export const CodeHighlighter: React.FC<CodeHighlighterProps> = ({ code, language, label }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    try {
      navigator.clipboard?.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const lines = code.replace(/\r\n/g, '\n').split('\n');

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950 text-slate-100 overflow-hidden shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-3.5 py-2 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="rounded bg-indigo-500/20 px-2 py-0.5 font-mono font-bold text-indigo-300 border border-indigo-400/30">
            {LANG_LABEL[language]}
          </span>
          {label && <span className="font-medium text-slate-300">{label}</span>}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-slate-300 hover:bg-slate-800 hover:text-white transition cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-300">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto p-3.5 font-mono text-xs sm:text-[13px] leading-relaxed">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx}>
                <td className="select-none pr-3.5 text-right text-[11px] text-slate-600 align-top w-7">
                  {idx + 1}
                </td>
                <td className="whitespace-pre text-slate-100">
                  {line.length === 0
                    ? ' '
                    : tokenizeLine(line, language).map((tok, tIdx) => (
                        <span key={tIdx} className={tok.className}>
                          {tok.text}
                        </span>
                      ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
