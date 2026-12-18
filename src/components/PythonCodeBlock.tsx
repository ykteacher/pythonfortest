import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface PythonCodeBlockProps {
  code: string;
  compact?: boolean;
}

const PYTHON_KEYWORDS = new Set(['for', 'while', 'in', 'if', 'else', 'elif']);
const PYTHON_BUILTINS = new Set(['range', 'print']);

interface Token {
  text: string;
  type: 'keyword' | 'builtin' | 'string' | 'number' | 'operator' | 'plain';
}

function tokenizePythonLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // String literal ("..." or '...')
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      while (j < line.length && line[j] !== quote) {
        j++;
      }
      if (j < line.length) j++;
      tokens.push({ text: line.slice(i, j), type: 'string' });
      i = j;
      continue;
    }

    // Identifiers / keywords / builtins
    if (/[A-Za-z_]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) {
        j++;
      }
      const word = line.slice(i, j);
      if (PYTHON_KEYWORDS.has(word)) {
        tokens.push({ text: word, type: 'keyword' });
      } else if (PYTHON_BUILTINS.has(word)) {
        tokens.push({ text: word, type: 'builtin' });
      } else {
        tokens.push({ text: word, type: 'plain' });
      }
      i = j;
      continue;
    }

    // Numbers (including negative sign only handled via operator or standalone digit)
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[0-9]/.test(line[j])) {
        j++;
      }
      tokens.push({ text: line.slice(i, j), type: 'number' });
      i = j;
      continue;
    }

    // Operators / punctuation
    if (/[+\-*/%=<>!:,()[\]]/.test(ch)) {
      tokens.push({ text: ch, type: 'operator' });
      i++;
      continue;
    }

    // Whitespace / other
    let j = i + 1;
    while (j < line.length && !/["'A-Za-z0-9_+\-*/%=<>!:,()[\]]/.test(line[j])) {
      j++;
    }
    tokens.push({ text: line.slice(i, j), type: 'plain' });
    i = j;
  }

  return tokens;
}

const TOKEN_COLOR_CLASS: Record<Token['type'], string> = {
  keyword: 'text-sky-300 font-medium',
  builtin: 'text-amber-300',
  string: 'text-emerald-300',
  number: 'text-violet-300',
  operator: 'text-slate-400',
  plain: 'text-slate-100',
};

export function PythonCodeBlock({ code, compact = false }: PythonCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <div className="rounded-xl bg-[#0F172A] border border-slate-800 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800/80 text-xs text-slate-400">
        <span className="font-mono tracking-wide">ornek.py</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors px-2 py-1 rounded-md hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Kodu kopyala"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Kopyalandı</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Kopyala</span>
            </>
          )}
        </button>
      </div>
      <pre
        className={`overflow-x-auto font-mono ${
          compact ? 'px-4 py-3 text-[13px] leading-6' : 'px-5 py-4 text-[15px] leading-7'
        }`}
      >
        <code>
          {lines.map((line, lineIndex) => {
            const tokens = tokenizePythonLine(line);
            return (
              <div key={lineIndex} className="flex">
                <span
                  aria-hidden="true"
                  className="select-none w-7 shrink-0 text-right pr-4 text-slate-600 tabular-nums"
                >
                  {lineIndex + 1}
                </span>
                <span className="whitespace-pre">
                  {tokens.map((token, tokenIndex) => (
                    <span key={tokenIndex} className={TOKEN_COLOR_CLASS[token.type]}>
                      {token.text}
                    </span>
                  ))}
                </span>
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
