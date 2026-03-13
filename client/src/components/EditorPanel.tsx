/*
 * EditorPanel Component — Slate Studio Design
 * Code editor with language selector, run button, and toolbar
 */

import { useState, useCallback } from "react";
import { Play, RotateCcw, Download, Upload, Copy, Check, FileCode2 } from "lucide-react";
import { toast } from "sonner";
import { CodeEditor } from "./CodeEditor";
import { LANGUAGES, EXAMPLE_SNIPPETS } from "@/lib/errorLibrary";

interface EditorPanelProps {
  code: string;
  language: string;
  onCodeChange: (code: string) => void;
  onLanguageChange: (language: string) => void;
  onRunCode: () => void;
  isRunning: boolean;
}

export function EditorPanel({
  code,
  language,
  onCodeChange,
  onLanguageChange,
  onRunCode,
  isRunning,
}: EditorPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Code copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  const handleReset = useCallback(() => {
    const snippet = EXAMPLE_SNIPPETS[language];
    if (snippet) {
      onCodeChange(snippet.code);
      toast.info("Code reset to example snippet");
    } else {
      onCodeChange("");
      toast.info("Editor cleared");
    }
  }, [language, onCodeChange]);

  const handleFileUpload = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".py,.js,.ts,.java,.cpp,.c,.cs,.go,.rs,.php,.rb,.swift,.kt,.html,.css,.sql,.sh,.txt";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const text = await file.text();
        onCodeChange(text);
        
        // Auto-detect language from extension
        const ext = file.name.split(".").pop()?.toLowerCase();
        const langMap: Record<string, string> = {
          py: "python",
          js: "javascript",
          ts: "typescript",
          java: "java",
          cpp: "cpp",
          c: "c",
          cs: "csharp",
          go: "go",
          rs: "rust",
          php: "php",
          rb: "ruby",
          swift: "swift",
          kt: "kotlin",
          html: "html",
          css: "css",
          sql: "sql",
          sh: "bash",
        };
        if (ext && langMap[ext]) {
          onLanguageChange(langMap[ext]);
        }
        toast.success(`Loaded ${file.name}`);
      }
    };
    input.click();
  }, [onCodeChange, onLanguageChange]);

  const handleDownload = useCallback(() => {
    const extMap: Record<string, string> = {
      python: "py",
      javascript: "js",
      typescript: "ts",
      java: "java",
      cpp: "cpp",
      c: "c",
      csharp: "cs",
      go: "go",
      rust: "rs",
      php: "php",
      ruby: "rb",
      swift: "swift",
      kotlin: "kt",
      html: "html",
      css: "css",
      sql: "sql",
      bash: "sh",
    };
    const ext = extMap[language] || "txt";
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Code downloaded!");
  }, [code, language]);

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="panel-header px-3 py-2 flex items-center gap-2 flex-shrink-0">
        <FileCode2 className="w-4 h-4 text-slate-400" />
        <span className="text-sm font-semibold text-white">Code Editor</span>

        {/* Language Selector */}
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="ml-3 text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-slate-200 focus:outline-none focus:border-amber-500/50 appearance-none cursor-pointer"
          style={{ paddingRight: "24px" }}
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.value} value={lang.value} className="bg-[#1e2235]">
              {lang.label}
            </option>
          ))}
        </select>

        <div className="ml-auto flex items-center gap-1">
          <button
            onClick={handleFileUpload}
            className="p-1.5 rounded-md text-muted-foreground hover:text-white hover:bg-white/8 transition-colors"
            title="Upload file"
          >
            <Upload className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleDownload}
            className="p-1.5 rounded-md text-muted-foreground hover:text-white hover:bg-white/8 transition-colors"
            title="Download code"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-md text-muted-foreground hover:text-white hover:bg-white/8 transition-colors"
            title="Copy code"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-green-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-md text-muted-foreground hover:text-white hover:bg-white/8 transition-colors"
            title="Reset code"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <div className="w-px h-5 bg-white/10 mx-1" />

          <button
            onClick={onRunCode}
            disabled={isRunning || !code.trim()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/30"
          >
            {isRunning ? (
              <>
                <div className="w-3 h-3 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                Run
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-hidden">
        <CodeEditor
          code={code}
          language={language}
          onChange={onCodeChange}
        />
      </div>
    </div>
  );
}
