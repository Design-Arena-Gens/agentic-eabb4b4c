"use client";

import { useMemo } from "react";
import { useStudioState } from "@/context/StudioContext";
import { computeProgress } from "@/utils/progress";
import { Tooltip } from "@/components/ui/Tooltip";

export function Header() {
  const state = useStudioState();

  const progress = useMemo(() => computeProgress(state), [state]);

  return (
    <header
      className="sticky top-0 z-20 flex items-center justify-between gap-6 rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-card backdrop-blur supports-[backdrop-filter]:bg-white/80"
      role="banner"
    >
      <div className="flex items-center gap-3">
        <div className="grid size-12 place-items-center rounded-full bg-slate-800 text-white">
          <span aria-hidden>🎬</span>
          <span className="sr-only">Storyboard Studio logo</span>
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Storyboard Studio
          </h1>
          <p className="text-sm text-slate-500">
            Plan, script, and export polished video narratives.
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2" aria-label="Project completion">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <p>
            Production readiness: <strong className="text-slate-800">{progress.total}%</strong>
          </p>
          <p className="flex items-center gap-2">
            <Tooltip content="Progress is based on script coverage, storyboard organization, assets, and voiceover readiness.">
              <span
                className="inline-flex cursor-help items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600"
                tabIndex={0}
                role="note"
              >
                Insights
              </span>
            </Tooltip>
            Ready scenes: {progress.storyboard}%
          </p>
        </div>
        <progress
          value={progress.total}
          max={100}
          className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
        >
          {progress.total}%
        </progress>
        <div className="grid grid-cols-4 gap-2 text-xs text-slate-500" aria-hidden>
          <span>Script {progress.script}%</span>
          <span>Storyboard {progress.storyboard}%</span>
          <span>Assets {progress.assets}%</span>
          <span>Voice {progress.voiceover}%</span>
        </div>
      </div>

      <div className="flex items-center gap-3" aria-label="Project status">
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
          On Track
        </span>
      </div>
    </header>
  );
}
