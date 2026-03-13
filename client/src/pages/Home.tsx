/*
 * Home Page — Slate Studio Design
 * 4-panel IDE layout: Chat (left) | Editor (center-top) + Console (center-bottom) | Error Library (right)
 * Resizable panels using react-resizable-panels
 */

import { useState, useCallback, useEffect } from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { ChatPanel } from "@/components/ChatPanel";
import { EditorPanel } from "@/components/EditorPanel";
import { ConsolePanel } from "@/components/ConsolePanel";
import { ErrorLibrary } from "@/components/ErrorLibrary";
import { WelcomeModal } from "@/components/WelcomeModal";
import { useAIChat } from "@/hooks/useAIChat";
import { useCodeExecution } from "@/hooks/useCodeExecution";
import { EXAMPLE_SNIPPETS } from "@/lib/errorLibrary";
import {
  Bug,
  BookOpen,
  Github,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
} from "lucide-react";

const STORAGE_KEY = "code-debug-helper-welcomed";

export default function Home() {
  const [code, setCode] = useState(EXAMPLE_SNIPPETS.python.code);
  const [language, setLanguage] = useState("python");
  const [showWelcome, setShowWelcome] = useState(false);
  const [showErrorLibrary, setShowErrorLibrary] = useState(false);
  const [chatCollapsed, setChatCollapsed] = useState(false);

  const { messages, isLoading, sendMessage, stopGeneration, clearChat } = useAIChat();
  const { consoleEntries, isRunning, runCode, clearConsole } = useCodeExecution();

  useEffect(() => {
    const welcomed = localStorage.getItem(STORAGE_KEY);
    if (!welcomed) {
      setShowWelcome(true);
    }
  }, []);

  const handleCloseWelcome = useCallback(() => {
    setShowWelcome(false);
    localStorage.setItem(STORAGE_KEY, "true");
  }, []);

  const handleLanguageChange = useCallback(
    (newLang: string) => {
      setLanguage(newLang);
      const snippet = EXAMPLE_SNIPPETS[newLang];
      if (snippet && !code.trim()) {
        setCode(snippet.code);
      }
    },
    [code]
  );

  const handleRunCode = useCallback(() => {
    runCode(code, language);
  }, [code, language, runCode]);

  const handleLoadFromLibrary = useCallback(
    (loadedCode: string, loadedLang: string) => {
      setCode(loadedCode);
      setLanguage(loadedLang);
      setShowErrorLibrary(false);
    },
    []
  );

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Escape closes modals
      if (e.key === "Escape") {
        if (showWelcome) {
          handleCloseWelcome();
        }
        if (showErrorLibrary) {
          setShowErrorLibrary(false);
        }
      }
      // Ctrl+Enter runs code
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleRunCode();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showWelcome, showErrorLibrary, handleCloseWelcome, handleRunCode]);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-background">
      {/* Top Bar */}
      <header className="flex items-center gap-3 px-4 py-2 border-b border-white/8 bg-[oklch(0.11_0.009_264)] flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg overflow-hidden bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
            <Bug className="w-4 h-4 text-white" />
          </div>
          <h1
            className="text-sm font-bold text-white tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Code Debug Helper
          </h1>
          <span className="text-xs px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 font-medium border border-amber-500/20">
            AI
          </span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          {/* Toggle Chat Panel */}
          <button
            onClick={() => setChatCollapsed(!chatCollapsed)}
            className="p-1.5 rounded-md text-muted-foreground hover:text-white hover:bg-white/8 transition-colors"
            title={chatCollapsed ? "Show chat" : "Hide chat"}
          >
            {chatCollapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>

          {/* Error Library Toggle */}
          <button
            onClick={() => setShowErrorLibrary(!showErrorLibrary)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              showErrorLibrary
                ? "bg-amber-500/20 border border-amber-500/40 text-amber-400"
                : "bg-white/5 border border-white/10 text-muted-foreground hover:text-white hover:bg-white/10"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Error Library
          </button>

          {/* Toggle Error Library Panel */}
          {showErrorLibrary && (
            <button
              onClick={() => setShowErrorLibrary(false)}
              className="p-1.5 rounded-md text-muted-foreground hover:text-white hover:bg-white/8 transition-colors"
              title="Hide error library"
            >
              <PanelRightClose className="w-4 h-4" />
            </button>
          )}

          <div className="w-px h-5 bg-white/10" />

          <a
            href="https://github.com/2401055/code-debug-helper"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-md text-muted-foreground hover:text-white hover:bg-white/8 transition-colors"
            title="View on GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
            <Sparkles className="w-3 h-3" />
            <span>v2.0</span>
          </div>
        </div>
      </header>

      {/* Main Content — 4-Panel Layout */}
      <main className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          {/* Left: Chat Panel */}
          {!chatCollapsed && (
            <>
              <ResizablePanel
                defaultSize={30}
                minSize={20}
                maxSize={45}
                className="bg-surface-1"
              >
                <ChatPanel
                  messages={messages}
                  isLoading={isLoading}
                  onSendMessage={sendMessage}
                  onStopGeneration={stopGeneration}
                  onClearChat={clearChat}
                  currentCode={code}
                  currentLanguage={language}
                />
              </ResizablePanel>
              <ResizableHandle className="w-[3px] bg-transparent hover:bg-amber-500/30 transition-colors data-[resize-handle-active]:bg-amber-500/50" />
            </>
          )}

          {/* Center: Editor + Console */}
          <ResizablePanel defaultSize={showErrorLibrary ? 45 : 70} minSize={30}>
            <ResizablePanelGroup direction="vertical">
              {/* Top: Code Editor */}
              <ResizablePanel defaultSize={65} minSize={30}>
                <EditorPanel
                  code={code}
                  language={language}
                  onCodeChange={setCode}
                  onLanguageChange={handleLanguageChange}
                  onRunCode={handleRunCode}
                  isRunning={isRunning}
                />
              </ResizablePanel>

              <ResizableHandle className="h-[3px] bg-transparent hover:bg-amber-500/30 transition-colors data-[resize-handle-active]:bg-amber-500/50" />

              {/* Bottom: Console */}
              <ResizablePanel defaultSize={35} minSize={15}>
                <ConsolePanel
                  entries={consoleEntries}
                  isRunning={isRunning}
                  onClear={clearConsole}
                />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>

          {/* Right: Error Library (conditional) */}
          {showErrorLibrary && (
            <>
              <ResizableHandle className="w-[3px] bg-transparent hover:bg-amber-500/30 transition-colors data-[resize-handle-active]:bg-amber-500/50" />
              <ResizablePanel defaultSize={25} minSize={20} maxSize={40}>
                <ErrorLibrary
                  onLoadCode={handleLoadFromLibrary}
                  onClose={() => setShowErrorLibrary(false)}
                />
              </ResizablePanel>
            </>
          )}
        </ResizablePanelGroup>
      </main>

      {/* Status Bar */}
      <footer className="flex items-center justify-between px-4 py-1 border-t border-white/8 bg-[oklch(0.11_0.009_264)] text-xs text-muted-foreground flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Ready</span>
          </div>
          <span className="text-muted-foreground/40">|</span>
          <span>
            {language.charAt(0).toUpperCase() + language.slice(1)}
          </span>
          <span className="text-muted-foreground/40">|</span>
          <span>{code.split("\n").length} lines</span>
        </div>
        <div className="flex items-center gap-3">
          <span>
            <kbd className="px-1 py-0.5 rounded bg-white/8 text-xs font-code">Ctrl+Enter</kbd> Run
          </span>
          <span className="text-muted-foreground/40">|</span>
          <span>Code Debug Helper AI v2.0</span>
        </div>
      </footer>

      {/* Welcome Modal */}
      {showWelcome && <WelcomeModal onClose={handleCloseWelcome} />}
    </div>
  );
}
