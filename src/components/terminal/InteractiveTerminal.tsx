import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { ZoneId } from '../../data/depthZones';
import { AVAILABLE_COMMANDS, executeCommand, TerminalLine } from './commandEngine';

interface InteractiveTerminalProps {
  depthMeters: number;
  activeZoneId: ZoneId;
  onNavigateZone: (zoneId: ZoneId) => void;
  onOpenProjectSlug: (slug: string) => void;
  autoFocus?: boolean;
  compact?: boolean;
}

const QUICK_COMMANDS = ['help', 'about', 'projects', 'security', 'github', 'leetcode', 'contact'];

export function InteractiveTerminal({
  depthMeters,
  activeZoneId,
  onNavigateZone,
  onOpenProjectSlug,
  autoFocus = false,
  compact = false,
}: InteractiveTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      kind: 'accent',
      text: 'PK-SUBMERSIBLE SHELL v1.0 · Typed data verified against GitHub & LeetCode (2026-12-18)',
    },
    {
      kind: 'info',
      text: 'Type "help" or click a quick command below. Supports ↑/↓ history and Tab autocomplete.',
    },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    const el = outputRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [lines]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const result = executeCommand(trimmed, {
      depthMeters,
      activeZoneId,
      onNavigateZone,
      onOpenProjectSlug,
    });

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    if (result.clear) {
      setLines([]);
      return;
    }

    setLines((prev) => [
      ...prev,
      { kind: 'input', text: `preet@ocean:${depthMeters}m$ ${trimmed}` },
      ...result.lines,
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      const current = input.trim().toLowerCase();
      if (!current || current.includes(' ')) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(current));
      if (match) {
        e.preventDefault();
        setInput(match);
      }
    }
  };

  const lineClass = (kind: TerminalLine['kind']) => {
    switch (kind) {
      case 'input':
        return 'text-amber-300 font-semibold';
      case 'accent':
        return 'text-amber-200 font-semibold';
      case 'success':
        return 'text-emerald-300';
      case 'warn':
        return 'text-orange-300';
      case 'error':
        return 'text-rose-300';
      default:
        return 'text-stone-300';
    }
  };

  return (
    <div className="sub-panel-solid rounded-2xl overflow-hidden border border-amber-400/25">
      {/* Terminal Chrome Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#090D16] border-b border-stone-800">
        <div className="flex items-center gap-2 text-xs font-mono text-stone-300">
          <TerminalIcon className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
          <span>preet@submersible:~/{activeZoneId}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="rounded-md border border-stone-700/80 bg-stone-900/90 px-2 py-0.5 text-[11px] font-mono text-amber-200 hover:border-amber-300/50 hover:bg-amber-500/15 transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* Output Log */}
      <div
        ref={outputRef}
        onClick={() => inputRef.current?.focus()}
        className={`p-4 font-mono text-xs sm:text-[13px] leading-relaxed overflow-y-auto space-y-1 bg-[#070A12] ${
          compact ? 'h-64 sm:h-72' : 'h-80 sm:h-96'
        }`}
      >
        {lines.map((line, idx) => (
          <div key={idx} className={`whitespace-pre-wrap break-words ${lineClass(line.kind)}`}>
            {line.text}
          </div>
        ))}
      </div>

      {/* Input Prompt */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-4 py-3 bg-[#090D16] border-t border-stone-800 font-mono text-xs sm:text-sm"
      >
        <label htmlFor="terminal-command-input" className="text-amber-300 shrink-0 select-none">
          preet@ocean:{depthMeters}m$
        </label>
        <input
          id="terminal-command-input"
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type help, about, projects, github, leetcode..."
          autoComplete="off"
          spellCheck={false}
          className="flex-1 bg-transparent text-stone-100 placeholder:text-stone-600 focus:outline-none"
        />
      </form>
    </div>
  );
}
