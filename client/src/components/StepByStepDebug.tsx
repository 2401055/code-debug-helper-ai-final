/*
 * StepByStepDebug Component — Slate Studio Design
 * Provides step-by-step debugging guidance
 */

import { Bug } from "lucide-react";

interface StepByStepDebugButtonProps {
  onStartDebugging: (prompt: string) => void;
  disabled?: boolean;
}

const DEBUG_PROMPT = `Please help me debug my code step by step:

1. **Read through the code** and identify what it's trying to do
2. **Find all bugs and issues** (syntax errors, logic errors, runtime errors)
3. **Explain each bug** in simple terms — why it happens and what it causes
4. **Show the fix** for each bug with corrected code
5. **Provide the complete fixed code** at the end
6. **Add prevention tips** so I can avoid these bugs in the future

Please be thorough and explain everything as if I'm a beginner programmer.`;

export function StepByStepDebugButton({ onStartDebugging, disabled }: StepByStepDebugButtonProps) {
  return (
    <button
      onClick={() => onStartDebugging(DEBUG_PROMPT)}
      disabled={disabled}
      className="flex items-center gap-2 w-full text-xs px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500/20 hover:border-amber-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <Bug className="w-3.5 h-3.5" />
      <span className="font-medium">Step-by-Step Debug</span>
      <span className="text-amber-400/60 ml-auto">AI walks through your code line by line</span>
    </button>
  );
}
