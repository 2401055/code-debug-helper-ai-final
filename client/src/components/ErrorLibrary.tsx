/*
 * ErrorLibrary Component — Slate Studio Design
 * Searchable library of common programming errors
 * Features: filter by language/category, load examples into editor
 */

import { useState, useMemo } from "react";
import { Search, BookOpen, ChevronDown, ChevronUp, ArrowRight, Tag, X } from "lucide-react";
import { ERROR_LIBRARY, type ErrorEntry } from "@/lib/errorLibrary";

interface ErrorLibraryProps {
  onLoadCode: (code: string, language: string) => void;
  onClose: () => void;
}

export function ErrorLibrary({ onLoadCode, onClose }: ErrorLibraryProps) {
  const [search, setSearch] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const languages = useMemo(() => {
    const langs = new Set(ERROR_LIBRARY.map((e) => e.language));
    return ["all", ...Array.from(langs)];
  }, []);

  const filtered = useMemo(() => {
    return ERROR_LIBRARY.filter((entry) => {
      const matchesSearch =
        !search ||
        entry.title.toLowerCase().includes(search.toLowerCase()) ||
        entry.description.toLowerCase().includes(search.toLowerCase()) ||
        entry.language.toLowerCase().includes(search.toLowerCase());
      const matchesLang =
        selectedLanguage === "all" ||
        entry.language.toLowerCase() === selectedLanguage.toLowerCase();
      return matchesSearch && matchesLang;
    });
  }, [search, selectedLanguage]);

  return (
    <div className="flex flex-col h-full bg-surface-1">
      {/* Header */}
      <div className="panel-header px-4 py-3 flex items-center gap-2 flex-shrink-0">
        <BookOpen className="w-4 h-4 text-amber-400" />
        <span className="text-sm font-semibold text-white">Error Library</span>
        <span className="text-xs text-muted-foreground ml-1">
          ({filtered.length} errors)
        </span>
        <button
          onClick={onClose}
          className="ml-auto p-1.5 rounded-md text-muted-foreground hover:text-white hover:bg-white/8 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Filters */}
      <div className="px-4 py-3 border-b border-white/5 space-y-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search errors..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-muted-foreground focus:outline-none focus:border-amber-500/50"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLanguage(lang)}
              className={`text-xs px-2.5 py-1 rounded-md transition-all ${
                selectedLanguage === lang
                  ? "bg-amber-500/20 border border-amber-500/40 text-amber-400"
                  : "bg-white/5 border border-white/8 text-muted-foreground hover:text-white hover:bg-white/10"
              }`}
            >
              {lang === "all" ? "All" : lang}
            </button>
          ))}
        </div>
      </div>

      {/* Error List */}
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-2">
        {filtered.map((entry) => (
          <ErrorCard
            key={entry.id}
            entry={entry}
            isExpanded={expandedId === entry.id}
            onToggle={() =>
              setExpandedId(expandedId === entry.id ? null : entry.id)
            }
            onLoadBroken={() => {
              const langMap: Record<string, string> = {
                Python: "python",
                JavaScript: "javascript",
                Java: "java",
                "C++": "cpp",
              };
              onLoadCode(entry.brokenCode, langMap[entry.language] || "python");
            }}
            onLoadFixed={() => {
              const langMap: Record<string, string> = {
                Python: "python",
                JavaScript: "javascript",
                Java: "java",
                "C++": "cpp",
              };
              onLoadCode(entry.fixedCode, langMap[entry.language] || "python");
            }}
          />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No errors match your search</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ErrorCard({
  entry,
  isExpanded,
  onToggle,
  onLoadBroken,
  onLoadFixed,
}: {
  entry: ErrorEntry;
  isExpanded: boolean;
  onToggle: () => void;
  onLoadBroken: () => void;
  onLoadFixed: () => void;
}) {
  return (
    <div className="rounded-lg border border-white/8 bg-white/3 overflow-hidden transition-all hover:border-white/15">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center gap-3 text-left"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Tag className="w-3 h-3 text-amber-400 flex-shrink-0" />
            <span className="text-xs text-amber-400 font-medium">{entry.language}</span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">{entry.category}</span>
          </div>
          <h3 className="text-sm font-medium text-white truncate">{entry.title}</h3>
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
            {entry.description}
          </p>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        )}
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-white/5 pt-3">
          <p className="text-sm text-slate-300">{entry.explanation}</p>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-red-400 uppercase tracking-wider">
              Broken Code
            </h4>
            <pre className="p-3 rounded-md bg-red-500/5 border border-red-500/15 text-xs font-code text-slate-300 overflow-x-auto">
              {entry.brokenCode}
            </pre>
            <button
              onClick={onLoadBroken}
              className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 transition-colors"
            >
              <ArrowRight className="w-3 h-3" />
              Load broken code in editor
            </button>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              Fixed Code
            </h4>
            <pre className="p-3 rounded-md bg-emerald-500/5 border border-emerald-500/15 text-xs font-code text-slate-300 overflow-x-auto">
              {entry.fixedCode}
            </pre>
            <button
              onClick={onLoadFixed}
              className="flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <ArrowRight className="w-3 h-3" />
              Load fixed code in editor
            </button>
          </div>

          <div className="p-3 rounded-md bg-amber-500/5 border border-amber-500/15">
            <h4 className="text-xs font-semibold text-amber-400 mb-1">Prevention Tip</h4>
            <p className="text-xs text-slate-300">{entry.prevention}</p>
          </div>
        </div>
      )}
    </div>
  );
}
