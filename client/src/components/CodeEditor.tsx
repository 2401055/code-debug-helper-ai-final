/*
 * CodeEditor Component — Slate Studio Design
 * Monaco Editor wrapper with dark theme
 * Features: language selection, auto-error detection, code templates
 */

import Editor, { type OnMount } from "@monaco-editor/react";
import { useRef, useCallback } from "react";

interface CodeEditorProps {
  code: string;
  language: string;
  onChange: (value: string) => void;
  onMount?: () => void;
}

export function CodeEditor({ code, language, onChange, onMount }: CodeEditorProps) {
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);

  const handleEditorMount: OnMount = useCallback(
    (editor, monaco) => {
      editorRef.current = editor;

      // Define custom dark theme matching Slate Studio
      monaco.editor.defineTheme("slate-studio", {
        base: "vs-dark",
        inherit: true,
        rules: [
          { token: "comment", foreground: "6b7280", fontStyle: "italic" },
          { token: "keyword", foreground: "c084fc" },
          { token: "string", foreground: "86efac" },
          { token: "number", foreground: "fbbf24" },
          { token: "type", foreground: "67e8f9" },
          { token: "function", foreground: "60a5fa" },
          { token: "variable", foreground: "e2e8f0" },
          { token: "operator", foreground: "94a3b8" },
          { token: "delimiter", foreground: "94a3b8" },
        ],
        colors: {
          "editor.background": "#1a1d2e",
          "editor.foreground": "#e2e8f0",
          "editor.lineHighlightBackground": "#ffffff08",
          "editor.selectionBackground": "#f59e0b30",
          "editor.inactiveSelectionBackground": "#f59e0b15",
          "editorCursor.foreground": "#f59e0b",
          "editorLineNumber.foreground": "#475569",
          "editorLineNumber.activeForeground": "#94a3b8",
          "editorIndentGuide.background": "#ffffff08",
          "editorIndentGuide.activeBackground": "#ffffff15",
          "editorBracketMatch.background": "#f59e0b20",
          "editorBracketMatch.border": "#f59e0b50",
          "editor.wordHighlightBackground": "#f59e0b15",
          "editorGutter.background": "#171a28",
          "editorWidget.background": "#1e2235",
          "editorWidget.border": "#ffffff15",
          "editorSuggestWidget.background": "#1e2235",
          "editorSuggestWidget.border": "#ffffff15",
          "editorSuggestWidget.selectedBackground": "#f59e0b20",
          "minimap.background": "#171a28",
          "scrollbar.shadow": "#00000000",
          "scrollbarSlider.background": "#ffffff15",
          "scrollbarSlider.hoverBackground": "#ffffff25",
          "scrollbarSlider.activeBackground": "#ffffff35",
        },
      });

      monaco.editor.setTheme("slate-studio");

      // Editor settings
      editor.updateOptions({
        fontSize: 14,
        fontFamily: "'Fira Code', 'JetBrains Mono', 'Cascadia Code', monospace",
        fontLigatures: true,
        lineHeight: 22,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        padding: { top: 16, bottom: 16 },
        renderLineHighlight: "line",
        smoothScrolling: true,
        cursorBlinking: "smooth",
        cursorSmoothCaretAnimation: "on",
        bracketPairColorization: { enabled: true },
        autoClosingBrackets: "always",
        autoClosingQuotes: "always",
        autoIndent: "full",
        formatOnPaste: true,
        suggestOnTriggerCharacters: true,
        wordWrap: "on",
        tabSize: 4,
        insertSpaces: true,
        renderWhitespace: "selection",
        guides: {
          indentation: true,
          bracketPairs: true,
        },
      });

      editor.focus();
      onMount?.();
    },
    [onMount]
  );

  const handleChange = useCallback(
    (value: string | undefined) => {
      onChange(value || "");
    },
    [onChange]
  );

  const getMonacoLanguage = (lang: string) => {
    const map: Record<string, string> = {
      python: "python",
      javascript: "javascript",
      typescript: "typescript",
      java: "java",
      cpp: "cpp",
      c: "c",
      csharp: "csharp",
      go: "go",
      rust: "rust",
      php: "php",
      ruby: "ruby",
      swift: "swift",
      kotlin: "kotlin",
      html: "html",
      css: "css",
      sql: "sql",
      bash: "shell",
    };
    return map[lang] || "plaintext";
  };

  return (
    <div className="h-full w-full">
      <Editor
        height="100%"
        language={getMonacoLanguage(language)}
        value={code}
        onChange={handleChange}
        onMount={handleEditorMount}
        theme="slate-studio"
        loading={
          <div className="flex items-center justify-center h-full bg-[#1a1d2e]">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-muted-foreground">Loading editor...</span>
            </div>
          </div>
        }
        options={{
          readOnly: false,
        }}
      />
    </div>
  );
}
