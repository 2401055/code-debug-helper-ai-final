/*
 * WelcomeModal Component — Slate Studio Design
 * First-time welcome dialog with feature overview
 */

import { useState, useEffect } from "react";
import { X, MessageSquare, Code2, Terminal, BookOpen, Sparkles, Bug, Zap } from "lucide-react";

interface WelcomeModalProps {
  onClose: () => void;
}

const FEATURES = [
  {
    icon: <MessageSquare className="w-5 h-5" />,
    title: "AI Debug Chat",
    description: "Ask questions about your code, paste error messages, or get debugging help from AI.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    title: "Code Editor",
    description: "Write and edit code with syntax highlighting, auto-completion, and error detection.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: <Terminal className="w-5 h-5" />,
    title: "Live Console",
    description: "Run JavaScript and Python code directly in the browser and see output instantly.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: "Error Library",
    description: "Browse common programming errors with explanations, broken code, and fixes.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: <Bug className="w-5 h-5" />,
    title: "Step-by-Step Debug",
    description: "AI walks through your code line by line, finding and explaining every bug.",
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Auto-Fix",
    description: "Get AI-powered code fixes with clear explanations of what was changed and why.",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
];

export function WelcomeModal({ onClose }: WelcomeModalProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 200);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        className={`relative w-full max-w-2xl mx-4 rounded-2xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-200 ${
          visible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        }`}
      >
        {/* Hero Section */}
        <div
          className="relative px-8 pt-8 pb-6"
          style={{
            background: `linear-gradient(to bottom, oklch(0.16 0.012 264), oklch(0.12 0.01 264))`,
          }}
        >
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-muted-foreground hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl overflow-hidden bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center amber-glow">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663432756972/E6F28y4Sz5tMQHQ4WiMwa9/ai-avatar-RMyDgdfAttf6gEf3WsBAiW.webp"
                alt="AI"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Code Debug Helper AI
              </h1>
              <p className="text-sm text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Your AI-powered debugging assistant
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed max-w-lg">
            Welcome! This tool helps you <strong className="text-white">find, understand, and fix</strong> coding
            errors. Whether you're a beginner or experienced developer, the AI assistant is here to help you debug
            faster.
          </p>
        </div>

        {/* Features Grid */}
        <div className="px-8 py-6 bg-[oklch(0.14_0.011_264)]">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            What you can do
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-3 p-3 rounded-lg bg-white/3 border border-white/5 hover:border-white/10 transition-colors"
              >
                <div className={`p-2 rounded-lg ${feature.bg} ${feature.color} flex-shrink-0`}>
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-sm font-medium text-white">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-4 bg-[oklch(0.12_0.01_264)] border-t border-white/5 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-code text-xs">Esc</kbd> to close
          </p>
          <button
            onClick={handleClose}
            className="px-6 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-semibold text-sm transition-colors amber-glow"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
