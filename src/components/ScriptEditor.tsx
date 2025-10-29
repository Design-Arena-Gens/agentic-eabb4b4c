"use client";

import { useMemo, useState } from "react";
import { SectionCard } from "@/components/SectionCard";
import { useStudioDispatch, useStudioState } from "@/context/StudioContext";
import { generateAISuggestions } from "@/utils/aiSuggestions";

export function ScriptEditor() {
  const { script } = useStudioState();
  const dispatch = useStudioDispatch();
  const [aiInsights, setAiInsights] = useState<string[]>(() => generateAISuggestions(script));
  const [isLoading, setIsLoading] = useState(false);

  const lineCount = useMemo(() => script.split("\n").length, [script]);
  const wordCount = useMemo(
    () => script.trim().split(/\s+/).filter(Boolean).length,
    [script]
  );

  const regenerateInsights = () => {
    setIsLoading(true);
    window.setTimeout(() => {
      setAiInsights(generateAISuggestions(script));
      setIsLoading(false);
    }, 500);
  };

  return (
    <SectionCard
      title="Script Workspace"
      description="Write, organize, and enhance your story beats with AI drafting support."
      actions={
        <button
          type="button"
          onClick={() => dispatch({ type: "SET_SCRIPT", payload: "" })}
          className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 hover:border-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          Clear
        </button>
      }
    >
      <label className="flex flex-1 flex-col gap-3">
        <span className="flex items-center justify-between text-sm font-medium text-slate-600">
          Narrative blueprint
          <span className="text-xs text-slate-400">{lineCount} lines · {wordCount} words</span>
        </span>
        <textarea
          value={script}
          onChange={(event) =>
            dispatch({ type: "SET_SCRIPT", payload: event.target.value })
          }
          aria-label="Video script editor"
          spellCheck
          className="min-h-[280px] w-full flex-1 resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700 shadow-inner transition focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </label>

      <aside
        className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
        aria-live="polite"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-700">AI Assistance</h3>
          <button
            type="button"
            onClick={regenerateInsights}
            className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-white transition hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
          >
            {isLoading ? "Generating…" : "Refresh ideas"}
          </button>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          These insights adjust automatically to strengthen tone, pacing, and story clarity.
        </p>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          {aiInsights.map((insight, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="mt-1 inline-flex size-2 flex-none rounded-full bg-emerald-400" aria-hidden />
              <span>{insight}</span>
            </li>
          ))}
        </ul>
      </aside>
    </SectionCard>
  );
}
