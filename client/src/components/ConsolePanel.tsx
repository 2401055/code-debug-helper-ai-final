/*
 * ConsolePanel Component — Slate Studio Design
 * Console output display with color-coded entries
 */

import { useRef, useEffect } from "react";
import { Trash2, Terminal, AlertCircle, CheckCircle2, Info, ChevronRight } from "lucide-react";
import type { ConsoleEntry } from "@/hooks/useCodeExecution";

interface ConsolePanelProps {
  entries: ConsoleEntry[];
  isRunning: boolean;
  onClear: () => void;
}

const ENTRY_ICONS: Record<ConsoleEntry["type"], React.ReactNode> = {
  output: <ChevronRight className="w-3 h-3 text-slate-400 flex-shrink-0" />,
  error: <AlertCircle className="w-3 h-3 text-red-400 flex-shrink-0" />,
  info: <Info className="w-3 h-3 text-blue-400 flex-shrink-0" />,
  success: <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />,
  command: <Terminal className="w-3 h-3 text-amber-400 flex-shrink-0" />,
};

const ENTRY_COLORS: Record<ConsoleEntry["type"], string> = {
  output: "text-slate-200",
  error: "text-red-400",
  info: "text-blue-400",
  success: "text-emerald-400",
  command: "text-amber-400",
};

export function ConsolePanel({ entries, isRunning, onClear }: ConsolePanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [entries]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="panel-header px-3 py-2 flex items-center gap-2 flex-shrink-0">
        <Terminal className="w-4 h-4 text-slate-400" />
        <span className="text-sm font-semibold text-white">Console</span>
        {isRunning && (
          <div className="flex items-center gap-1.5 ml-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400">Running</span>
          </div>
        )}
        <div className="ml-auto flex items-center gap-1">
          <span className="text-xs text-muted-foreground mr-1">
            {entries.length} {entries.length === 1 ? "entry" : "entries"}
          </span>
          <button
            onClick={onClear}
            className="p-1.5 rounded-md text-muted-foreground hover:text-white hover:bg-white/8 transition-colors"
            title="Clear console"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Console Output */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-3 py-2 bg-[oklch(0.10_0.008_264)] console-output"
      >
        {entries.map((entry) => (
          <div
            key={entry.id}
            className={`flex items-start gap-2 py-1 ${
              entry.type === "error" ? "error-line pl-2 -ml-2" : ""
            } ${entry.type === "success" ? "success-line pl-2 -ml-2" : ""}`}
          >
            <div className="mt-0.5">{ENTRY_ICONS[entry.type]}</div>
            <span className={`${ENTRY_COLORS[entry.type]} whitespace-pre-wrap break-all`}>
              {entry.content}
            </span>
            <span className="text-xs text-muted-foreground/40 ml-auto flex-shrink-0">
              {entry.timestamp.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </span>
          </div>
        ))}
        {isRunning && (
          <div className="flex items-center gap-2 py-1 text-amber-400">
            <div className="w-3 h-3 border border-amber-400 border-t-transparent rounded-full animate-spin" />
            <span>Executing...</span>
          </div>
        )}
      </div>
    </div>
  );
}
